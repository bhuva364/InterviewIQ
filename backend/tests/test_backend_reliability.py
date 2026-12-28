import io
import sys
import threading
import unittest
from pathlib import Path
from unittest.mock import patch

import httpx
from docx import Document
from fastapi.testclient import TestClient
from groq import APITimeoutError

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import app


def create_docx(text):
    buffer = io.BytesIO()
    document = Document()
    document.add_paragraph(text)
    document.save(buffer)
    return buffer.getvalue()


def evaluation(action="next"):
    return app.Evaluation(
        off_topic=False,
        accuracy=3,
        depth=3,
        clarity=3,
        feedback="A relevant response.",
        improvement="Add more detail.",
        action=action,
    )


class BackendReliabilityTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app.app)
        self.original_resumes = app.RESUMES.copy()
        self.original_sessions = app.SESSIONS.copy()
        self.addCleanup(self.restore_state)

    def restore_state(self):
        app.RESUMES.clear()
        app.RESUMES.update(self.original_resumes)
        app.SESSIONS.clear()
        app.SESSIONS.update(self.original_sessions)

    def test_request_validation_and_unknown_or_incomplete_sessions(self):
        missing_role = self.client.post(
            "/resume/analyze", data={"text": "Resume text"}
        )
        self.assertEqual(missing_role.status_code, 422)

        blank_role = self.client.post(
            "/resume/analyze", data={"role": "   ", "text": "Resume text"}
        )
        self.assertEqual(blank_role.status_code, 422)
        self.assertIn("role must not be blank", blank_role.text.lower())

        blank_answer = self.client.post(
            "/interviews/unknown/answers", json={"answer": "  \n"}
        )
        self.assertEqual(blank_answer.status_code, 422)

        missing_answer = self.client.post("/interviews/unknown/answers", json={})
        self.assertEqual(missing_answer.status_code, 422)

        missing_session = self.client.post(
            "/interviews/unknown/answers", json={"answer": "A valid answer"}
        )
        self.assertEqual(missing_session.status_code, 404)
        self.assertEqual(self.client.get("/interviews/unknown/report").status_code, 404)

        invalid_start = self.client.post("/interviews", json={"resume_id": "missing"})
        self.assertEqual(invalid_start.status_code, 400)
        invalid_count = self.client.post(
            "/interviews", json={"resume_id": "known", "count": 7}
        )
        self.assertEqual(invalid_count.status_code, 422)

        app.SESSIONS["unfinished-test-session"] = {
            "current": 0,
            "results": [],
            "questions": [],
            "lock": threading.Lock(),
        }
        unfinished_report = self.client.get(
            "/interviews/unfinished-test-session/report"
        )
        self.assertEqual(unfinished_report.status_code, 409)

    def test_cors_preflight_allows_configured_frontend_but_not_unknown_origins(self):
        preflight_headers = {
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "content-type,idempotency-key",
        }
        allowed_origin = "http://localhost:3000"
        allowed = self.client.options(
            "/resume/analyze",
            headers={**preflight_headers, "Origin": allowed_origin},
        )
        self.assertEqual(allowed.status_code, 200)
        self.assertEqual(
            allowed.headers["access-control-allow-origin"], allowed_origin
        )

        rejected = self.client.options(
            "/resume/analyze",
            headers={**preflight_headers, "Origin": "https://unknown.example"},
        )
        self.assertEqual(rejected.status_code, 400)
        self.assertNotIn("access-control-allow-origin", rejected.headers)

    def test_answer_idempotency_replays_result_without_scoring_twice(self):
        session_id = "idempotency-test-session"
        app.SESSIONS[session_id] = {
            "role": "Software Engineer",
            "kind": "Technical",
            "questions": [
                app.Question(
                    topic="arrays",
                    difficulty="easy",
                    question="How would you find a duplicate?",
                )
            ],
            "used": {0},
            "current": 0,
            "transcript": [],
            "actions": set(),
            "results": [],
            "conversations": [],
            "final": None,
            "message": "Explain your approach.",
            "last_answer_request": None,
            "lock": threading.Lock(),
        }
        headers = {"Idempotency-Key": "stable-answer-key"}
        request = {
            "answer": "I would track previously seen values in a set."
        }
        with patch.object(app, "ask_json", return_value=evaluation()) as ask_json:
            original = self.client.post(
                f"/interviews/{session_id}/answers", json=request, headers=headers
            )
            replay = self.client.post(
                f"/interviews/{session_id}/answers", json=request, headers=headers
            )
            conflict = self.client.post(
                f"/interviews/{session_id}/answers",
                json={"answer": "A different answer."},
                headers=headers,
            )

        self.assertEqual(original.status_code, 200)
        self.assertEqual(replay.status_code, 200)
        self.assertEqual(replay.json(), original.json())
        self.assertEqual(conflict.status_code, 409)
        self.assertEqual(ask_json.call_count, 1)
        self.assertEqual(len(app.SESSIONS[session_id]["results"]), 1)

    def test_invalid_uploads_are_bounded_and_do_not_return_parser_details(self):
        unsupported = self.client.post(
            "/resume/analyze",
            data={"role": "Data Scientist"},
            files={"file": ("resume.txt", b"resume", "text/plain")},
        )
        self.assertEqual(unsupported.status_code, 415)

        invalid_pdf = self.client.post(
            "/resume/analyze",
            data={"role": "Data Scientist"},
            files={"file": ("resume.pdf", b"not a real PDF", "application/pdf")},
        )
        self.assertEqual(invalid_pdf.status_code, 400)
        self.assertEqual(
            invalid_pdf.json()["detail"], "The selected file is not a valid PDF."
        )

        invalid_docx = self.client.post(
            "/resume/analyze",
            data={"role": "Data Scientist"},
            files={"file": ("resume.docx", b"invalid document", "application/octet-stream")},
        )
        self.assertEqual(invalid_docx.status_code, 400)
        self.assertNotIn("invalid document", invalid_docx.text)

        empty_resume = self.client.post(
            "/resume/analyze", data={"role": "Data Scientist", "text": "  "}
        )
        self.assertEqual(empty_resume.status_code, 400)

        oversized = self.client.post(
            "/resume/analyze",
            data={"role": "Data Scientist"},
            files={
                "file": (
                    "resume.pdf",
                    b"x" * (app.MAX_UPLOAD_BYTES + 1),
                    "application/pdf",
                )
            },
        )
        self.assertEqual(oversized.status_code, 413)

    def test_ai_validation_errors_and_timeouts_return_safe_gateway_errors(self):
        with patch.object(
            app, "ask_json", side_effect=app.AIResponseError("The AI returned invalid JSON.")
        ):
            invalid_ai_output = self.client.post(
                "/resume/analyze",
                data={"role": "Data Scientist", "text": "Python and SQL"},
            )
        self.assertEqual(invalid_ai_output.status_code, 502)
        self.assertIn("invalid JSON", invalid_ai_output.json()["detail"])

        timeout = APITimeoutError(
            request=httpx.Request("POST", "https://api.groq.com/openai/v1/chat/completions")
        )
        with patch.object(
            app, "ask_json", side_effect=timeout
        ):
            timed_out = self.client.post(
                "/resume/analyze",
                data={"role": "Data Scientist", "text": "Python and SQL"},
            )
        self.assertEqual(timed_out.status_code, 502)
        self.assertIn("temporarily unavailable or timed out", timed_out.text)
        self.assertNotIn("api.groq.com", timed_out.text)

    def test_mocked_resume_interview_report_and_pdf_workflow(self):
        resume_text = "Python, SQL, and data visualization experience."
        resume_report = app.ResumeReport(
            skills=[
                app.SkillCheck(skill="Python", found=True, evidence="Python"),
            ],
            strengths=["Experience with Python."],
            improvements=["Add measurable project outcomes."],
        )
        questions = app.Interview(
            questions=[
                app.Question(
                    topic=f"topic-{index}",
                    difficulty="easy",
                    question=f"Question {index + 1}?",
                )
                for index in range(5)
            ]
        )
        final_report = app.FinalReport(
            summary="A steady interview.",
            strengths=["Relevant answers."],
            weak_topics=["More detail."],
            study_plan=["Practice explaining trade-offs."],
        )
        ask_json_results = [
            resume_report,
            questions,
            evaluation(action="follow_up"),
            *[evaluation() for _ in range(5)],
            final_report,
        ]

        with (
            patch.object(app, "ask_json", side_effect=ask_json_results) as ask_json,
            patch.object(app, "interviewer_message", side_effect=lambda instruction, fallback: fallback),
        ):
            analyzed = self.client.post(
                "/resume/analyze",
                data={"role": "  Data Scientist  "},
                files={
                    "file": (
                        "resume.docx",
                        create_docx(resume_text),
                        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    )
                },
            )
            self.assertEqual(analyzed.status_code, 200)
            resume = analyzed.json()
            self.assertEqual(resume["skills"][0]["evidence"], "Python")
            self.assertTrue(resume["skills"][0]["found"])

            started = self.client.post(
                "/interviews",
                json={
                    "resume_id": resume["resume_id"],
                    "kind": "Technical",
                    "count": 5,
                },
            )
            self.assertEqual(started.status_code, 201)
            session_id = started.json()["interview_id"]

            first_answer = self.client.post(
                f"/interviews/{session_id}/answers",
                json={"answer": "I would start by scanning the values."},
            )
            self.assertEqual(first_answer.status_code, 200)
            self.assertFalse(first_answer.json()["scored"])
            self.assertEqual(first_answer.json()["completed"], 0)

            follow_up_answer = self.client.post(
                f"/interviews/{session_id}/answers",
                json={"answer": "A set can track prior values efficiently."},
            )
            self.assertEqual(follow_up_answer.status_code, 200)
            self.assertTrue(follow_up_answer.json()["scored"])
            self.assertEqual(follow_up_answer.json()["completed"], 1)

            for completed in range(2, 6):
                answer = self.client.post(
                    f"/interviews/{session_id}/answers",
                    json={"answer": f"Answer for question {completed}."},
                )
                self.assertEqual(answer.status_code, 200)
                self.assertEqual(answer.json()["completed"], completed)

            report_response = self.client.get(
                f"/interviews/{session_id}/report"
            )
            self.assertEqual(report_response.status_code, 200)
            report = report_response.json()
            self.assertEqual(len(report["answers"]), 5)
            self.assertEqual(report["report"]["summary"], "A steady interview.")
            self.assertEqual(
                len(app.SESSIONS[session_id]["conversations"][0]["transcript"]), 4
            )

            pdf_response = self.client.get(
                f"/interviews/{session_id}/report.pdf"
            )
            self.assertEqual(pdf_response.status_code, 200)
            self.assertEqual(pdf_response.headers["content-type"], "application/pdf")
            self.assertTrue(pdf_response.content.startswith(b"%PDF-"))

        self.assertEqual(ask_json.call_count, 9)
        question_generation_prompt = ask_json.call_args_list[1].args[2]
        self.assertIn("Selected job role: Data Scientist", question_generation_prompt)
        self.assertNotIn(resume_text, question_generation_prompt)


if __name__ == "__main__":
    unittest.main()

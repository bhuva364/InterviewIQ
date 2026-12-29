
<div align="center">

<img src="https://img.shields.io/badge/-InterviewIQ-6366F1?style=for-the-badge&labelColor=0F172A" alt="InterviewIQ Logo"/>

# InterviewIQ

### Practice Smart. Interview Better. Get Hired.

**An AI-powered mock interview platform that helps candidates prepare for technical interviews through personalized questions, intelligent feedback, and detailed performance reports.**

<br/>

<a href="https://interviewiq-frontend-indol.vercel.app/">
<img src="https://img.shields.io/badge/Live_Demo-6366F1?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo"/>
</a>
<a href="https://interviewiq-backend-wheat.vercel.app/docs">
<img src="https://img.shields.io/badge/API_Docs-0F766E?style=for-the-badge&logo=fastapi&logoColor=white" alt="API Docs"/>
</a>
<a href="https://github.com/bhuva364/InterviewIQ">
<img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
</a>

<br/><br/>

<img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white"/>
<img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB"/>
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white"/>
<img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white"/>
<img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white"/>
<img src="https://img.shields.io/badge/Groq_AI-F55036?style=flat-square"/>

</div>

---

## 🚀 About InterviewIQ

InterviewIQ is an AI-powered interview preparation platform designed to simulate real technical and HR interview experiences.

Candidates can upload their resumes, receive AI-powered resume analysis, practice dynamically generated interview questions, and get evaluated through intelligent feedback.

Powered by **Groq AI with GPT-OSS-20B**, InterviewIQ provides contextual interview interactions, answer evaluation, and detailed performance reports.

## ✨ Key Features

| Feature | Description |
|---|---|
| 📄 AI Resume Analysis | Upload resumes and receive role-based skill analysis and feedback. |
| 🎯 AI Mock Interviews | Practice Technical, HR, Project-based, and Mixed interviews. |
| 🧠 Dynamic Follow-ups | Receive contextual hints and follow-up questions based on your responses. |
| 📊 Answer Evaluation | Evaluate responses based on accuracy, depth, and clarity. |
| 📈 Performance Reports | View scores, strengths, improvement areas, and study recommendations. |
| 📑 PDF Reports | Download detailed interview performance reports. |
| ⚙️ Personalized Settings | Configure interview preferences and animation settings. |

## 🔄 Interview Workflow

The InterviewIQ interview process follows these steps:

1. **Upload Resume** – Candidate uploads their resume.
2. **AI Resume Analysis** – AI analyzes skills and provides role-based feedback.
3. **Select Interview Setup** – Choose job role, interview type, and question count.
4. **Generate Questions** – AI generates relevant interview questions.
5. **Answer Questions** – Candidate answers the interview questions.
6. **AI Evaluation** – Answers are evaluated based on accuracy, depth, and clarity.
7. **Dynamic Follow-ups** – AI provides contextual hints or follow-up questions when needed.
8. **Performance Report** – Generate an overall performance report with scores and feedback.
9. **Download PDF** – Candidate downloads the final interview report.

## 🏗️ System Architecture

InterviewIQ uses a frontend-backend architecture integrated with Groq AI.

```text
                   CANDIDATE
                       |
                       v
                NEXT.JS FRONTEND
                       |
                       v
                FASTAPI BACKEND
                       |
          +------------+------------+
          |            |            |
          v            v            v
       RESUME       INTERVIEW      ANSWER
     PROCESSING    MANAGEMENT    EVALUATION
          |            |            |
          +------------+------------+
                       |
                       v
                    GROQ AI
                       |
                       v
               AI-GENERATED RESULTS
                       |
                       v
                PDF GENERATION
                       |
                       v
                 FINAL REPORT
```

### Architecture Components

| Component | Responsibility |
|---|---|
| Next.js Frontend | User interface, resume upload, interview interaction, and reports. |
| FastAPI Backend | API endpoints and application workflow management. |
| Groq AI | AI-powered question generation and answer evaluation. |
| Resume Processing | Extracts information from uploaded PDF and DOCX resumes. |
| Interview Management | Manages interview sessions, questions, and responses. |
| PDF Generation | Creates downloadable performance reports. |

## 🧠 AI Evaluation

InterviewIQ evaluates candidate responses across three dimensions:

| Dimension | Evaluation |
|---|---|
| Accuracy | Technical correctness and relevance of the answer. |
| Depth | Conceptual understanding, reasoning, and technical detail. |
| Clarity | Communication, structure, and explanation quality. |

The final report provides question-level feedback, overall performance, strengths, and personalized recommendations for improvement.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| UI & Animation | Lucide React, Framer Motion |
| Backend | Python, FastAPI |
| AI Integration | Groq API |
| AI Model | `openai/gpt-oss-20b` |
| Resume Processing | PyPDF, python-docx |
| PDF Generation | ReportLab |
| Deployment | Vercel |
| Version Control | Git, GitHub |

## 📁 Project Structure

```text
InterviewIQ/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── app/
│   ├── components/
│   │   ├── interview/
│   │   ├── layout/
│   │   ├── providers/
│   │   └── settings/
│   ├── lib/
│   ├── types/
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

Follow these instructions to run InterviewIQ locally on Windows.

### Prerequisites

- Python 3.10+
- Node.js and npm
- Git
- Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/bhuva364/InterviewIQ.git
cd InterviewIQ
```

### 2. Backend Setup

Create and activate a virtual environment:

```powershell
python -m venv backend\.venv
backend\.venv\Scripts\Activate.ps1
```

Install dependencies:

```powershell
pip install -r backend\requirements.txt
```

Create `backend/.env`:

```env
GROQ_API_KEY=your_groq_api_key
```

Start the backend from the project root:

```powershell
python -m uvicorn backend.app:app --reload --port 8000
```

Backend URL: `http://localhost:8000`

API Documentation: `http://localhost:8000/docs`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Start the frontend:

```bash
npm run dev
```

Frontend URL: `http://localhost:3000`

## 🔑 Environment Variables

| Variable | Location | Description |
|---|---|---|
| `GROQ_API_KEY` | Backend | Groq API authentication |
| `ALLOWED_ORIGINS` | Backend | Permitted frontend origins |
| `NEXT_PUBLIC_API_URL` | Frontend | Backend API base URL |

**Security:** Keep your Groq API key in backend environment variables. Never commit secret `.env` files or expose private API credentials in frontend code.

## 🔌 API Reference

| Method | Endpoint | Description |
|---|---|---|
| POST | `/resume/analyze` | Analyze uploaded resume |
| POST | `/interviews` | Create a new interview |
| POST | `/interviews/{session_id}/answers` | Submit an interview answer |
| GET | `/interviews/{session_id}/report` | Retrieve interview report |
| GET | `/interviews/{session_id}/report.pdf` | Download PDF report |
| GET | `/usage` | Retrieve usage information |

**Interactive API Documentation:** [Swagger UI](https://interviewiq-backend-wheat.vercel.app/docs)

## 🌐 Live Deployment

| Component | URL |
|---|---|
| Frontend Application | [InterviewIQ](https://interviewiq-frontend-indol.vercel.app/) |
| Backend API | [InterviewIQ Backend](https://interviewiq-backend-wheat.vercel.app/) |
| API Documentation | [Swagger UI](https://interviewiq-backend-wheat.vercel.app/docs) |
| Source Code | [GitHub Repository](https://github.com/bhuva364/InterviewIQ) |

## 👨‍💻 Author

<div align="center">

### Raj Bhuva

B.Tech Computer Science Engineering (AI)

<a href="https://github.com/bhuva364">
<img src="https://img.shields.io/badge/GitHub-bhuva364-181717?style=for-the-badge&logo=github"/>
</a>
<a href="https://www.linkedin.com/in/raj-bhuva-38878533a/">
<img src="https://img.shields.io/badge/LinkedIn-Raj_Bhuva-0A66C2?style=for-the-badge&logo=linkedin"/>
</a>

<br/><br/>

**Practice Smart. Interview Better. Get Hired.**

*Built with Python, Next.js, and Generative AI.*

</div>

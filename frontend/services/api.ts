const API_REQUEST_TIMEOUT_MS = 180_000;

export function apiEndpoint(path: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured. Set it in frontend/.env.local.");
  }
  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function fetchInterviewIQApi(
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<Response> {
  return fetch(input, {
    ...init,
    signal: init.signal ?? AbortSignal.timeout(API_REQUEST_TIMEOUT_MS),
  });
}

export function isApiTimeoutError(error: unknown): boolean {
  return error instanceof DOMException && error.name === "TimeoutError";
}

export function apiTimeoutError(action: string): Error {
  return new Error(`${action} timed out. Please try again.`);
}

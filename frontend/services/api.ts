export function apiEndpoint(path: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured. Set it in frontend/.env.local.");
  }
  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

const API_URL = import.meta.env.VITE_API_URL;
const TOKEN_KEY = "stayflow.token";

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = tokenStorage.get();
  const headers = new Headers(options.headers);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  if (options.body) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });

  if (response.status === 401 && token) {
    tokenStorage.clear();
    window.location.href = "/login";
  }

  if (!response.ok) {
    throw new Error(await readErrorMessage(response));
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const body = await response.json();
    if (body.detail) return body.detail;
    if (body.message) return body.message;
    if (body.errors) return Object.values(body.errors).flat().join(" ");
  } catch {
    // odpowiedź nie była JSON-em
  }

  return `Wystąpił błąd (kod ${response.status}).`;
}

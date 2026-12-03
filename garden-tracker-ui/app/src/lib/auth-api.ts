import type { User } from "@/lib/garden-api";

const TOKEN_KEY = "garden-tracker-token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
}

// The backend checks the email and password from a Basic header and returns a JWT.
export async function login(email: string, password: string) {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: { Authorization: `Basic ${toBase64(`${email}:${password}`)}` },
  });
  if (response.status === 401) throw new Error("Wrong email or password.");
  if (!response.ok) throw new Error(await readError(response));

  const { token }: { token: string } = await response.json();
  localStorage.setItem(TOKEN_KEY, token);
}

// Registration only returns the new user's id, so the user is logged in right after it.
export async function register(email: string, password: string) {
  const response = await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) throw new Error(await readError(response));

  await login(email, password);
}

// Returns the logged-in user, or null when there is no valid session. An expired token is removed.
export async function getCurrentUser(): Promise<User | null> {
  const token = getToken();
  if (!token) return null;

  const response = await fetch("/api/users", {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (response.status === 401) logout();
  return response.ok ? response.json() : null;
}

type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
};

// Calls the backend with the saved token. On 401 (e.g. an expired token) the token is removed and the user is sent to the login page.
export async function apiFetch<T>(path: string, { method = "GET", body }: ApiOptions = {}): Promise<T> {
  const headers: Record<string, string> = { Authorization: `Bearer ${getToken()}` };
  if (body !== undefined) headers["Content-Type"] = "application/json";

  const response = await fetch(path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (response.status === 401) {
    logout();
    if (window.location.pathname !== "/login") window.location.assign("/login");
    throw new Error("Your session has expired. Please log in again.");
  }
  if (!response.ok) throw new Error(await readError(response));

  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

// The backend sends errors as { message }.
async function readError(response: Response) {
  if (response.status === 403) return "You don't have access to this.";
  try {
    const error: { message?: string } = await response.json();
    if (error.message) return error.message;
  } catch {
    // No JSON body, e.g. the proxy could not reach the backend.
  }
  return "Something went wrong. Please try again.";
}

// btoa only accepts Latin-1, so the text is encoded as UTF-8 first. The backend decodes Basic credentials as UTF-8.
function toBase64(text: string) {
  const bytes = new TextEncoder().encode(text);
  return btoa(String.fromCharCode(...bytes));
}

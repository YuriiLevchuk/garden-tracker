import { request } from "@/lib/api/shared/client";
import { ApiError, isApiError } from "@/lib/api/shared/error";
import { toBase64 } from "@/lib/api/shared/helpers";
import type { User } from "@/lib/api/shared/types";

const TOKEN_KEY = "garden-tracker-token";
export const SESSION_EXPIRED_EVENT = "garden-tracker:session-expired";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function login(email: string, password: string) {
  let result: { token: string };
  try {
    result = await request("/api/auth/login", {
      method: "POST",
      headers: { Authorization: `Basic ${toBase64(`${email}:${password}`)}` },
    });
  } catch (cause) {
    if (isApiError(cause) && cause.kind === "unauthenticated") {
      throw new ApiError("Wrong email or password.", cause.kind, cause.status);
    }
    throw cause;
  }

  const { token } = result;
  localStorage.setItem(TOKEN_KEY, token);
}

export async function register(email: string, password: string) {
  await request("/api/users", {
    method: "POST",
    body: { email, password },
  });

  await login(email, password);
}

export async function getCurrentUser(): Promise<User | null> {
  const token = getToken();
  if (!token) return null;

  try {
    return await request("/api/users", { headers: { Authorization: `Bearer ${token}` } });
  } catch (cause) {
    if (isApiError(cause) && cause.kind === "unauthenticated") {
      logout();
      return null;
    }
    throw cause;
  }
}

type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
};

export async function apiFetch<T>(path: string, { method = "GET", body }: ApiOptions = {}): Promise<T> {
  const token = getToken();
  if (!token) {
    expireSession();
    throw new ApiError("Your session has expired. Please log in again.", "unauthenticated");
  }

  try {
    return await request(path, {
      method,
      headers: { Authorization: `Bearer ${token}` },
      body,
    });
  } catch (cause) {
    if (isApiError(cause) && cause.kind === "unauthenticated") expireSession();
    throw cause;
  }
}

function expireSession() {
  logout();
  window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
}

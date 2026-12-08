import { ApiError, type ApiErrorKind } from "@/lib/api/shared/error";

type ApiRequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

export async function request<T>(path: string, { body, headers, ...options }: ApiRequestOptions = {}): Promise<T> {
  const requestHeaders = new Headers(headers);
  if (body !== undefined && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  let response: Response;
  try {
    response = await fetch(path, {
      ...options,
      headers: requestHeaders,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("Unable to reach the server. Check your connection and try again.", "network");
  }

  if (!response.ok) throw await responseError(response);

  const text = await response.text();
  if (!text) return undefined as T;

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new ApiError("The server returned an invalid response. Please try again.", "unknown", response.status);
  }
}

async function responseError(response: Response): Promise<ApiError> {
  let message: string | undefined;
  try {
    const body: unknown = await response.json();
    if (isErrorBody(body)) message = body.message;
  } catch {
    // Error responses can be empty or non-JSON.
  }

  const kind = kindForStatus(response.status);
  return new ApiError(message ?? defaultMessage(kind), kind, response.status);
}

function isErrorBody(value: unknown): value is { message: string } {
  return typeof value === "object" && value !== null && "message" in value && typeof value.message === "string";
}

function kindForStatus(status: number): ApiErrorKind {
  if (status === 401) return "unauthenticated";
  if (status === 403) return "forbidden";
  if (status === 409) return "conflict";
  if (status >= 400 && status < 500) return "validation";
  if (status >= 500) return "server";
  return "unknown";
}

function defaultMessage(kind: ApiErrorKind) {
  switch (kind) {
    case "unauthenticated":
      return "Your session has expired. Please log in again.";
    case "forbidden":
      return "You don't have access to this.";
    case "validation":
      return "Please check your input and try again.";
    case "conflict":
      return "This conflicts with existing data. Please try again.";
    case "server":
      return "The server could not complete your request. Please try again.";
    default:
      return "Something went wrong. Please try again.";
  }
}

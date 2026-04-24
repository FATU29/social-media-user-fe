import { AUTH_API_BASE_URL } from "@/lib/config";
import { ApiEnvelope, ApiError } from "@/lib/api/types";

type ApiRequestOptions = RequestInit & {
  skipJsonContentType?: boolean;
};

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<ApiEnvelope<T>> {
  const { skipJsonContentType, headers: incomingHeaders, ...rest } = options;

  const headers = new Headers(incomingHeaders);
  headers.set("Accept", "application/json");

  if (!skipJsonContentType && rest.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${AUTH_API_BASE_URL}${path}`, {
    ...rest,
    headers,
    credentials: "include",
    cache: "no-store",
  });

  let envelope: ApiEnvelope<T> | null = null;
  try {
    envelope = (await response.json()) as ApiEnvelope<T>;
  } catch {
    envelope = null;
  }

  if (!response.ok) {
    throw new ApiError(
      envelope?.message ?? `Request failed with status ${response.status}`,
      response.status,
      envelope?.code,
      envelope,
    );
  }

  return envelope ?? { code: response.status, message: "Success" };
}

export function getErrorMessage(error: unknown, fallback = "Something went wrong"): string {
  if (error instanceof ApiError) {
    return error.message;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

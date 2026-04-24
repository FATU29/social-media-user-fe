export type GoogleCallbackParams =
  | { status: "error"; message: string }
  | { status: "ok"; code: string; state: string };

export function parseGoogleCallbackParams(currentHref: string): GoogleCallbackParams {
  const currentUrl = new URL(currentHref);
  const code = currentUrl.searchParams.get("code");
  const state = currentUrl.searchParams.get("state");
  const googleError = currentUrl.searchParams.get("error");
  const googleErrorDescription = currentUrl.searchParams.get("error_description");

  if (googleError) {
    return {
      status: "error",
      message: googleErrorDescription ?? `Google returned: ${googleError}`,
    };
  }

  if (!code || !state) {
    return {
      status: "error",
      message: "Missing OAuth callback params: code/state.",
    };
  }

  return { status: "ok", code, state };
}
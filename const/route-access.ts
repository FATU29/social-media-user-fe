import { APP_ROUTES } from "./routes";

export const PUBLIC_PAGE_PATHS = [
  APP_ROUTES.HOME,
  APP_ROUTES.LOGIN,
  "/loign", // Keep typo for now as it's in the system
  APP_ROUTES.REGISTER,
  APP_ROUTES.FORGOT_PASSWORD,
  APP_ROUTES.RESET_PASSWORD,
  APP_ROUTES.AUTH.GOOGLE_CALLBACK,
  APP_ROUTES.AUTH.GOOGLE_SUCCESS,
  APP_ROUTES.PULSE_NET.HOME,
] as const;

const SKIP_INTROSPECT_PAGE_PATHS = [
  APP_ROUTES.AUTH.GOOGLE_CALLBACK,
  APP_ROUTES.AUTH.GOOGLE_SUCCESS,
  APP_ROUTES.PULSE_NET.HOME,
] as const;

export function isPublicPagePath(pathname: string): boolean {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

  return PUBLIC_PAGE_PATHS.some((publicPath) => {
    if (normalizedPath === publicPath) {
      return true;
    }

    return normalizedPath.startsWith(`${publicPath}/`);
  });
}

export function shouldSkipIntrospectPath(pathname: string): boolean {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

  return SKIP_INTROSPECT_PAGE_PATHS.some((skipPath) => {
    if (normalizedPath === skipPath) {
      return true;
    }

    return normalizedPath.startsWith(`${skipPath}/`);
  });
}
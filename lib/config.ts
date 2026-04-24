import { API_PATHS } from "@/const/path";

export const AUTH_API_BASE_URL = (
  process.env.NEXT_PUBLIC_AUTH_API_URL ?? "http://localhost:8080"
).replace(/\/$/, "");

const DEFAULT_GOOGLE_LOGIN_URL = `${AUTH_API_BASE_URL}${API_PATHS.auth.googleLogin}`;

export const GOOGLE_LOGIN_URL = (
  process.env.NEXT_PUBLIC_GOOGLE_LOGIN_URL ?? DEFAULT_GOOGLE_LOGIN_URL
).replace(/\/$/, "");

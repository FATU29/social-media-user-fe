import { GOOGLE_LOGIN_URL } from "@/lib/config";
import { apiRequest } from "@/lib/api/http-client";
import { ApiEnvelope, ApiError, ApiSuccess } from "@/lib/api/types";
import { API_PATHS } from "@/const/path";

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  accessToken: string;
};

export type RegisterRequest = {
  firstname?: string;
  lastname?: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type RegisterResponse = {
  id: string;
  firstname?: string;
  lastname?: string;
  avatar?: string;
  email: string;
};

export type ForgotPasswordRequest = {
  email: string;
};

export type ForgotPasswordResponse = {
  sent: boolean;
};

export type ResetPasswordRequest = {
  email: string;
  otp: string;
  newPassword: string;
};

export type ResetPasswordResponse = {
  success: boolean;
};

export type ValidateMailRequest = {
  email: string;
  otp: string;
};

export type ValidateMailResponse = {
  valid: boolean;
};

export type ResendOtpRequest = {
  email: string;
};

export type ResendOtpResponse = {
  isResent: boolean;
};

export type GoogleCallbackRequest = {
  code: string;
  state: string;
};

export type GoogleCallbackResponse = {
  accessToken: string;
};

export type IntrospectRequest = {
  token: string;
  tokenTypeHint?: string;
  signal?: AbortSignal;
};

export type IntrospectResponse = {
  active: boolean;
  sub?: string;
  exp?: number;
  iat?: number;
  email?: string;
  firstname?: string;
  lastname?: string;
  avatar?: string;
  coverImage?: string;
};

function requireData<T>(result: ApiEnvelope<T>, fallbackMessage: string): ApiSuccess<T> {
  if (typeof result.data === "undefined") {
    throw new ApiError(fallbackMessage, 500, result.code, result);
  }

  return {
    code: result.code,
    message: result.message,
    data: result.data,
  };
}

export const authApi = {
  googleLoginUrl: GOOGLE_LOGIN_URL,

  async login(payload: LoginRequest): Promise<ApiSuccess<LoginResponse>> {
    const result = await apiRequest<LoginResponse>(API_PATHS.auth.login, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    return requireData(result, "Login response is missing access token");
  },

  async register(payload: RegisterRequest): Promise<ApiSuccess<RegisterResponse>> {
    const result = await apiRequest<RegisterResponse>(API_PATHS.auth.register, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    return requireData(result, "Register response is missing user data");
  },

  async validateMail(payload: ValidateMailRequest): Promise<ApiSuccess<ValidateMailResponse>> {
    const result = await apiRequest<ValidateMailResponse>(API_PATHS.auth.validateMail, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    return requireData(result, "Validation response is missing data");
  },

  async resendOtp(payload: ResendOtpRequest): Promise<ApiSuccess<ResendOtpResponse>> {
    const result = await apiRequest<ResendOtpResponse>(API_PATHS.auth.resendOtp, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    return requireData(result, "Resend OTP response is missing data");
  },

  async forgotPassword(payload: ForgotPasswordRequest): Promise<ApiSuccess<ForgotPasswordResponse>> {
    const result = await apiRequest<ForgotPasswordResponse>(API_PATHS.auth.forgotPassword, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    return requireData(result, "Forgot password response is missing data");
  },

  async resetPassword(payload: ResetPasswordRequest): Promise<ApiSuccess<ResetPasswordResponse>> {
    const result = await apiRequest<ResetPasswordResponse>(API_PATHS.auth.resetPassword, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    return requireData(result, "Reset password response is missing data");
  },

  async completeGoogleCallback(
    payload: GoogleCallbackRequest,
  ): Promise<ApiSuccess<GoogleCallbackResponse>> {
    const params = new URLSearchParams({ code: payload.code, state: payload.state });

    const result = await apiRequest<GoogleCallbackResponse>(`${API_PATHS.auth.googleCallback}?${params.toString()}`, {
      method: "GET",
    });

    return requireData(result, "Google callback response is missing token data");
  },

  async introspect(payload: IntrospectRequest): Promise<ApiSuccess<IntrospectResponse>> {
    const result = await apiRequest<IntrospectResponse>(API_PATHS.auth.introspect, {
      method: "POST",
      signal: payload.signal,
      body: JSON.stringify({
        token: payload.token,
        token_type_hint: payload.tokenTypeHint,
      }),
    });

    return requireData(result, "Introspect response is missing token state");
  },

  async logout(accessToken?: string | null): Promise<ApiEnvelope<null>> {
    return await apiRequest<null>(API_PATHS.auth.logout, {
      method: "POST",
      body: JSON.stringify({ accessToken }),
    });
  },
};

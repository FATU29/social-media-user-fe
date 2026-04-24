"use client";

import { useMutation } from "@tanstack/react-query";
import { authApi } from "@/lib/api/auth";
import { useAuthStore } from "@/store/auth-store";

export function useLoginMutation() {
  const setTokens = useAuthStore((state) => state.setTokens);

  return useMutation({
    mutationKey: ["auth", "login"],
    mutationFn: authApi.login,
    onSuccess: (result, variables) => {
      setTokens({ accessToken: result.data.accessToken }, { email: variables.email });
    },
  });
}

export function useRegisterMutation() {
  return useMutation({
    mutationKey: ["auth", "register"],
    mutationFn: authApi.register,
  });
}

export function useValidateMailMutation() {
  return useMutation({
    mutationKey: ["auth", "validate-mail"],
    mutationFn: authApi.validateMail,
  });
}

export function useResendOtpMutation() {
  return useMutation({
    mutationKey: ["auth", "resend-otp"],
    mutationFn: authApi.resendOtp,
  });
}

export function useForgotPasswordMutation() {
  return useMutation({
    mutationKey: ["auth", "forgot-password"],
    mutationFn: authApi.forgotPassword,
  });
}

export function useResetPasswordMutation() {
  return useMutation({
    mutationKey: ["auth", "reset-password"],
    mutationFn: authApi.resetPassword,
  });
}

export function useGoogleCallbackMutation() {
  const setTokens = useAuthStore((state) => state.setTokens);

  return useMutation({
    mutationKey: ["auth", "google-callback"],
    mutationFn: authApi.completeGoogleCallback,
    onSuccess: (result) => {
      setTokens({
        accessToken: result.data.accessToken,
      });
    },
  });
}

export function useLogoutMutation() {
  const clearAuth = useAuthStore((state) => state.clearAuth);

  return useMutation({
    mutationKey: ["auth", "logout"],
    mutationFn: (accessToken: string | null) => authApi.logout(accessToken),
    onSettled: () => {
      clearAuth();
    },
  });
}

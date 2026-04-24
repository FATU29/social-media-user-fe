export const API_PATHS = {
  auth: {
    googleLogin: "/auth/google",
    googleCallback: "/auth/google/callback",
    introspect: "/auth/introspect",
    login: "/auth/login",
    register: "/auth/register",
    validateMail: "/auth/validate-mail",
    resendOtp: "/auth/resend-otp",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    logout: "/auth/logout",
  },
} as const;

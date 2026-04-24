export const APP_ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot",
  RESET_PASSWORD: "/reset-password",
  AUTH: {
    GOOGLE_CALLBACK: "/auth/google/callback",
    GOOGLE_SUCCESS: "/auth/google/success",
  },
  PULSE_NET: {
    HOME: "/pulse-net",
    VIDEO: "/pulse-net/video",
    MARKETPLACE: "/pulse-net/marketplace",
    GROUPS: "/pulse-net/groups",
    GAMING: "/pulse-net/gaming",
    PROFILE: (id: string) => `/pulse-net/profile/${id}`,
  },
} as const;

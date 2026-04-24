import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type AuthTokens = {
  accessToken: string;
};

type AuthStore = {
  accessToken: string | null;
  email: string | null;
  firstname: string | null;
  lastname: string | null;
  avatar: string | null;
  coverImage: string | null;
  isHydrated: boolean;
  setTokens: (
    tokens: AuthTokens, 
    user?: { 
      email?: string | null; 
      firstname?: string | null; 
      lastname?: string | null; 
      avatar?: string | null;
      coverImage?: string | null;
    }
  ) => void;
  setUserProfile: (user: {
    email?: string | null;
    firstname?: string | null;
    lastname?: string | null;
    avatar?: string | null;
    coverImage?: string | null;
  }) => void;
  clearAuth: () => void;
  setHydrated: (isHydrated: boolean) => void;
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      accessToken: null,
      email: null,
      firstname: null,
      lastname: null,
      avatar: null,
      coverImage: null,
      isHydrated: false,
      setTokens: (tokens, user = {}) =>
        set({
          accessToken: tokens.accessToken,
          email: user.email,
          firstname: user.firstname,
          lastname: user.lastname,
          avatar: user.avatar,
          coverImage: user.coverImage,
        }),
      setUserProfile: (user) =>
        set((state) => ({
          email: user.email !== undefined ? user.email : state.email,
          firstname: user.firstname !== undefined ? user.firstname : state.firstname,
          lastname: user.lastname !== undefined ? user.lastname : state.lastname,
          avatar: user.avatar !== undefined ? user.avatar : state.avatar,
          coverImage: user.coverImage !== undefined ? user.coverImage : state.coverImage,
        })),
      clearAuth: () =>
        set({
          accessToken: null,
          email: null,
          firstname: null,
          lastname: null,
          avatar: null,
          coverImage: null,
        }),
      setHydrated: (isHydrated) => set({ isHydrated }),
    }),
    {
      name: "auth-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        accessToken: state.accessToken,
        email: state.email,
        firstname: state.firstname,
        lastname: state.lastname,
        avatar: state.avatar,
        coverImage: state.coverImage,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);

export function useIsAuthenticated(): boolean {
  return useAuthStore((state) => Boolean(state.accessToken));
}

"use client";

import {
  Backdrop,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { isPublicPagePath, shouldSkipIntrospectPath } from "@/const/route-access";
import { authApi } from "@/lib/api/auth";
import { useAuthStore } from "@/store/auth-store";
import { usePathname, useRouter } from "next/navigation";
import { PropsWithChildren, useEffect, useMemo } from "react";

import { APP_ROUTES } from "@/const/routes";

const INTROSPECT_TIMEOUT_MS = 3000;

export default function AuthRouteGuard({ children }: PropsWithChildren) {
  const router = useRouter();
  const pathname = usePathname();

  const accessToken = useAuthStore((state) => state.accessToken);
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const setUserProfile = useAuthStore((state) => state.setUserProfile);

  const isPublicRoute = useMemo(() => {
    return isPublicPagePath(pathname ?? "/");
  }, [pathname]);

  const isSkipIntrospectRoute = useMemo(() => {
    return shouldSkipIntrospectPath(pathname ?? "/");
  }, [pathname]);

  const introspectQuery = useQuery({
    queryKey: ["auth", "introspect", accessToken],
    enabled: isHydrated && Boolean(accessToken) && !isSkipIntrospectRoute,
    retry: 0,
    queryFn: async ({ signal }) => {
      if (!accessToken) {
        throw new Error("Access token is missing");
      }

      const timeoutController = new AbortController();
      const timeoutId = setTimeout(() => {
        timeoutController.abort();
      }, INTROSPECT_TIMEOUT_MS);

      const abortFromQuery = () => {
        timeoutController.abort();
      };

      signal.addEventListener("abort", abortFromQuery);

      try {
        return await authApi.introspect({
          token: accessToken,
          tokenTypeHint: "access_token",
          signal: timeoutController.signal,
        });
      } finally {
        clearTimeout(timeoutId);
        signal.removeEventListener("abort", abortFromQuery);
      }
    },
  });

  useEffect(() => {
    if (!isHydrated || !accessToken || isSkipIntrospectRoute) {
      return;
    }

    if (introspectQuery.isError) {
      clearAuth();
      return;
    }

    if (introspectQuery.isSuccess && !introspectQuery.data.data.active) {
      clearAuth();
      return;
    }

    if (introspectQuery.isSuccess && introspectQuery.data.data.active) {
      const { email, firstname, lastname, avatar, coverImage } = introspectQuery.data.data;
      setUserProfile({ email, firstname, lastname, avatar, coverImage });

      if (pathname === APP_ROUTES.HOME) {
        router.replace(APP_ROUTES.PULSE_NET.HOME);
      }
    }
  }, [
    accessToken,
    clearAuth,
    introspectQuery.data?.data,
    introspectQuery.data?.data.active,
    introspectQuery.isError,
    introspectQuery.isSuccess,
    isHydrated,
    isSkipIntrospectRoute,
    pathname,
    router,
    setUserProfile,
  ]);

  const hasIntrospectAuthError =
    !isSkipIntrospectRoute &&
    (introspectQuery.isError || (introspectQuery.isSuccess && !introspectQuery.data.data.active));

  const isCheckingProtectedToken =
    !isPublicRoute &&
    !isSkipIntrospectRoute &&
    Boolean(accessToken) &&
    introspectQuery.isPending;

  const isLoginDialogOpen =
    isHydrated &&
    !isPublicRoute &&
    (!accessToken || hasIntrospectAuthError);

  const handleGoToLogin = () => {
    const currentPath = pathname && pathname !== APP_ROUTES.LOGIN ? pathname : APP_ROUTES.HOME;
    router.replace(`${APP_ROUTES.LOGIN}?redirect=${encodeURIComponent(currentPath)}`);
  };

  return (
    <>
      {children}

      <Backdrop
        open={isCheckingProtectedToken}
        sx={{ color: "#ffffff", zIndex: (theme) => theme.zIndex.modal + 1 }}
      >
        <CircularProgress color="inherit" />
      </Backdrop>

      <Dialog
        open={isLoginDialogOpen}
        onClose={(_, reason) => {
          if (reason === "backdropClick" || reason === "escapeKeyDown") {
            return;
          }
        }}
      >
        <DialogTitle>Login required</DialogTitle>
        <DialogContent>
          <DialogContentText>
            You need to sign in before continuing to this page.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button variant="contained" onClick={handleGoToLogin}>
            Go to login
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
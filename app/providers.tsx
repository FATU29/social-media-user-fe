"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import AuthRouteGuard from "@/components/auth/AuthRouteGuard";
import { makeQueryClient } from "@/lib/query-client";
import { PropsWithChildren, useMemo, useState } from "react";

export default function Providers({ children }: PropsWithChildren) {
  const [queryClient] = useState(makeQueryClient);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: "light",
          primary: {
            main: "#0f6b5f",
          },
          secondary: {
            main: "#d95f2f",
          },
          background: {
            default: "#f2f7f5",
            paper: "#ffffff",
          },
          text: {
            primary: "#112524",
            secondary: "#3d5c59",
          },
        },
        shape: {
          borderRadius: 16,
        },
        typography: {
          fontFamily: 'var(--font-geist-sans), "Segoe UI", sans-serif',
          h1: {
            fontWeight: 700,
            letterSpacing: "-0.02em",
          },
          h2: {
            fontWeight: 700,
            letterSpacing: "-0.02em",
          },
          h3: {
            fontWeight: 700,
            letterSpacing: "-0.02em",
          },
          h4: {
            fontWeight: 700,
            letterSpacing: "-0.02em",
          },
          button: {
            textTransform: "none",
            fontWeight: 700,
          },
        },
      }),
    [],
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthRouteGuard>{children}</AuthRouteGuard>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

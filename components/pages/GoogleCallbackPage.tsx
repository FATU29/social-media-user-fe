"use client";

import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlined";
import HourglassTopIcon from "@mui/icons-material/HourglassTop";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useGoogleCallbackMutation } from "@/hooks/use-auth-mutations";
import { authApi } from "@/lib/api/auth";
import { getErrorMessage } from "@/lib/api/http-client";
import { parseGoogleCallbackParams } from "@/lib/utils/google-callback";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { APP_ROUTES } from "@/const/routes";

type CallbackStatus = "loading" | "success" | "error";

export default function GoogleCallbackPage() {
  const router = useRouter();
  const googleCallbackMutation = useGoogleCallbackMutation();
  const hasRequested = useRef(false);

  const [status, setStatus] = useState<CallbackStatus>("loading");
  const [description, setDescription] = useState<string>("Checking Google callback data...");

  useEffect(() => {
    if (hasRequested.current) {
      return;
    }

    hasRequested.current = true;

    const run = async () => {
      const callbackParams = parseGoogleCallbackParams(window.location.href);

      if (callbackParams.status === "error") {
        setStatus("error");
        setDescription(callbackParams.message);
        return;
      }

      const { code, state } = callbackParams;

      try {
        await googleCallbackMutation.mutateAsync({ code, state });

        router.replace(APP_ROUTES.PULSE_NET.HOME);
      } catch (error) {
        setStatus("error");
        setDescription(getErrorMessage(error, "Cannot complete Google sign in."));
      }
    };

    void run();


  }, [googleCallbackMutation, router]);

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        py: { xs: 4, md: 8 },
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4.5 },
            border: "1px solid",
            borderColor: "rgba(17, 37, 36, 0.12)",
            background: "linear-gradient(180deg, #ffffff 0%, #f8fcfb 100%)",
            boxShadow: "0 18px 60px rgba(17, 37, 36, 0.08)",
          }}
        >
          <Stack spacing={2.5} sx={{ alignItems: "center", textAlign: "center" }}>
            {status === "loading" && (
              <>
                <CircularProgress color="primary" />
                <Typography variant="h5" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <HourglassTopIcon />
                  Processing callback
                </Typography>
              </>
            )}

            {status === "success" && (
              <>
                <CheckCircleOutlineIcon color="success" sx={{ fontSize: 40 }} />
                <Typography variant="h5">Sign in complete</Typography>
              </>
            )}

            {status === "error" && (
              <>
                <ErrorOutlineIcon color="error" sx={{ fontSize: 40 }} />
                <Typography variant="h5">Sign in failed</Typography>
              </>
            )}

            <Alert severity={status === "error" ? "error" : status === "success" ? "success" : "info"}>
              {description}
            </Alert>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ width: "100%" }}>
              <Button fullWidth variant="outlined" onClick={() => router.replace(APP_ROUTES.HOME)}>
                Back to Home
              </Button>
              {status === "error" && (
                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => window.location.assign(authApi.googleLoginUrl)}
                >
                  Retry Google Login
                </Button>
              )}
            </Stack>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}

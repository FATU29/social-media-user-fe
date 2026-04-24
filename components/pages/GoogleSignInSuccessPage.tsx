"use client";

import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import {
  Box,
  Button,
  Chip,
  Container,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import PlatformLogo from "@/components/brand/PlatformLogo";
import { useRouter } from "next/navigation";
import { APP_ROUTES } from "@/const/routes";


export default function GoogleSignInSuccessPage() {
  const router = useRouter();

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        background:
          "radial-gradient(circle at 12% 18%, rgba(15, 107, 95, 0.16) 0%, transparent 42%), radial-gradient(circle at 88% 82%, rgba(217, 95, 47, 0.14) 0%, transparent 46%), linear-gradient(180deg, #f4fbf9 0%, #eef7f4 100%)",
        py: { xs: 4, md: 8 },
      }}
    >
      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4.5 },
            borderRadius: 4,
            border: "1px solid rgba(17, 37, 36, 0.12)",
            background: "linear-gradient(160deg, #ffffff 0%, #f3fbf8 100%)",
            boxShadow: "0 24px 70px rgba(17, 37, 36, 0.12)",
          }}
        >
          <Stack spacing={2.3} sx={{ textAlign: "center", alignItems: "center" }}>
            <PlatformLogo />

            <Chip
              label="Google Sign-In"
              color="secondary"
              sx={{ fontWeight: 700, letterSpacing: "0.01em" }}
            />

            <CheckCircleRoundedIcon color="success" sx={{ fontSize: 56 }} />

            <Stack spacing={0.8}>
              <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
                Welcome to PulseNet
              </Typography>
              <Typography color="text.secondary">
                Signed in with Google successfully. We are preparing your experience.
              </Typography>
            </Stack>

            <Box sx={{ width: "100%", pt: 0.8 }}>
              <LinearProgress
                sx={{
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: "rgba(15, 107, 95, 0.14)",
                  "& .MuiLinearProgress-bar": {
                    borderRadius: 999,
                  },
                }}
              />
            </Box>

            <Button
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              onClick={() => router.replace(APP_ROUTES.PULSE_NET.HOME)}
              sx={{ borderRadius: 999, px: 3.2 }}
            >
              Start using PulseNet
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}

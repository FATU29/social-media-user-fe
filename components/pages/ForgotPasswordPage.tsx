"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import LockResetIcon from "@mui/icons-material/LockReset";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Alert, Box, Button, Stack, TextField, Typography, IconButton } from "@mui/material";
import AuthPageCard from "@/components/auth/AuthPageCard";
import { useForgotPasswordMutation, useResetPasswordMutation } from "@/hooks/use-auth-mutations";
import { getErrorMessage } from "@/lib/api/http-client";
import {
  ForgotPasswordFormValues,
  forgotPasswordSchema,
  ResetPasswordFormValues,
  resetPasswordSchema
} from "@/lib/validation/auth-schemas";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { APP_ROUTES } from "@/const/routes";

const linkStyle = {
  color: "inherit",
  textDecoration: "none",
  fontWeight: 600,
};

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [userEmail, setUserEmail] = useState("");

  const forgotPasswordMutation = useForgotPasswordMutation();
  const resetPasswordMutation = useResetPasswordMutation();

  // Redirect to login after success
  useEffect(() => {
    if (resetPasswordMutation.isSuccess) {
      const timer = setTimeout(() => {
        router.push(APP_ROUTES.LOGIN);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [resetPasswordMutation.isSuccess, router]);

  const forgotForm = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const resetForm = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: "",
      otp: "",
      newPassword: "",
    },
  });

  const onSendOtp = forgotForm.handleSubmit(async (values) => {
    await forgotPasswordMutation.mutateAsync(values);
    setUserEmail(values.email);
    resetForm.setValue("email", values.email);
    setStep(2);
  });

  const onResetPassword = resetForm.handleSubmit(async (values) => {
    await resetPasswordMutation.mutateAsync(values);
  });

  return (
    <AuthPageCard
      title={step === 1 ? "Forgot password" : "Reset your password"}
      subtitle={
        step === 1
          ? "Enter your email to receive a reset OTP code."
          : `We've sent an OTP to ${userEmail}. Please enter it below with your new password.`
      }
    >
      <Stack spacing={2.5}>
        {step === 1 ? (
          <Stack component="form" spacing={2} onSubmit={onSendOtp} noValidate>
            {forgotPasswordMutation.isError && (
              <Alert severity="error">
                {getErrorMessage(forgotPasswordMutation.error, "Cannot send reset OTP")}
              </Alert>
            )}

            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              error={Boolean(forgotForm.formState.errors.email)}
              helperText={forgotForm.formState.errors.email?.message}
              {...forgotForm.register("email")}
            />

            <Button
              type="submit"
              variant="contained"
              startIcon={<MarkEmailReadIcon />}
              disabled={forgotPasswordMutation.isPending}
              sx={{ py: 1.2 }}
            >
              {forgotPasswordMutation.isPending ? "Sending OTP..." : "Send reset OTP"}
            </Button>
          </Stack>
        ) : (
          <Stack component="form" spacing={2} onSubmit={onResetPassword} noValidate>
            <Box sx={{ display: "flex", alignItems: "center", mb: -1 }}>
              <IconButton size="small" onClick={() => setStep(1)} sx={{ mr: 1 }}>
                <ArrowBackIcon fontSize="small" />
              </IconButton>
              <Typography variant="body2" color="text.secondary">
                Change email
              </Typography>
            </Box>

            {resetPasswordMutation.isError && (
              <Alert severity="error">
                {getErrorMessage(resetPasswordMutation.error, "Reset password failed")}
              </Alert>
            )}

            {resetPasswordMutation.isSuccess && (
              <Alert severity="success">{resetPasswordMutation.data.message}</Alert>
            )}

            <TextField
              label="Email"
              type="email"
              disabled
              value={userEmail}
            />

            <TextField
              label="OTP"
              autoFocus
              error={Boolean(resetForm.formState.errors.otp)}
              helperText={resetForm.formState.errors.otp?.message}
              {...resetForm.register("otp")}
            />

            <TextField
              label="New password"
              type="password"
              autoComplete="new-password"
              error={Boolean(resetForm.formState.errors.newPassword)}
              helperText={resetForm.formState.errors.newPassword?.message}
              {...resetForm.register("newPassword")}
            />

            <Button
              type="submit"
              variant="contained"
              startIcon={<LockResetIcon />}
              disabled={resetPasswordMutation.isPending}
              sx={{ py: 1.2 }}
            >
              {resetPasswordMutation.isPending ? "Updating..." : "Update password"}
            </Button>
          </Stack>
        )}

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 1,
          }}
        >
          <Typography variant="body2">
            <Link href={APP_ROUTES.LOGIN} style={linkStyle}>
              Back to login
            </Link>
          </Typography>
        </Box>
      </Stack>
    </AuthPageCard>
  );
}

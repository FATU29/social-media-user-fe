"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import LockResetIcon from "@mui/icons-material/LockReset";
import { Alert, Box, Button, Stack, TextField, Typography } from "@mui/material";
import AuthPageCard from "@/components/auth/AuthPageCard";
import { useResetPasswordMutation } from "@/hooks/use-auth-mutations";
import { getErrorMessage } from "@/lib/api/http-client";
import { ResetPasswordFormValues, resetPasswordSchema } from "@/lib/validation/auth-schemas";
import Link from "next/link";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { APP_ROUTES } from "@/const/routes";

const linkStyle = {
  color: "inherit",
  textDecoration: "none",
  fontWeight: 600,
};

export default function ResetPasswordPage() {
  const resetPasswordMutation = useResetPasswordMutation();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: "",
      otp: "",
      newPassword: "",
    },
  });

  useEffect(() => {
    const email = new URL(window.location.href).searchParams.get("email");
    if (email) {
      setValue("email", email);
    }
  }, [setValue]);

  const onSubmit = handleSubmit(async (values) => {
    await resetPasswordMutation.mutateAsync(values);
  });

  return (
    <AuthPageCard title="Reset password" subtitle="Use email + OTP + your new password.">
      <Stack component="form" spacing={2} onSubmit={onSubmit} noValidate>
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
          autoComplete="email"
          error={Boolean(errors.email)}
          helperText={errors.email?.message}
          {...register("email")}
        />

        <TextField
          label="OTP"
          error={Boolean(errors.otp)}
          helperText={errors.otp?.message}
          {...register("otp")}
        />

        <TextField
          label="New password"
          type="password"
          autoComplete="new-password"
          error={Boolean(errors.newPassword)}
          helperText={errors.newPassword?.message}
          {...register("newPassword")}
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

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Typography variant="body2">
            <Link href={APP_ROUTES.FORGOT_PASSWORD} style={linkStyle}>
              Request OTP again
            </Link>
          </Typography>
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

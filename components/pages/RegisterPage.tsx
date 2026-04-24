"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import AppRegistrationIcon from "@mui/icons-material/AppRegistration";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Alert, Box, Button, Stack, TextField, Typography, IconButton } from "@mui/material";
import AuthPageCard from "@/components/auth/AuthPageCard";
import { useRegisterMutation, useValidateMailMutation, useResendOtpMutation } from "@/hooks/use-auth-mutations";
import { getErrorMessage } from "@/lib/api/http-client";
import { RegisterFormValues, registerSchema } from "@/lib/validation/auth-schemas";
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

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [userEmail, setUserEmail] = useState("");
  const [otp, setOtp] = useState("");

  const registerMutation = useRegisterMutation();
  const validateMailMutation = useValidateMailMutation();
  const resendOtpMutation = useResendOtpMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  // Handle auto-redirect after successful verification
  useEffect(() => {
    if (validateMailMutation.isSuccess) {
      const timer = setTimeout(() => {
        router.push(APP_ROUTES.LOGIN);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [validateMailMutation.isSuccess, router]);

  const onRegister = handleSubmit(async (values) => {
    try {
      await registerMutation.mutateAsync({
        firstname: values.firstname.trim() || undefined,
        lastname: values.lastname.trim() || undefined,
        email: values.email,
        password: values.password,
        confirmPassword: values.confirmPassword,
      });
      setUserEmail(values.email);
      setStep(2);
    } catch (error: unknown) {
      // If OTP already sent and valid, move to step 2 automatically
      if (error instanceof Error && error.message.includes("OTP has been sent to your email")) {
        setUserEmail(values.email);
        setStep(2);
      }
    }
  });

  const onVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return;
    await validateMailMutation.mutateAsync({
      email: userEmail,
      otp,
    });
  };

  const onResendOtp = async () => {
    await resendOtpMutation.mutateAsync({ email: userEmail });
  };

  return (
    <AuthPageCard
      title={step === 1 ? "Register" : "Verify your email"}
      subtitle={
        step === 1
          ? "Create account to get started with PulseNet."
          : `Please enter the OTP sent to ${userEmail} to activate your account.`
      }
    >
      <Stack spacing={2.5}>
        {step === 1 ? (
          <Stack component="form" spacing={2} onSubmit={onRegister} noValidate>
            {registerMutation.isError && !registerMutation.error?.message?.includes("OTP has been sent") && (
              <Alert severity="error">{getErrorMessage(registerMutation.error, "Register failed")}</Alert>
            )}

            <Stack direction="row" spacing={2}>
              <TextField
                label="First name"
                fullWidth
                error={Boolean(errors.firstname)}
                helperText={errors.firstname?.message}
                {...register("firstname")}
              />
              <TextField
                label="Last name"
                fullWidth
                error={Boolean(errors.lastname)}
                helperText={errors.lastname?.message}
                {...register("lastname")}
              />
            </Stack>

            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              error={Boolean(errors.email)}
              helperText={errors.email?.message}
              {...register("email")}
            />

            <TextField
              label="Password"
              type="password"
              autoComplete="new-password"
              error={Boolean(errors.password)}
              helperText={errors.password?.message}
              {...register("password")}
            />

            <TextField
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              error={Boolean(errors.confirmPassword)}
              helperText={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />

            <Button
              type="submit"
              variant="contained"
              startIcon={<AppRegistrationIcon />}
              disabled={registerMutation.isPending}
              sx={{ py: 1.2 }}
            >
              {registerMutation.isPending ? "Creating account..." : "Create account"}
            </Button>
          </Stack>
        ) : (
          <Stack component="form" spacing={2} onSubmit={onVerify} noValidate>
            <Box sx={{ display: "flex", alignItems: "center", mb: -1 }}>
              <IconButton size="small" onClick={() => setStep(1)} sx={{ mr: 1 }}>
                <ArrowBackIcon fontSize="small" />
              </IconButton>
              <Typography variant="body2" color="text.secondary">
                Edit registration info
              </Typography>
            </Box>

            {validateMailMutation.isError && (
              <Alert severity="error">{getErrorMessage(validateMailMutation.error, "Verification failed")}</Alert>
            )}

            {resendOtpMutation.isError && (
              <Alert severity="error">{getErrorMessage(resendOtpMutation.error, "Resend failed")}</Alert>
            )}

            {(validateMailMutation.isSuccess || resendOtpMutation.isSuccess) && (
              <Alert severity="success">
                {validateMailMutation.isSuccess
                  ? validateMailMutation.data?.message
                  : resendOtpMutation.data?.message}
              </Alert>
            )}

            <TextField
              label="Email"
              disabled
              value={userEmail}
            />

            <TextField
              label="OTP Code"
              autoFocus
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit code"
            />

            <Button
              type="submit"
              variant="contained"
              startIcon={<MarkEmailReadIcon />}
              disabled={validateMailMutation.isPending}
              sx={{ py: 1.2 }}
            >
              {validateMailMutation.isPending ? "Verifying..." : "Verify account"}
            </Button>

            <Button
              variant="text"
              size="small"
              onClick={onResendOtp}
              disabled={resendOtpMutation.isPending}
            >
              {resendOtpMutation.isPending ? "Resending..." : "Resend OTP"}
            </Button>
          </Stack>
        )}

        <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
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

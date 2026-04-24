"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import GoogleIcon from "@mui/icons-material/Google";
import LoginIcon from "@mui/icons-material/Login";
import { Alert, Box, Button, Divider, Stack, TextField, Typography } from "@mui/material";
import AuthPageCard from "@/components/auth/AuthPageCard";
import { useLoginMutation } from "@/hooks/use-auth-mutations";
import { authApi } from "@/lib/api/auth";
import { getErrorMessage } from "@/lib/api/http-client";
import { LoginFormValues, loginSchema } from "@/lib/validation/auth-schemas";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { APP_ROUTES } from "@/const/routes";

const linkStyle = {
  color: "inherit",
  textDecoration: "none",
  fontWeight: 600,
};

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const loginMutation = useLoginMutation();
  const googleLoginUrl = useMemo(() => authApi.googleLoginUrl, []);

  const redirectPath = useMemo(() => {
    const candidate = searchParams.get("redirect");

    if (!candidate) {
      return APP_ROUTES.HOME;
    }

    if (!candidate.startsWith("/") || candidate.startsWith("//")) {
      return APP_ROUTES.HOME;
    }

    return candidate;
  }, [searchParams]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    const result = await loginMutation.mutateAsync(values);

    if (result.data.accessToken) {
      router.replace(redirectPath);
    }
  });

  return (
    <AuthPageCard title="Login" subtitle="Sign in with email/password or Google OAuth.">
      <Stack component="form" spacing={2} onSubmit={onSubmit} noValidate>
        {loginMutation.isError && (
          <Alert severity="error">{getErrorMessage(loginMutation.error, "Login failed")}</Alert>
        )}

        {loginMutation.isSuccess && <Alert severity="success">{loginMutation.data.message}</Alert>}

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
          autoComplete="current-password"
          error={Boolean(errors.password)}
          helperText={errors.password?.message}
          {...register("password")}
        />

        <Button
          type="submit"
          variant="contained"
          startIcon={<LoginIcon />}
          disabled={loginMutation.isPending}
          sx={{ py: 1.2 }}
        >
          {loginMutation.isPending ? "Signing in..." : "Sign in"}
        </Button>

        <Divider>or</Divider>

        <Button
          variant="outlined"
          startIcon={<GoogleIcon />}
          onClick={() => window.location.assign(googleLoginUrl)}
          sx={{ py: 1.2 }}
        >
          Continue with Google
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
            <Link href={APP_ROUTES.REGISTER} style={linkStyle}>
              Create account
            </Link>
          </Typography>
          <Typography variant="body2">
            <Link href={APP_ROUTES.FORGOT_PASSWORD} style={linkStyle}>
              Forgot password?
            </Link>
          </Typography>
        </Box>
      </Stack>
    </AuthPageCard>
  );
}

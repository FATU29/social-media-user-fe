"use client";

import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import { Button } from "@mui/material";
import AppErrorState from "@/components/feedback/AppErrorState";
import Link from "next/link";
import { useEffect } from "react";

type RouteErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function RouteErrorPage({ error, reset }: RouteErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const detail =
    process.env.NODE_ENV === "development"
      ? error.message
      : "An unexpected error occurred while processing your request.";

  const digest = error.digest ? `Ref: ${error.digest}` : undefined;

  return (
    <AppErrorState
      title="Something went wrong"
      description="This section failed to load. You can retry or go back to the home page."
      detail={[detail, digest].filter(Boolean).join(" ")}
      actions={
        <>
          <Button
            fullWidth
            variant="contained"
            startIcon={<RefreshRoundedIcon />}
            onClick={reset}
          >
            Try again
          </Button>
          <Link href="/" style={{ textDecoration: "none", width: "100%" }}>
            <Button fullWidth variant="outlined" startIcon={<HomeRoundedIcon />}>
              Back to home
            </Button>
          </Link>
        </>
      }
    />
  );
}

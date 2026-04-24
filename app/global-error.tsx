"use client";

import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import { Button } from "@mui/material";
import AppErrorState from "@/components/feedback/AppErrorState";
import "./globals.css";
import { useEffect } from "react";

type GlobalErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalErrorPage({ error, reset }: GlobalErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const detail =
    process.env.NODE_ENV === "development"
      ? error.message
      : "A fatal error happened and the application could not recover automatically.";

  const digest = error.digest ? `Ref: ${error.digest}` : undefined;

  return (
    <html lang="en">
      <body>
        <AppErrorState
          title="Application crashed"
          description="Please try to recover or return to the home page."
          detail={[detail, digest].filter(Boolean).join(" ")}
          actions={
            <>
              <Button
                fullWidth
                variant="contained"
                startIcon={<RefreshRoundedIcon />}
                onClick={reset}
              >
                Recover app
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<HomeRoundedIcon />}
                onClick={() => {
                  window.location.assign("/");
                }}
              >
                Back to home
              </Button>
            </>
          }
        />
      </body>
    </html>
  );
}

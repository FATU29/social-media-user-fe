import ReportProblemOutlinedIcon from "@mui/icons-material/ReportProblemOutlined";
import { Alert, AlertColor, Box, Container, Paper, Stack, Typography } from "@mui/material";
import { ReactNode } from "react";

type AppErrorStateProps = {
  title: string;
  description: string;
  detail?: string;
  detailSeverity?: AlertColor;
  icon?: ReactNode;
  actions?: ReactNode;
};

export default function AppErrorState({
  title,
  description,
  detail,
  detailSeverity = "error",
  icon,
  actions,
}: AppErrorStateProps) {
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
          <Stack spacing={2.5}>
            <Stack spacing={1.2} sx={{ alignItems: "center", textAlign: "center" }}>
              {icon ?? <ReportProblemOutlinedIcon color="error" sx={{ fontSize: 40 }} />}
              <Typography variant="h4" sx={{ lineHeight: 1.1 }}>
                {title}
              </Typography>
              <Typography color="text.secondary">{description}</Typography>
            </Stack>

            {detail ? <Alert severity={detailSeverity}>{detail}</Alert> : null}

            {actions ? (
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2}>
                {actions}
              </Stack>
            ) : null}
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}

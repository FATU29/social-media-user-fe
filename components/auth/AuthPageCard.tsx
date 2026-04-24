import { Box, Container, Paper, Stack, Typography } from "@mui/material";
import { PropsWithChildren } from "react";

type AuthPageCardProps = PropsWithChildren<{
  title: string;
  subtitle: string;
}>;

export default function AuthPageCard({ title, subtitle, children }: AuthPageCardProps) {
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
          <Stack spacing={3}>
            <Stack spacing={1}>
              <Typography variant="h4">{title}</Typography>
              <Typography color="text.secondary">{subtitle}</Typography>
            </Stack>
            {children}
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}

import { Box, Stack, Typography } from "@mui/material";

type PlatformLogoProps = {
  compact?: boolean;
};

export default function PlatformLogo({ compact = false }: PlatformLogoProps) {
  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
      <Box
        sx={{
          width: compact ? 36 : 42,
          height: compact ? 36 : 42,
          borderRadius: "14px",
          background:
            "radial-gradient(circle at 30% 20%, #4ce0c8 0%, #0f6b5f 45%, #09423a 100%)",
          boxShadow: "0 12px 24px rgba(15, 107, 95, 0.32)",
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 6,
            right: 7,
            width: 11,
            height: 11,
            borderRadius: "50%",
            backgroundColor: "rgba(255, 255, 255, 0.75)",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            inset: 8,
            borderRadius: "10px",
            border: "1px solid rgba(255, 255, 255, 0.35)",
          },
        }}
      />

      <Stack spacing={0}>
        <Typography
          variant={compact ? "h6" : "h5"}
          sx={{ fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em" }}
        >
          PulseNet
        </Typography>
        {!compact ? (
          <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: "0.08em" }}>
            SOCIAL SPACE
          </Typography>
        ) : null}
      </Stack>
    </Stack>
  );
}
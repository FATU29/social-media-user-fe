import PlatformLogo from "@/components/brand/PlatformLogo";
import { Box, Button, Chip, Container, Paper, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { APP_ROUTES } from "@/const/routes";

const linkStyle = {
  textDecoration: "none",
};

const features = [
  {
    title: "Interest-based communities",
    description: "Join focused spaces for tech, design, photography, gaming, and local events.",
  },
  {
    title: "Safe and healthy discussions",
    description: "Smart moderation tools and user controls help keep conversations constructive.",
  },
  {
    title: "Share in every format",
    description: "Post short updates, stories, photos, and long-form notes in one timeline.",
  },
  {
    title: "Built for creators",
    description: "Analytics and audience tools make it easier to grow and stay connected.",
  },
];

const highlights = [
  "1.2M+ monthly active users",
  "120+ communities launched every day",
  "99.9% platform uptime",
];

export default function HomePage() {
  return (
    <Box
      sx={{
        minHeight: "100dvh",
        py: { xs: 2, md: 4 },
        position: "relative",
        overflow: "clip",
        "&::before": {
          content: '""',
          position: "absolute",
          width: { xs: 240, md: 360 },
          height: { xs: 240, md: 360 },
          top: { xs: -80, md: -120 },
          right: { xs: -110, md: -120 },
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(15, 107, 95, 0.25) 0%, transparent 70%)",
          pointerEvents: "none",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          width: { xs: 280, md: 420 },
          height: { xs: 280, md: 420 },
          bottom: { xs: -140, md: -190 },
          left: { xs: -120, md: -130 },
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(217, 95, 47, 0.2) 0%, transparent 70%)",
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Box
          component="header"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            p: 1,
            pl: { xs: 0.2, sm: 0.6 },
          }}
        >
          <Link href={APP_ROUTES.HOME} style={linkStyle}>
            <PlatformLogo compact />
          </Link>

          <Stack direction="row" spacing={1.1}>
            <Link href={APP_ROUTES.LOGIN} style={linkStyle}>
              <Button color="inherit" variant="text" sx={{ px: { xs: 1.4, sm: 2.2 } }}>
                Login
              </Button>
            </Link>

            <Link href={APP_ROUTES.REGISTER} style={linkStyle}>
              <Button
                variant="contained"
                sx={{
                  px: { xs: 1.8, sm: 2.6 },
                  borderRadius: 999,
                  boxShadow: "0 10px 24px rgba(15, 107, 95, 0.35)",
                }}
              >
                Register
              </Button>
            </Link>
          </Stack>
        </Box>

        <Box
          component="main"
          sx={{
            mt: { xs: 5, md: 8 },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" },
            gap: { xs: 4, md: 5 },
          }}
        >
          <Stack spacing={3}>
            <Chip
              label="The social platform for meaningful circles"
              color="secondary"
              sx={{ width: "fit-content", fontWeight: 700 }}
            />

            <Stack spacing={1.8}>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: "2rem", sm: "2.75rem", md: "3.25rem" },
                  lineHeight: 1,
                  letterSpacing: "-0.04em",
                }}
              >
                Share ideas, build communities, and stay close to what matters.
              </Typography>

              <Typography color="text.secondary" sx={{ maxWidth: 640 }}>
                PulseNet is a social media platform where people discover new communities,
                connect with friends, and publish content that sparks real conversations.
              </Typography>
            </Stack>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.3}>
              <Link href={APP_ROUTES.REGISTER} style={linkStyle}>
                <Button
                  size="large"
                  variant="contained"
                  sx={{
                    minWidth: 190,
                    py: 1.3,
                    borderRadius: 999,
                    boxShadow: "0 14px 30px rgba(15, 107, 95, 0.32)",
                  }}
                >
                  Create free account
                </Button>
              </Link>

              <Link href={APP_ROUTES.LOGIN} style={linkStyle}>
                <Button size="large" variant="outlined" sx={{ minWidth: 160, py: 1.3 }}>
                  I already have one
                </Button>
              </Link>
            </Stack>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 1.2,
              }}
            >
              {features.map((feature) => (
                <Paper
                  key={feature.title}
                  elevation={0}
                  sx={{
                    p: 2,
                    border: "1px solid rgba(17, 37, 36, 0.12)",
                    background:
                      "linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(248, 252, 251, 0.92) 100%)",
                  }}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.6 }}>
                    {feature.description}
                  </Typography>
                </Paper>
              ))}
            </Box>
          </Stack>

          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.4, sm: 3 },
              border: "1px solid rgba(17, 37, 36, 0.12)",
              background: "linear-gradient(160deg, #ffffff 0%, #f3fbf8 100%)",
              boxShadow: "0 20px 48px rgba(17, 37, 36, 0.1)",
              alignSelf: "start",
            }}
          >
            <Stack spacing={2.2}>
              <PlatformLogo />

              <Typography variant="h5" sx={{ fontWeight: 800, lineHeight: 1.1 }}>
                One feed, many communities.
              </Typography>

              <Typography color="text.secondary">
                Start with your interests, follow creators, and join themed circles to discover
                people and ideas you care about.
              </Typography>

              <Stack spacing={1}>
                {highlights.map((item) => (
                  <Box
                    key={item}
                    sx={{
                      px: 1.4,
                      py: 1,
                      borderRadius: 2,
                      backgroundColor: "rgba(15, 107, 95, 0.08)",
                      border: "1px solid rgba(15, 107, 95, 0.18)",
                    }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Stack>

              <Typography variant="caption" color="text.secondary">
                Available on web and mobile. Private messaging and media channels included.
              </Typography>
            </Stack>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}
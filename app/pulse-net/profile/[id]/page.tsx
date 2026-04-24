"use client";

import { useAuthStore } from "@/store/auth-store";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid,
  IconButton,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import AddCircleRoundedIcon from "@mui/icons-material/AddCircleRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import CameraAltRoundedIcon from "@mui/icons-material/CameraAltRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import CreatePostCard from "@/components/pulse-net/CreatePostCard";
import { use } from "react";

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  // Using store data if profile is "me", otherwise mock data
  const firstname = useAuthStore((state) => state.firstname);
  const lastname = useAuthStore((state) => state.lastname);
  const avatar = useAuthStore((state) => state.avatar);
  const coverImage = useAuthStore((state) => state.coverImage);

  const isCurrentUser = resolvedParams.id === "me";

  const fullName = isCurrentUser
    ? [firstname, lastname].filter(Boolean).join(" ") || "PulseNet User"
    : "Jane Doe";

  const avatarUrl = isCurrentUser
    ? avatar || "https://i.pravatar.cc/150?img=11"
    : "https://i.pravatar.cc/150?img=5";

  const coverUrl = isCurrentUser && coverImage
    ? coverImage
    : "https://images.unsplash.com/photo-1506744626753-eda8151a7470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80";

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f0f2f5", pb: 5 }}>
      {/* Header Area (White Background) */}
      <Box sx={{ backgroundColor: "background.paper", boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>
        <Container maxWidth="lg" disableGutters>
          {/* Cover Photo */}
          <Box
            sx={{
              height: { xs: 200, sm: 300, md: 400 },
              width: "100%",
              position: "relative",
              borderBottomLeftRadius: { sm: 8 },
              borderBottomRightRadius: { sm: 8 },
              overflow: "hidden",
              backgroundColor: "#e4e6eb",
            }}
          >
            <Box
              component="img"
              src={coverUrl}
              alt="Cover"
              sx={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            {isCurrentUser && (
              <Button
                variant="contained"
                startIcon={<CameraAltRoundedIcon />}
                sx={{
                  position: "absolute",
                  bottom: 16,
                  right: 16,
                  backgroundColor: "rgba(255,255,255,0.9)",
                  color: "text.primary",
                  textTransform: "none",
                  fontWeight: 600,
                  "&:hover": { backgroundColor: "rgba(255,255,255,1)" },
                }}
              >
                Edit cover photo
              </Button>
            )}
          </Box>

          {/* Profile Info */}
          <Box sx={{ px: { xs: 2, md: 4 }, pb: 2 }}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={2}
              sx={{ alignItems: { xs: "center", md: "flex-end" }, position: "relative", top: { xs: -50, md: -30 }, mb: { xs: -4, md: -2 } }}
            >
              {/* Avatar */}
              <Box sx={{ position: "relative" }}>
                <Avatar
                  src={avatarUrl}
                  sx={{
                    width: 168,
                    height: 168,
                    border: "4px solid white",
                    backgroundColor: "white",
                  }}
                />
                {isCurrentUser && (
                  <IconButton
                    sx={{
                      position: "absolute",
                      bottom: 8,
                      right: 8,
                      backgroundColor: "#e4e6eb",
                      "&:hover": { backgroundColor: "#d8dadf" },
                    }}
                  >
                    <CameraAltRoundedIcon sx={{ color: "text.primary" }} />
                  </IconButton>
                )}
              </Box>

              {/* Name & Actions */}
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  justifyContent: "space-between",
                  alignItems: { xs: "center", md: "flex-end" },
                  width: "100%",
                  pb: 2,
                }}
              >
                <Box sx={{ textAlign: { xs: "center", md: "left" }, mb: { xs: 2, md: 0 } }}>
                  <Typography variant="h3" sx={{ fontWeight: 700, fontSize: "2rem" }}>
                    {fullName}
                  </Typography>
                  <Typography variant="subtitle1" color="text.secondary" sx={{ fontWeight: 600 }}>
                    1.2K friends
                  </Typography>
                  {/* Mutual friends avatars mockup */}
                  <Stack direction="row" sx={{ mt: 1, justifyContent: { xs: "center", md: "flex-start" } }}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Avatar
                        key={i}
                        src={`https://i.pravatar.cc/150?img=${i + 20}`}
                        sx={{ width: 32, height: 32, border: "2px solid white", ml: i !== 1 ? -1 : 0 }}
                      />
                    ))}
                  </Stack>
                </Box>

                <Stack direction="row" spacing={1}>
                  {isCurrentUser ? (
                    <>
                      <Button
                        variant="contained"
                        startIcon={<AddCircleRoundedIcon />}
                        sx={{ fontWeight: 600, textTransform: "none", backgroundColor: "#0866ff" }}
                      >
                        Add to story
                      </Button>
                      <Button
                        variant="contained"
                        startIcon={<EditRoundedIcon />}
                        sx={{
                          fontWeight: 600,
                          textTransform: "none",
                          backgroundColor: "#e4e6eb",
                          color: "text.primary",
                          "&:hover": { backgroundColor: "#d8dadf" },
                        }}
                      >
                        Edit profile
                      </Button>
                      <Button
                        variant="contained"
                        sx={{
                          minWidth: 0,
                          px: 1.5,
                          backgroundColor: "#e4e6eb",
                          color: "text.primary",
                          "&:hover": { backgroundColor: "#d8dadf" },
                        }}
                      >
                        <KeyboardArrowDownRoundedIcon />
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        variant="contained"
                        sx={{ fontWeight: 600, textTransform: "none", backgroundColor: "#0866ff" }}
                      >
                        Add Friend
                      </Button>
                      <Button
                        variant="contained"
                        sx={{
                          fontWeight: 600,
                          textTransform: "none",
                          backgroundColor: "#e4e6eb",
                          color: "text.primary",
                          "&:hover": { backgroundColor: "#d8dadf" },
                        }}
                      >
                        Message
                      </Button>
                    </>
                  )}
                </Stack>
              </Box>
            </Stack>

            <Divider sx={{ mt: 2 }} />

            {/* Tabs */}
            <Tabs
              value={0}
              sx={{
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  color: "text.secondary",
                  minHeight: 50,
                  "&.Mui-selected": { color: "#0866ff" },
                },
                "& .MuiTabs-indicator": { backgroundColor: "#0866ff", height: 3 },
              }}
            >
              <Tab label="Posts" />
              <Tab label="About" />
              <Tab label="Friends" />
              <Tab label="Photos" />
              <Tab label="Videos" />
              <Tab label="Check-ins" />
              <Tab label="More" icon={<KeyboardArrowDownRoundedIcon />} iconPosition="end" />
            </Tabs>
          </Box>
        </Container>
      </Box>

      {/* Content Area */}
      <Container maxWidth="lg" disableGutters sx={{ mt: 2, px: { xs: 0, md: 2 } }}>
        <Grid container spacing={2}>
          {/* Left Column (Intro) */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={2} sx={{ position: "sticky", top: 80 }}>
              {/* Intro Card */}
              <Card elevation={1} sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Intro
                  </Typography>
                  <Typography variant="body1" sx={{ textAlign: "center", mb: 2 }}>
                    {isCurrentUser ? "Add a short bio to tell people more about yourself." : "Living life to the fullest!"}
                  </Typography>
                  {isCurrentUser && (
                    <Button
                      fullWidth
                      variant="contained"
                      sx={{
                        backgroundColor: "#e4e6eb",
                        color: "text.primary",
                        textTransform: "none",
                        fontWeight: 600,
                        mb: 2,
                        "&:hover": { backgroundColor: "#d8dadf" },
                      }}
                    >
                      Add bio
                    </Button>
                  )}

                  <Stack spacing={2}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <SchoolRoundedIcon color="action" />
                      <Typography variant="body2">
                        Studied at <strong>Harvard University</strong>
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <HomeRoundedIcon color="action" />
                      <Typography variant="body2">
                        Lives in <strong>New York, New York</strong>
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <LocationOnRoundedIcon color="action" />
                      <Typography variant="body2">
                        From <strong>San Francisco, California</strong>
                      </Typography>
                    </Box>
                  </Stack>

                  {isCurrentUser && (
                    <Button
                      fullWidth
                      variant="contained"
                      sx={{
                        backgroundColor: "#e4e6eb",
                        color: "text.primary",
                        textTransform: "none",
                        fontWeight: 600,
                        mt: 2,
                        "&:hover": { backgroundColor: "#d8dadf" },
                      }}
                    >
                      Edit details
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* Photos Card */}
              <Card elevation={1} sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Photos
                    </Typography>
                    <Button sx={{ textTransform: "none", p: 0 }}>See all photos</Button>
                  </Box>
                  <Grid container spacing={1}>
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                      <Grid size={{ xs: 4 }} key={item}>
                        <Box
                          component="img"
                          src={`https://images.unsplash.com/photo-${1500000000000 + item}?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80`}
                          sx={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", borderRadius: 1 }}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>

              {/* Friends Card */}
              <Card elevation={1} sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Friends
                    </Typography>
                    <Button sx={{ textTransform: "none", p: 0 }}>See all friends</Button>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    1,234 friends
                  </Typography>
                  <Grid container spacing={1}>
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                      <Grid size={{ xs: 4 }} key={item}>
                        <Box
                          component="img"
                          src={`https://i.pravatar.cc/150?img=${item + 30}`}
                          sx={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", borderRadius: 1 }}
                        />
                        <Typography variant="caption" sx={{ display: "block", fontWeight: 600, mt: 0.5, lineHeight: 1.2 }}>
                          Friend {item}
                        </Typography>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Stack>
          </Grid>

          {/* Right Column (Posts) */}
          <Grid size={{ xs: 12, md: 7 }}>
            {isCurrentUser && <CreatePostCard />}
            
            <Card elevation={1} sx={{ borderRadius: 2, mb: 2 }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Posts
                </Typography>
              </CardContent>
              <Divider />
              {/* Mock Post */}
              <Box sx={{ p: 2 }}>
                <Stack direction="row" spacing={1.5} sx={{ mb: 2 }}>
                  <Avatar src={avatarUrl} />
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {fullName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Just now · 🌍
                    </Typography>
                  </Box>
                </Stack>
                <Typography variant="body1">
                  Just setting up my PulseNet profile! 🎉
                </Typography>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

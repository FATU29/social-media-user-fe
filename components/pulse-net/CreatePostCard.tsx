"use client";

import { Avatar, Box, Card, CardContent, Divider, Stack, Typography, styled } from "@mui/material";
import VideocamRoundedIcon from "@mui/icons-material/VideocamRounded";
import PhotoLibraryRoundedIcon from "@mui/icons-material/PhotoLibraryRounded";
import InsertEmoticonRoundedIcon from "@mui/icons-material/InsertEmoticonRounded";
import { useState } from "react";
import CreatePostModal from "./CreatePostModal";

import Link from "next/link";
import { APP_ROUTES } from "@/const/routes";
import { useAuthStore } from "@/store/auth-store";

const ActionButton = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  cursor: "pointer",
  color: theme.palette.text.secondary,
  "&:hover": {
    backgroundColor: theme.palette.mode === "light" ? "#f0f2f5" : "rgba(255,255,255,0.1)",
  },
}));

export default function CreatePostCard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const firstname = useAuthStore((state) => state.firstname);
  const avatar = useAuthStore((state) => state.avatar);

  const avatarUrl = avatar || "";
  const displayFirstname = firstname || "User";

  return (
    <>
      <Card elevation={1} sx={{ borderRadius: 2, mb: 2, boxShadow: "0 1px 2px rgba(0, 0, 0, 0.2)" }}>
        <CardContent sx={{ p: "12px 16px !important" }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 1.5 }}>
          <Link href={APP_ROUTES.PULSE_NET.PROFILE("me")} passHref style={{ display: "flex", textDecoration: "none" }}>
            <Avatar src={avatarUrl} alt={displayFirstname} sx={{ cursor: "pointer", "&:hover": { opacity: 0.9 } }}>
              {displayFirstname.charAt(0).toUpperCase()}
            </Avatar>
          </Link>
          <Box
            sx={{
              flex: 1,
              backgroundColor: "#f0f2f5",
              borderRadius: 50,
              px: 2,
              py: 1.2,
              cursor: "pointer",
              "&:hover": { backgroundColor: "#e4e6eb" },
            }}
            onClick={() => setIsModalOpen(true)}
          >
            <Typography variant="body1" color="text.secondary">
              What&apos;s on your mind, {displayFirstname}?
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 1 }} />

        <Stack direction="row" spacing={1} sx={{ justifyContent: "space-between" }}>
          <ActionButton onClick={() => setIsModalOpen(true)}>
            <VideocamRoundedIcon sx={{ color: "#f3425f" }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              Live video
            </Typography>
          </ActionButton>
          <ActionButton onClick={() => setIsModalOpen(true)}>
            <PhotoLibraryRoundedIcon sx={{ color: "#45bd62" }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              Photo/video
            </Typography>
          </ActionButton>
          <ActionButton sx={{ display: { xs: "none", sm: "flex" } }} onClick={() => setIsModalOpen(true)}>
            <InsertEmoticonRoundedIcon sx={{ color: "#f7b928" }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              Feeling/activity
            </Typography>
          </ActionButton>
        </Stack>
        </CardContent>
      </Card>

      <CreatePostModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}

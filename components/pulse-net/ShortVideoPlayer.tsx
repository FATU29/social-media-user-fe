"use client";

import { Avatar, Box, IconButton, Typography, styled } from "@mui/material";
import ThumbUpRoundedIcon from "@mui/icons-material/ThumbUpRounded";
import ChatBubbleRoundedIcon from "@mui/icons-material/ChatBubbleRounded";
import ReplyRoundedIcon from "@mui/icons-material/ReplyRounded";
import MoreHorizRoundedIcon from "@mui/icons-material/MoreHorizRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import { useState } from "react";

const ActionButton = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 4,
  marginBottom: theme.spacing(2),
  cursor: "pointer",
}));

interface ShortVideoPlayerProps {
  video: {
    id: number;
    author: string;
    avatar: string;
    description: string;
    music: string;
    likes: string;
    comments: string;
    shares: string;
    videoUrl: string;
    poster: string;
  };
}

export default function ShortVideoPlayer({ video }: ShortVideoPlayerProps) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        position: "relative",
        bgcolor: "black",
        borderRadius: { xs: 0, md: 2 },
        overflow: "hidden",
        scrollSnapAlign: "start",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(${video.poster})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Video Overlay Gradient for Text */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 40%)",
          pointerEvents: "none",
        }}
      />

      {/* Right Action Bar */}
      <Box
        sx={{
          position: "absolute",
          right: 16,
          bottom: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          zIndex: 2,
        }}
      >
        <ActionButton>
          <Avatar src={video.avatar} sx={{ width: 48, height: 48, border: "2px solid white" }} />
        </ActionButton>

        <ActionButton onClick={() => setIsLiked(!isLiked)}>
          <IconButton sx={{ bgcolor: "rgba(255,255,255,0.1)", color: isLiked ? "primary.main" : "white", "&:hover": { bgcolor: "rgba(255,255,255,0.2)" } }}>
            <ThumbUpRoundedIcon fontSize="large" />
          </IconButton>
          <Typography variant="caption" sx={{ color: "white", fontWeight: 600 }}>
            {video.likes}
          </Typography>
        </ActionButton>

        <ActionButton>
          <IconButton sx={{ bgcolor: "rgba(255,255,255,0.1)", color: "white", "&:hover": { bgcolor: "rgba(255,255,255,0.2)" } }}>
            <ChatBubbleRoundedIcon fontSize="large" />
          </IconButton>
          <Typography variant="caption" sx={{ color: "white", fontWeight: 600 }}>
            {video.comments}
          </Typography>
        </ActionButton>

        <ActionButton>
          <IconButton sx={{ bgcolor: "rgba(255,255,255,0.1)", color: "white", "&:hover": { bgcolor: "rgba(255,255,255,0.2)" } }}>
            <ReplyRoundedIcon fontSize="large" sx={{ transform: "scaleX(-1)" }} />
          </IconButton>
          <Typography variant="caption" sx={{ color: "white", fontWeight: 600 }}>
            {video.shares}
          </Typography>
        </ActionButton>

        <ActionButton>
          <IconButton sx={{ color: "white" }}>
            <MoreHorizRoundedIcon />
          </IconButton>
        </ActionButton>
      </Box>

      {/* Bottom Info Bar */}
      <Box
        sx={{
          position: "absolute",
          left: 16,
          bottom: 24,
          right: 80, // leave space for action bar
          zIndex: 2,
          color: "white",
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, display: "flex", alignItems: "center", gap: 1 }}>
          {video.author}
          <Box component="span" sx={{ fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,0.8)" }}>
            · Follow
          </Box>
        </Typography>
        <Typography variant="body2" sx={{ mb: 1, textShadow: "0 1px 2px rgba(0,0,0,0.5)" }}>
          {video.description}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <MusicNoteRoundedIcon fontSize="small" sx={{ animation: "spin 3s linear infinite" }} />
          <Typography variant="caption" sx={{ fontWeight: 500 }}>
            {video.music}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

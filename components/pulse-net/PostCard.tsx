"use client";

import {
  Avatar,
  Box,
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  Divider,
  IconButton,
  Stack,
  Typography,
  styled,
} from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import PublicIcon from "@mui/icons-material/Public";
import ThumbUpOutlinedIcon from "@mui/icons-material/ThumbUpOutlined";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import ReplyRoundedIcon from "@mui/icons-material/ReplyRounded";
import ThumbUpRoundedIcon from "@mui/icons-material/ThumbUpRounded";

interface PostCardProps {
  post: {
    author: string;
    avatar: string;
    time: string;
    content: string;
    image?: string;
    likes: number;
    comments: number;
    shares: number;
  };
}

const ActionButton = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(0.8),
  borderRadius: theme.shape.borderRadius,
  cursor: "pointer",
  color: theme.palette.text.secondary,
  "&:hover": {
    backgroundColor: theme.palette.mode === "light" ? "#f0f2f5" : "rgba(255,255,255,0.1)",
  },
}));

export default function PostCard({ post }: PostCardProps) {
  return (
    <Card elevation={1} sx={{ borderRadius: 2, mb: 2, boxShadow: "0 1px 2px rgba(0, 0, 0, 0.2)" }}>
      <CardHeader
        avatar={<Avatar src={post.avatar} aria-label="recipe" />}
        action={
          <IconButton aria-label="settings">
            <MoreHorizIcon />
          </IconButton>
        }
        title={
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            {post.author}
          </Typography>
        }
        subheader={
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "text.secondary" }}>
            <Typography variant="caption">{post.time}</Typography>
            <Typography variant="caption">·</Typography>
            <PublicIcon sx={{ fontSize: 14 }} />
          </Box>
        }
        sx={{ pb: 1 }}
      />
      <CardContent sx={{ pt: 0, pb: post.image ? 1 : 2 }}>
        <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
          {post.content}
        </Typography>
      </CardContent>
      
      {post.image && (
        <CardMedia
          component="img"
          image={post.image}
          alt="Post image"
          sx={{ maxHeight: 600, objectFit: "cover" }}
        />
      )}

      <Box sx={{ px: 2, py: 1.5 }}>
        {/* Counters */}
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", color: "text.secondary", mb: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <Box sx={{ bgcolor: "primary.main", borderRadius: "50%", width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ThumbUpRoundedIcon sx={{ color: "white", fontSize: 12 }} />
            </Box>
            <Typography variant="body2">{post.likes}</Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 1.5 }}>
            {post.comments > 0 && <Typography variant="body2">{post.comments} comments</Typography>}
            {post.shares > 0 && <Typography variant="body2">{post.shares} shares</Typography>}
          </Box>
        </Stack>

        <Divider sx={{ mb: 0.5 }} />

        {/* Actions */}
        <Stack direction="row" spacing={1} sx={{ justifyContent: "space-between" }}>
          <ActionButton>
            <ThumbUpOutlinedIcon fontSize="small" />
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Like</Typography>
          </ActionButton>
          <ActionButton>
            <ChatBubbleOutlineRoundedIcon fontSize="small" />
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Comment</Typography>
          </ActionButton>
          <ActionButton>
            <ReplyRoundedIcon fontSize="small" sx={{ transform: "scaleX(-1)" }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Share</Typography>
          </ActionButton>
        </Stack>
      </Box>
    </Card>
  );
}

"use client";

import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  InputBase,
  Stack,
  Typography,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import PublicRoundedIcon from "@mui/icons-material/PublicRounded";
import ArrowDropDownRoundedIcon from "@mui/icons-material/ArrowDropDownRounded";
import PhotoLibraryRoundedIcon from "@mui/icons-material/PhotoLibraryRounded";
import PersonAddAlt1RoundedIcon from "@mui/icons-material/PersonAddAlt1Rounded";
import InsertEmoticonRoundedIcon from "@mui/icons-material/InsertEmoticonRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import GifBoxRoundedIcon from "@mui/icons-material/GifBoxRounded";
import { useState } from "react";
import { useAuthStore } from "@/store/auth-store";

interface CreatePostModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CreatePostModal({ open, onClose }: CreatePostModalProps) {
  const [postText, setPostText] = useState("");
  const firstname = useAuthStore((state) => state.firstname);
  const lastname = useAuthStore((state) => state.lastname);
  const avatar = useAuthStore((state) => state.avatar);

  const fullName = [firstname, lastname].filter(Boolean).join(" ") || "PulseNet User";
  const avatarUrl = avatar || "";
  const displayFirstname = firstname || "User";

  const handlePost = () => {
    // Add post creation logic here
    console.log("Posting:", postText);
    setPostText("");
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: 2,
          boxShadow: "0 12px 28px rgba(0, 0, 0, 0.2)",
        },
      }}
    >
      <DialogTitle sx={{ textAlign: "center", fontWeight: 700, py: 2 }}>
        Create post
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 16,
            top: 12,
            backgroundColor: "#e4e6eb",
            color: "text.primary",
            "&:hover": { backgroundColor: "#d8dadf" },
          }}
        >
          <CloseRoundedIcon />
        </IconButton>
      </DialogTitle>
      
      <Divider />
      
      <DialogContent sx={{ p: 2 }}>
        <Stack direction="row" spacing={1.5} sx={{ mb: 2, alignItems: "center" }}>
          <Avatar src={avatarUrl} alt={fullName}>
            {fullName.charAt(0).toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              {fullName}
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                backgroundColor: "#e4e6eb",
                borderRadius: 1,
                px: 1,
                py: 0.2,
                mt: 0.5,
                width: "fit-content",
                cursor: "pointer",
              }}
            >
              <PublicRoundedIcon sx={{ fontSize: 14, mr: 0.5 }} />
              <Typography variant="caption" sx={{ fontWeight: 600 }}>
                Public
              </Typography>
              <ArrowDropDownRoundedIcon sx={{ fontSize: 16 }} />
            </Box>
          </Box>
        </Stack>

        <InputBase
          placeholder={`What's on your mind, ${displayFirstname}?`}
          multiline
          minRows={4}
          maxRows={8}
          fullWidth
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
          sx={{
            fontSize: postText.length < 80 ? "1.5rem" : "1rem",
            mb: 2,
          }}
        />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
            p: 1.5,
            mb: 2,
            boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            Add to your post
          </Typography>
          <Stack direction="row" spacing={0.5}>
            <IconButton sx={{ color: "#45bd62" }} size="small">
              <PhotoLibraryRoundedIcon />
            </IconButton>
            <IconButton sx={{ color: "#1877f2" }} size="small">
              <PersonAddAlt1RoundedIcon />
            </IconButton>
            <IconButton sx={{ color: "#f7b928" }} size="small">
              <InsertEmoticonRoundedIcon />
            </IconButton>
            <IconButton sx={{ color: "#f5533d" }} size="small">
              <LocationOnRoundedIcon />
            </IconButton>
            <IconButton sx={{ color: "#2abba7" }} size="small">
              <GifBoxRoundedIcon />
            </IconButton>
          </Stack>
        </Box>

        <Button
          variant="contained"
          fullWidth
          onClick={handlePost}
          disabled={postText.trim() === ""}
          sx={{
            py: 1,
            fontWeight: 600,
            borderRadius: 1.5,
            backgroundColor: "#0866ff",
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#0054d1",
              boxShadow: "none",
            },
            "&:disabled": {
              backgroundColor: "#e4e6eb",
              color: "#bcc0c4",
            },
          }}
        >
          Post
        </Button>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { Avatar, Box, Card, Typography, styled } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

const mockReels = [
  {
    id: 1,
    author: "Alice Johnson",
    avatar: "https://i.pravatar.cc/150?img=1",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=500&fit=crop",
  },
  {
    id: 2,
    author: "Charlie Brown",
    avatar: "https://i.pravatar.cc/150?img=3",
    image: "https://images.unsplash.com/photo-1506744626753-dba8cece06ce?w=300&h=500&fit=crop",
  },
  {
    id: 3,
    author: "Fiona Gallagher",
    avatar: "https://i.pravatar.cc/150?img=6",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=300&h=500&fit=crop",
  },
  {
    id: 4,
    author: "Ethan Hunt",
    avatar: "https://i.pravatar.cc/150?img=5",
    image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=300&h=500&fit=crop",
  },
  {
    id: 5,
    author: "Diana Ross",
    avatar: "https://i.pravatar.cc/150?img=4",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=300&h=500&fit=crop",
  },
];

const ScrollContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
  overflowX: "auto",
  paddingBottom: theme.spacing(1),
  scrollSnapType: "x mandatory",
  "&::-webkit-scrollbar": {
    height: 8,
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "transparent",
    borderRadius: 4,
  },
  "&:hover::-webkit-scrollbar-thumb": {
    backgroundColor: "rgba(0,0,0,0.2)",
  },
}));

const ReelCard = styled(Card)(() => ({
  minWidth: 110,
  maxWidth: 110,
  height: 200,
  borderRadius: 12,
  position: "relative",
  cursor: "pointer",
  flexShrink: 0,
  scrollSnapAlign: "start",
  boxShadow: "0 1px 2px rgba(0, 0, 0, 0.2)",
  "&:hover": {
    "& .MuiBox-root.overlay": {
      backgroundColor: "rgba(0,0,0,0.1)",
    },
    transform: "scale(1.02)",
    transition: "transform 0.2s ease-in-out",
  },
}));

export default function ReelsRow() {
  return (
    <Box sx={{ mb: 2, position: "relative" }}>
      <ScrollContainer>
        {/* Create Story Card */}
        <ReelCard>
          <Box
            sx={{
              height: "65%",
              width: "100%",
              backgroundImage: "url(https://i.pravatar.cc/150?img=11)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <Box
            sx={{
              height: "35%",
              bgcolor: "background.paper",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              pb: 1,
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: -16,
                bgcolor: "primary.main",
                borderRadius: "50%",
                width: 32,
                height: 32,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "4px solid",
                borderColor: "background.paper",
              }}
            >
              <AddRoundedIcon sx={{ color: "white", fontSize: 20 }} />
            </Box>
            <Typography variant="caption" sx={{ fontWeight: 600, mt: 1 }}>
              Create story
            </Typography>
          </Box>
          <Box className="overlay" sx={{ position: "absolute", inset: 0, transition: "background-color 0.2s" }} />
        </ReelCard>

        {/* Other Users' Reels */}
        {mockReels.map((reel) => (
          <ReelCard key={reel.id}>
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url(${reel.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <Box
              className="overlay"
              sx={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 40%, transparent 60%, rgba(0,0,0,0.6) 100%)",
                transition: "background-color 0.2s",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                p: 1.5,
              }}
            >
              <Avatar
                src={reel.avatar}
                sx={{
                  width: 36,
                  height: 36,
                  border: "3px solid",
                  borderColor: "primary.main",
                }}
              />
              <Typography variant="body2" sx={{ color: "white", fontWeight: 600, lineHeight: 1.2 }}>
                {reel.author}
              </Typography>
            </Box>
          </ReelCard>
        ))}
      </ScrollContainer>
    </Box>
  );
}

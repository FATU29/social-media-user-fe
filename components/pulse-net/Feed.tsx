"use client";

import { Box } from "@mui/material";
import CreatePostCard from "./CreatePostCard";
import ReelsRow from "./ReelsRow";
import PostCard from "./PostCard";

const mockPosts = [
  {
    id: 1,
    author: "Fat Handsome",
    avatar: "https://i.pravatar.cc/150?img=11",
    time: "2h",
    content: "Just started building the new PulseNet layout! It's looking great so far. 🚀",
    likes: 42,
    comments: 5,
    shares: 2,
  },
  {
    id: 2,
    author: "Alice Johnson",
    avatar: "https://i.pravatar.cc/150?img=1",
    time: "5h",
    content: "Beautiful day for a hike! 🏔️",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=400&fit=crop",
    likes: 128,
    comments: 14,
    shares: 1,
  },
  {
    id: 3,
    author: "PulseNet Team",
    avatar: "https://i.pravatar.cc/150?img=12",
    time: "1d",
    content: "Welcome to the new and improved PulseNet! We've redesigned our platform to make connecting with friends easier than ever.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=300&fit=crop",
    likes: 856,
    comments: 42,
    shares: 156,
  },
];

export default function Feed() {
  return (
    <Box sx={{ width: "100%", maxWidth: 680, mx: "auto", pt: { xs: 2, md: 3 }, pb: 10 }}>
      <Box sx={{ px: { xs: 2, sm: 0 } }}>
        <CreatePostCard />
      </Box>
      
      <ReelsRow />
      
      <Box sx={{ px: { xs: 2, sm: 0 } }}>
        {mockPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </Box>
    </Box>
  );
}

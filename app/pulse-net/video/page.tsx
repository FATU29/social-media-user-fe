import { Box } from "@mui/material";
import ShortVideoPlayer from "@/components/pulse-net/ShortVideoPlayer";

const mockVideos = [
  {
    id: 1,
    author: "Fat Handsome",
    avatar: "https://i.pravatar.cc/150?img=11",
    description: "Enjoying the beautiful sunset! 🌅 #nature #peace",
    music: "Original Audio - Fat Handsome",
    likes: "124K",
    comments: "4.2K",
    shares: "12K",
    videoUrl: "", // Assuming we just use poster for now
    poster: "https://images.unsplash.com/photo-1506744626753-dba8cece06ce?w=800&h=1600&fit=crop",
  },
  {
    id: 2,
    author: "Alice In Wonderland",
    avatar: "https://i.pravatar.cc/150?img=1",
    description: "Coding session all night! 💻☕️ #coding #developer",
    music: "Lofi Hip Hop - Chill Beats",
    likes: "89K",
    comments: "1.1K",
    shares: "5K",
    videoUrl: "",
    poster: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=1600&fit=crop",
  },
  {
    id: 3,
    author: "Travel Vibes",
    avatar: "https://i.pravatar.cc/150?img=6",
    description: "Mountain views are the best views 🏔️✨",
    music: "Mountain Wind - Ambient Sounds",
    likes: "250K",
    comments: "8.9K",
    shares: "45K",
    videoUrl: "",
    poster: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=800&h=1600&fit=crop",
  },
];

export default function PulseNetVideoPage() {
  return (
    <Box
      sx={{
        width: "100%",
        height: { xs: "calc(100dvh - 56px)", md: "calc(100vh - 56px)" }, // Account for navbar height using dvh for mobile
        bgcolor: "#121212",
        display: "flex",
        justifyContent: "center",
      }}
    >
      {/* Centered Video Feed */}
      <Box
        sx={{
          width: "100%",
          maxWidth: 450,
          height: "100%",
          overflowY: "scroll",
          scrollSnapType: "y mandatory",
          px: { xs: 2, md: 0 }, // 16px padding on both sides for mobile
          "&::-webkit-scrollbar": { display: "none" }, // Hide scrollbar for immersive feel
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
      >
        {mockVideos.map((video) => (
          <Box
            key={video.id}
            sx={{
              width: "100%",
              height: "100%", // Take full height of container
              scrollSnapAlign: "start",
              scrollSnapStop: "always",
              pb: { xs: 0, md: 2 }, // Add a tiny gap between videos on desktop
              pt: { xs: 0, md: 2 },
            }}
          >
            <ShortVideoPlayer video={video} />
          </Box>
        ))}
      </Box>
    </Box>
  );
}

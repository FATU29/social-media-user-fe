import TopNavbar from "@/components/pulse-net/TopNavbar";
import { Box } from "@mui/material";

export const metadata = {
  title: "PulseNet",
  description: "PulseNet social media platform",
};

export default function PulseNetLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ bgcolor: "#f0f2f5", minHeight: "100vh" }}>
      <TopNavbar />
      {/* 
        Add paddingTop to account for the fixed navbar (56px minimum height).
        We add a bit more space to ensure the content isn't right against the top. 
      */}
      <Box sx={{ pt: "56px" }}>
        {children}
      </Box>
    </Box>
  );
}

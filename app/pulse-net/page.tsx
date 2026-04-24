import { Box, Container } from "@mui/material";
import LeftSidebar from "@/components/pulse-net/LeftSidebar";
import RightSidebar from "@/components/pulse-net/RightSidebar";
import Feed from "@/components/pulse-net/Feed";

export default function PulseNetHomePage() {
  return (
    <Container maxWidth={false} disableGutters sx={{ maxWidth: "1600px", margin: "0 auto" }}>
      <Box sx={{ display: "flex", flexDirection: "row", width: "100%" }}>
        {/* Left Sidebar - Hidden on small and medium screens */}
        <Box sx={{ display: { xs: "none", lg: "block" }, width: { lg: "25%" } }}>
          <Box sx={{ pl: 2, height: "100%" }}>
            <LeftSidebar />
          </Box>
        </Box>

        {/* Center Feed - Responsive width */}
        <Box sx={{ flex: 1, minWidth: 0, px: { xs: 0, sm: 2, md: 4 } }}>
          <Feed />
        </Box>

        {/* Right Sidebar - Hidden on small screens */}
        <Box sx={{ display: { xs: "none", md: "block" }, width: { md: "33.333%", lg: "25%" } }}>
          <Box sx={{ pr: 2, height: "100%" }}>
            <RightSidebar />
          </Box>
        </Box>
      </Box>
    </Container>
  );
}

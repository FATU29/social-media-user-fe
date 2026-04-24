"use client";

import {
  Avatar,
  Badge,
  Box,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Typography,
  styled,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

const OnlineBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    backgroundColor: "#31a24c",
    color: "#31a24c",
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    "&::after": {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      borderRadius: "50%",
      animation: "ripple 1.2s infinite ease-in-out",
      border: "1px solid currentColor",
      content: '""',
    },
  },
  "@keyframes ripple": {
    "0%": {
      transform: "scale(.8)",
      opacity: 1,
    },
    "100%": {
      transform: "scale(2.4)",
      opacity: 0,
    },
  },
}));

const contacts = [
  { name: "Alice Johnson", avatar: "https://i.pravatar.cc/150?img=1" },
  { name: "Bob Smith", avatar: "https://i.pravatar.cc/150?img=2" },
  { name: "Charlie Brown", avatar: "https://i.pravatar.cc/150?img=3" },
  { name: "Diana Ross", avatar: "https://i.pravatar.cc/150?img=4" },
  { name: "Ethan Hunt", avatar: "https://i.pravatar.cc/150?img=5" },
  { name: "Fiona Gallagher", avatar: "https://i.pravatar.cc/150?img=6" },
  { name: "George Costanza", avatar: "https://i.pravatar.cc/150?img=7" },
  { name: "Hannah Montana", avatar: "https://i.pravatar.cc/150?img=8" },
  { name: "Ian McKellen", avatar: "https://i.pravatar.cc/150?img=9" },
  { name: "Jane Doe", avatar: "https://i.pravatar.cc/150?img=10" },
];

export default function RightSidebar() {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 360,
        pt: 2,
        position: "sticky",
        top: 64, // below navbar
        height: "calc(100vh - 64px)",
        overflowY: "auto",
        "&::-webkit-scrollbar": { width: 8 },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "transparent",
          borderRadius: 4,
        },
        "&:hover::-webkit-scrollbar-thumb": {
          backgroundColor: "rgba(0,0,0,0.2)",
        },
      }}
    >
      <Box sx={{ px: 2, py: 1 }}>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom sx={{ fontWeight: 600 }}>
          Sponsored
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2, cursor: "pointer", "&:hover": { bgcolor: "rgba(0,0,0,0.05)", borderRadius: 2 } }}>
          <Box
            component="img"
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop"
            sx={{ width: 110, height: 110, borderRadius: 2, mr: 2, objectFit: "cover" }}
            alt="Ad"
          />
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              Step Up Your Style
            </Typography>
            <Typography variant="body2" color="text.secondary">
              nike.com
            </Typography>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ my: 1, mx: 2 }} />

      <Box sx={{ px: 2, pt: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="subtitle1" color="text.secondary" sx={{ fontWeight: 600 }}>
          Contacts
        </Typography>
        <Box sx={{ display: "flex", gap: 1, color: "text.secondary" }}>
          <SearchIcon fontSize="small" sx={{ cursor: "pointer" }} />
          <MoreHorizIcon fontSize="small" sx={{ cursor: "pointer" }} />
        </Box>
      </Box>

      <List disablePadding sx={{ mt: 1 }}>
        {contacts.map((contact, index) => (
          <ListItem disablePadding key={index}>
            <ListItemButton sx={{ borderRadius: 2, mb: 0.5, px: 2 }}>
              <ListItemAvatar>
                <OnlineBadge
                  overlap="circular"
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  variant="dot"
                >
                  <Avatar alt={contact.name} src={contact.avatar} />
                </OnlineBadge>
              </ListItemAvatar>
              <ListItemText primary={<Typography sx={{ fontWeight: 500 }}>{contact.name}</Typography>} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

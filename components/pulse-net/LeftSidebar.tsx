"use client";

import {
  Avatar,
  Box,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import Link from "next/link";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import OndemandVideoRoundedIcon from "@mui/icons-material/OndemandVideoRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import EventRoundedIcon from "@mui/icons-material/EventRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";

import { APP_ROUTES } from "@/const/routes";
import { useAuthStore } from "@/store/auth-store";

const shortcuts = [
  { text: "Friends", icon: <PeopleAltRoundedIcon color="primary" /> },
  { text: "Memories", icon: <HistoryRoundedIcon sx={{ color: "#1778F2" }} /> },
  { text: "Saved", icon: <BookmarkRoundedIcon sx={{ color: "#E0245E" }} /> },
  { text: "Groups", icon: <GroupsRoundedIcon sx={{ color: "#1778F2" }} /> },
  { text: "Video", icon: <OndemandVideoRoundedIcon sx={{ color: "#42B72A" }} />, href: APP_ROUTES.PULSE_NET.VIDEO },
  { text: "Marketplace", icon: <StorefrontRoundedIcon sx={{ color: "#1778F2" }} /> },
  { text: "Events", icon: <EventRoundedIcon sx={{ color: "#F5C33B" }} /> },
];

export default function LeftSidebar({ isMobileDrawer = false }: { isMobileDrawer?: boolean }) {
  const firstname = useAuthStore((state) => state.firstname);
  const lastname = useAuthStore((state) => state.lastname);
  const avatar = useAuthStore((state) => state.avatar);

  const fullName = [firstname, lastname].filter(Boolean).join(" ") || "PulseNet User";
  const avatarUrl = avatar || "";

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 360,
        pt: isMobileDrawer ? 0 : 2,
        position: isMobileDrawer ? "static" : "sticky",
        top: isMobileDrawer ? "auto" : 64, // below navbar
        height: isMobileDrawer ? "auto" : "calc(100vh - 64px)",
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
      <List disablePadding>
        {/* User Profile Shortcut */}
        <ListItem disablePadding>
          <Link href={APP_ROUTES.PULSE_NET.PROFILE("me")} passHref style={{ textDecoration: "none", color: "inherit", width: "100%" }}>
            <ListItemButton sx={{ borderRadius: 2, mb: 0.5 }}>
              <ListItemAvatar>
                <Avatar alt={fullName} src={avatarUrl}>
                  {fullName.charAt(0).toUpperCase()}
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary={<Typography sx={{ fontWeight: 600 }}>{fullName}</Typography>} />
            </ListItemButton>
          </Link>
        </ListItem>

        {/* Shortcuts */}
        {shortcuts.map((item, index) => {
          const buttonContent = (
            <ListItemButton sx={{ borderRadius: 2, mb: 0.5 }}>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "transparent", width: 36, height: 36 }}>
                  {item.icon}
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary={<Typography sx={{ fontWeight: 500 }}>{item.text}</Typography>} />
            </ListItemButton>
          );

          return (
            <ListItem disablePadding key={index}>
              {item.href ? (
                <Link href={item.href} passHref style={{ textDecoration: "none", color: "inherit", width: "100%" }}>
                  {buttonContent}
                </Link>
              ) : (
                buttonContent
              )}
            </ListItem>
          );
        })}

        <ListItem disablePadding>
          <ListItemButton sx={{ borderRadius: 2, mb: 0.5 }}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: "#E4E6EB", color: "text.primary", width: 36, height: 36 }}>
                <KeyboardArrowDownRoundedIcon />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary={<Typography sx={{ fontWeight: 500 }}>See more</Typography>} />
          </ListItemButton>
        </ListItem>
      </List>

      <Divider sx={{ my: 1 }} />

      <Box sx={{ px: 2, py: 1 }}>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom sx={{ fontWeight: 600 }}>
          Your shortcuts
        </Typography>
        {/* Mock shortcuts could go here */}
      </Box>

      <Box sx={{ p: 2, color: "text.secondary", fontSize: 13 }}>
        <Typography variant="caption" color="text.secondary">
          Privacy · Terms · Advertising · Ad Choices · Cookies · Meta © 2026
        </Typography>
      </Box>
    </Box>
  );
}

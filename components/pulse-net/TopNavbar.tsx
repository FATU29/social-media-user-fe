"use client";

import {
  AppBar,
  Avatar,
  Badge,
  Box,
  IconButton,
  InputBase,
  Tab,
  Tabs,
  Toolbar,
  styled,
  alpha,
  useTheme,
  useMediaQuery,
  Drawer,
  Menu,
  MenuItem,
  ListItemIcon,
  Divider,
  Typography,
} from "@mui/material";
import PlatformLogo from "@/components/brand/PlatformLogo";
import SearchIcon from "@mui/icons-material/Search";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import OndemandVideoRoundedIcon from "@mui/icons-material/OndemandVideoRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import SportsEsportsRoundedIcon from "@mui/icons-material/SportsEsportsRounded";
import AppsRoundedIcon from "@mui/icons-material/AppsRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import MapsUgcRoundedIcon from "@mui/icons-material/MapsUgcRounded";
import NotificationsRoundedIcon from "@mui/icons-material/NotificationsRounded";
import LogoutIcon from "@mui/icons-material/Logout";
import SettingsIcon from "@mui/icons-material/Settings";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import LeftSidebar from "./LeftSidebar";
import { useLogoutMutation } from "@/hooks/use-auth-mutations";
import { useAuthStore } from "@/store/auth-store";
import { APP_ROUTES } from "@/const/routes";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: 50,
  backgroundColor: theme.palette.mode === "light" ? "#f0f2f5" : alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: theme.palette.mode === "light" ? "#e4e6eb" : alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: theme.spacing(1),
  width: "100%",
  display: "flex",
  alignItems: "center",
  [theme.breakpoints.up("md")]: {
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: theme.palette.text.secondary,
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1.2, 1, 1.2, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    [theme.breakpoints.up("md")]: {
      width: "20ch",
    },
  },
}));

const ActionIconButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "light" ? "#e4e6eb" : alpha(theme.palette.common.white, 0.15),
  color: theme.palette.text.primary,
  "&:hover": {
    backgroundColor: theme.palette.mode === "light" ? "#d8dadf" : alpha(theme.palette.common.white, 0.25),
  },
}));

export default function TopNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));

  const email = useAuthStore((state) => state.email);
  const firstname = useAuthStore((state) => state.firstname);
  const lastname = useAuthStore((state) => state.lastname);
  const avatar = useAuthStore((state) => state.avatar);
  const accessToken = useAuthStore((state) => state.accessToken);
  const logoutMutation = useLogoutMutation();

  const fullName = [firstname, lastname].filter(Boolean).join(" ") || "PulseNet User";
  const avatarUrl = avatar || "";

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleMenuClose();
    try {
      await logoutMutation.mutateAsync(accessToken);
    } catch (error) {
      console.error("Logout API failed:", error);
    } finally {
      router.push(APP_ROUTES.LOGIN);
    }
  };

  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={1}
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        borderBottom: "1px solid",
        borderColor: "divider",
        boxShadow: "0 1px 2px rgba(0, 0, 0, 0.1)",
      }}
    >
      <Toolbar disableGutters sx={{ minHeight: "56px !important", px: 2, justifyContent: "space-between" }}>
        {/* Left Section */}
        <Box sx={{ display: "flex", alignItems: "center", flex: isMobile ? 1 : 0.25 }}>
          <Box sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
            <PlatformLogo compact={isMobile} />
          </Box>
          {!isSmall && (
            <Search>
              <SearchIconWrapper>
                <SearchIcon fontSize="small" />
              </SearchIconWrapper>
              <StyledInputBase placeholder="Search PulseNet..." inputProps={{ "aria-label": "search" }} />
            </Search>
          )}
          {isSmall && (
            <ActionIconButton size="small" sx={{ ml: 1, backgroundColor: "transparent" }}>
              <SearchIcon />
            </ActionIconButton>
          )}
        </Box>

        {/* Center Section - Navigation Tabs */}
        {!isMobile && (
          <Box sx={{ flex: 0.5, display: "flex", justifyContent: "center", height: "100%" }}>
            <Tabs
              value={pathname === APP_ROUTES.PULSE_NET.VIDEO ? 1 : 0}
              centered
              sx={{
                "& .MuiTabs-indicator": {
                  height: 3,
                  borderTopLeftRadius: 3,
                  borderTopRightRadius: 3,
                },
                "& .MuiTab-root": {
                  minWidth: 100,
                  mx: 0.5,
                  height: 56,
                  color: "text.secondary",
                  borderRadius: 2,
                  "&:hover": {
                    backgroundColor: "#f0f2f5",
                  },
                  "&.Mui-selected": {
                    color: "primary.main",
                  },
                },
              }}
            >
              <Tab component={Link} href={APP_ROUTES.PULSE_NET.HOME} icon={<HomeRoundedIcon fontSize="large" />} aria-label="home" />
              <Tab component={Link} href={APP_ROUTES.PULSE_NET.VIDEO} icon={<OndemandVideoRoundedIcon fontSize="large" />} aria-label="video" />
              <Tab icon={<StorefrontRoundedIcon fontSize="large" />} aria-label="marketplace" />
              <Tab icon={<GroupsRoundedIcon fontSize="large" />} aria-label="groups" />
              <Tab icon={<SportsEsportsRoundedIcon fontSize="large" />} aria-label="gaming" />
            </Tabs>
          </Box>
        )}

        {/* Right Section */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end", flex: isMobile ? 0 : 0.25, gap: 1 }}>
          <ActionIconButton size="medium" onClick={() => isMobile && setIsDrawerOpen(true)}>
            {isMobile ? <MenuRoundedIcon /> : <AppsRoundedIcon />}
          </ActionIconButton>
          <ActionIconButton size="medium">
            <Badge badgeContent={3} color="error">
              <MapsUgcRoundedIcon />
            </Badge>
          </ActionIconButton>
          <ActionIconButton size="medium">
            <Badge badgeContent={5} color="error">
              <NotificationsRoundedIcon />
            </Badge>
          </ActionIconButton>
          <IconButton
            size="small"
            sx={{ p: 0.5 }}
            onClick={handleMenuOpen}
            aria-controls={Boolean(anchorEl) ? "user-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={Boolean(anchorEl) ? "true" : undefined}
          >
            <Avatar sx={{ width: 40, height: 40 }} alt={fullName} src={avatarUrl}>
              {fullName.charAt(0).toUpperCase()}
            </Avatar>
          </IconButton>
        </Box>
      </Toolbar>

      {/* User Dropdown Menu */}
      <Menu
        anchorEl={anchorEl}
        id="user-menu"
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        onClick={handleMenuClose}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: "visible",
              filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
              mt: 1.5,
              width: 320,
              borderRadius: 2,
              "& .MuiAvatar-root": {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              "&:before": {
                content: '""',
                display: "block",
                position: "absolute",
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: "background.paper",
                transform: "translateY(-50%) rotate(45deg)",
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Box
            component={Link}
            href={APP_ROUTES.PULSE_NET.PROFILE("me")}
            onClick={handleMenuClose}
            sx={{ display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", color: "inherit", p: 1, borderRadius: 2, "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.04)" } }}
          >
            <Avatar sx={{ width: 60, height: 60 }} alt={fullName} src={avatarUrl}>
              {fullName.charAt(0).toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {fullName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {email || "user@example.com"}
              </Typography>
            </Box>
          </Box>
        </Box>
        <Divider sx={{ my: 1 }} />
        <MenuItem onClick={handleMenuClose}>
          <ListItemIcon>
            <SettingsIcon fontSize="small" />
          </ListItemIcon>
          Settings & privacy
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          Log Out
        </MenuItem>
      </Menu>

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="right"
        open={isMobile && isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        sx={{
          "& .MuiDrawer-paper": { width: "85%", maxWidth: 360, bgcolor: "#f0f2f5" },
        }}
      >
        <Box sx={{ px: 2, py: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <PlatformLogo compact={false} />
          <ActionIconButton size="small" onClick={() => setIsDrawerOpen(false)}>
            <MenuRoundedIcon />
          </ActionIconButton>
        </Box>
        <Box sx={{ px: 2 }}>
          <LeftSidebar isMobileDrawer={true} />
        </Box>
      </Drawer>
    </AppBar>
  );
}

import React, { useState } from "react";
import {
  Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText,
  Typography, Select, MenuItem, FormControl, Chip, useMediaQuery,
  useTheme, AppBar, Toolbar, IconButton, Divider, Switch, Tooltip,
  Avatar, Menu, ListItemAvatar, Badge,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/SpaceDashboard";
import TransactionsIcon from "@mui/icons-material/ReceiptLong";
import InsightsIcon from "@mui/icons-material/Insights";
import AdminIcon from "@mui/icons-material/ManageAccounts";
import MenuIcon from "@mui/icons-material/Menu";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SecurityIcon from "@mui/icons-material/Security";
import HelpIcon from "@mui/icons-material/HelpOutline";
import useStore from "../store";

const DRAWER_WIDTH = 240;

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: <DashboardIcon /> },
  { id: "transactions", label: "Transactions", icon: <TransactionsIcon /> },
  { id: "insights", label: "Insights", icon: <InsightsIcon /> },
];

const USER_PROFILES = {
  viewer: { name: "Alex Johnson", email: "alex@example.com", avatar: "AJ", color: "#6C63FF" },
  admin:  { name: "Sarah Admin",  email: "sarah@fintrack.io", avatar: "SA", color: "#00D9A3" },
};

// ── User Avatar + Dropdown ────────────────────────────────────────────────────
function UserMenu() {
  const role = useStore((s) => s.role);
  const darkMode = useStore((s) => s.darkMode);
  const toggleDarkMode = useStore((s) => s.toggleDarkMode);
  const setActiveTab = useStore((s) => s.setActiveTab);

  const [anchor, setAnchor] = useState(null);
  const open = Boolean(anchor);
  const user = USER_PROFILES[role];

  const handleClose = () => setAnchor(null);

  const menuItems = [
    {
      icon: <PersonIcon fontSize="small" />,
      label: "My Profile",
      sub: "View account details",
      action: () => { handleClose(); },
    },
    {
      icon: <SettingsIcon fontSize="small" />,
      label: "Preferences",
      sub: "Notifications & display",
      action: () => { handleClose(); },
    },
    {
      icon: <SecurityIcon fontSize="small" />,
      label: "Security",
      sub: "Password & 2FA",
      action: () => { handleClose(); },
    },
    {
      icon: <HelpIcon fontSize="small" />,
      label: "Help & Support",
      sub: "Docs & contact",
      action: () => { handleClose(); },
    },
  ];

  return (
    <>
      <Tooltip title="Account settings">
        <IconButton onClick={(e) => setAnchor(e.currentTarget)} size="small" sx={{ p: 0 }}>
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            badgeContent={
              <Box sx={{
                width: 10, height: 10, borderRadius: "50%",
                bgcolor: "#00D9A3",
                border: "2px solid",
                borderColor: "background.default",
              }} />
            }
          >
            <Avatar sx={{
              width: 36, height: 36,
              bgcolor: user.color,
              fontSize: 13, fontWeight: 700,
              cursor: "pointer",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
              "&:hover": {
                transform: "scale(1.08)",
                boxShadow: `0 0 0 3px ${user.color}44`,
              },
            }}>
              {user.avatar}
            </Avatar>
          </Badge>
        </IconButton>
      </Tooltip>

      <Menu
        anchorEl={anchor}
        open={open}
        onClose={handleClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        PaperProps={{
          elevation: 0,
          sx: {
            mt: 1.5,
            minWidth: 260,
            bgcolor: "background.paper",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
            overflow: "visible",
            "&:before": {
              content: '""',
              display: "block",
              position: "absolute",
              top: -6, right: 16,
              width: 12, height: 12,
              bgcolor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
              transform: "rotate(45deg)",
              borderBottom: "none",
              borderRight: "none",
            },
          },
        }}
      >
        {/* Profile header inside menu */}
        <Box sx={{ px: 2, py: 1.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Avatar sx={{ width: 42, height: 42, bgcolor: user.color, fontSize: 15, fontWeight: 700 }}>
              {user.avatar}
            </Avatar>
            <Box>
              <Typography variant="body2" fontWeight={700}>{user.name}</Typography>
              <Typography variant="caption" color="text.secondary">{user.email}</Typography>
              <Box>
                <Chip
                  label={role === "admin" ? "🛡 Admin" : "👁 Viewer"}
                  size="small"
                  sx={{
                    height: 18, fontSize: "0.6rem", fontWeight: 700, mt: 0.3,
                    bgcolor: role === "admin" ? "rgba(0,217,163,0.15)" : "rgba(108,99,255,0.15)",
                    color: role === "admin" ? "#00D9A3" : "#6C63FF",
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Box>

        <Divider />

        {/* Menu items */}
        {menuItems.map((item) => (
          <MenuItem key={item.label} onClick={item.action} sx={{
            py: 1.2, px: 2, gap: 1.5,
            transition: "background 0.15s",
            "&:hover": { bgcolor: "rgba(108,99,255,0.06)" },
          }}>
            <Box sx={{
              p: 0.8, borderRadius: 1.5,
              bgcolor: "rgba(108,99,255,0.1)",
              color: "primary.main",
              display: "flex", alignItems: "center",
            }}>
              {item.icon}
            </Box>
            <Box>
              <Typography variant="body2" fontWeight={600}>{item.label}</Typography>
              <Typography variant="caption" color="text.secondary">{item.sub}</Typography>
            </Box>
          </MenuItem>
        ))}

        {/* Dark mode toggle inside menu */}
        <MenuItem sx={{ py: 1.2, px: 2, gap: 1.5, "&:hover": { bgcolor: "rgba(108,99,255,0.06)" } }}
          onClick={toggleDarkMode}>
          <Box sx={{
            p: 0.8, borderRadius: 1.5,
            bgcolor: "rgba(108,99,255,0.1)",
            color: "primary.main",
            display: "flex", alignItems: "center",
          }}>
            {darkMode ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" fontWeight={600}>
              {darkMode ? "Switch to Light" : "Switch to Dark"}
            </Typography>
            <Typography variant="caption" color="text.secondary">Toggle appearance</Typography>
          </Box>
          <Switch size="small" checked={darkMode} color="primary" onChange={toggleDarkMode}
            onClick={(e) => e.stopPropagation()} />
        </MenuItem>

        <Divider />

        {/* Logout */}
        <MenuItem onClick={handleClose} sx={{
          py: 1.2, px: 2, gap: 1.5, color: "error.main",
          "&:hover": { bgcolor: "rgba(255,107,107,0.08)" },
        }}>
          <Box sx={{
            p: 0.8, borderRadius: 1.5,
            bgcolor: "rgba(255,107,107,0.1)",
            color: "error.main",
            display: "flex", alignItems: "center",
          }}>
            <LogoutIcon fontSize="small" />
          </Box>
          <Box>
            <Typography variant="body2" fontWeight={600} color="error.main">Log Out</Typography>
            <Typography variant="caption" color="text.secondary">End your session</Typography>
          </Box>
        </MenuItem>
      </Menu>
    </>
  );
}

// ── Top Bar (shown on all screen sizes for desktop, replaces AppBar on mobile) ─
function TopBar({ onMenuClick }) {
  const isMobile = useMediaQuery(useTheme().breakpoints.down("md"));

  return (
    <AppBar position="fixed" elevation={0} sx={{
      bgcolor: "background.paper",
      borderBottom: "1px solid",
      borderColor: "divider",
      width: isMobile ? "100%" : `calc(100% - ${DRAWER_WIDTH}px)`,
      ml: isMobile ? 0 : `${DRAWER_WIDTH}px`,
    }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {isMobile && (
            <IconButton edge="start" onClick={onMenuClick} sx={{ color: "text.primary", mr: 1 }}>
              <MenuIcon />
            </IconButton>
          )}
          {isMobile && (
            <Typography variant="h6" sx={{
              fontWeight: 800,
              background: "linear-gradient(135deg, #6C63FF, #00D9A3)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              FinTrack
            </Typography>
          )}
        </Box>

        {/* Right side */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, ml: "auto" }}>
          <Tooltip title="Notifications">
            <IconButton size="small" sx={{ color: "text.secondary" }}>
              <Badge badgeContent={3} color="error" sx={{ "& .MuiBadge-badge": { fontSize: 9, minWidth: 16, height: 16 } }}>
                <NotificationsIcon fontSize="small" />
              </Badge>
            </IconButton>
          </Tooltip>
          <UserMenu />
        </Box>
      </Toolbar>
    </AppBar>
  );
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
function SidebarContent() {
  const activeTab = useStore((s) => s.activeTab);
  const setActiveTab = useStore((s) => s.setActiveTab);
  const role = useStore((s) => s.role);
  const setRole = useStore((s) => s.setRole);
  const darkMode = useStore((s) => s.darkMode);
  const toggleDarkMode = useStore((s) => s.toggleDarkMode);

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column", p: 2 }}>
      <Box sx={{ mb: 3, px: 1 }}>
        <Typography variant="h6" sx={{
          fontWeight: 800,
          background: "linear-gradient(135deg, #6C63FF, #00D9A3)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          FinTrack
        </Typography>
        <Typography variant="caption" color="text.secondary">Personal Finance Dashboard</Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      <List disablePadding sx={{ flex: 1 }}>
        {NAV_ITEMS.map((item) => (
          <ListItemButton key={item.id} selected={activeTab === item.id}
            onClick={() => setActiveTab(item.id)}
            sx={{
              borderRadius: 2, mb: 0.5,
              transition: "all 0.2s ease",
              "&.Mui-selected": {
                background: "linear-gradient(135deg, rgba(108,99,255,0.2), rgba(0,217,163,0.1))",
                borderLeft: "3px solid #6C63FF",
                "& .MuiListItemIcon-root": { color: "#6C63FF" },
                "& .MuiListItemText-primary": { fontWeight: 700 },
              },
              "&:hover": { transform: "translateX(3px)" },
            }}>
            <ListItemIcon sx={{ minWidth: 38, color: "text.secondary" }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>

      <Divider sx={{ mb: 2 }} />

      {/* Dark mode toggle */}
      <Box sx={{ px: 1, mb: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {darkMode
            ? <DarkModeIcon fontSize="small" sx={{ color: "text.secondary" }} />
            : <LightModeIcon fontSize="small" sx={{ color: "text.secondary" }} />}
          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            {darkMode ? "DARK MODE" : "LIGHT MODE"}
          </Typography>
        </Box>
        <Switch size="small" checked={darkMode} onChange={toggleDarkMode} color="primary" />
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Role switcher */}
      <Box sx={{ px: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
          <AdminIcon fontSize="small" sx={{ color: "text.secondary" }} />
          <Typography variant="caption" color="text.secondary" fontWeight={600}>ROLE SWITCHER</Typography>
        </Box>
        <FormControl fullWidth size="small">
          <Select value={role} onChange={(e) => setRole(e.target.value)} sx={{ borderRadius: 2 }}>
            <MenuItem value="viewer">👁 Viewer</MenuItem>
            <MenuItem value="admin">🛡 Admin</MenuItem>
          </Select>
        </FormControl>
        <Chip label={role === "admin" ? "Full Access" : "Read Only"} size="small"
          color={role === "admin" ? "secondary" : "default"}
          sx={{ mt: 1, width: "100%", fontWeight: 600 }} />
      </Box>
    </Box>
  );
}

// ── Layout ────────────────────────────────────────────────────────────────────
export default function Layout({ children }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      {/* Sidebar — desktop only */}
      {!isMobile && (
        <Drawer variant="permanent" sx={{
          width: DRAWER_WIDTH, flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH, boxSizing: "border-box",
            bgcolor: "background.paper",
            borderRight: "1px solid", borderColor: "divider",
          },
        }}>
          <SidebarContent />
        </Drawer>
      )}

      {/* Mobile drawer */}
      {isMobile && (
        <Drawer variant="temporary" open={mobileOpen} onClose={() => setMobileOpen(false)}
          sx={{ "& .MuiDrawer-paper": { width: DRAWER_WIDTH, bgcolor: "background.paper" } }}>
          <SidebarContent />
        </Drawer>
      )}

      {/* Top bar — always visible */}
      <TopBar onMenuClick={() => setMobileOpen(true)} />

      {/* Main content */}
      <Box component="main" sx={{
        flex: 1,
        p: { xs: 2, md: 3 },
        pt: { xs: 10, md: 10 },
        overflow: "auto",
        transition: "background-color 0.3s ease",
      }}>
        {children}
      </Box>
    </Box>
  );
}
import React, { useState } from "react";
import {
  Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText,
  Typography, Select, MenuItem, FormControl, Chip, useMediaQuery,
  useTheme, AppBar, Toolbar, IconButton, Divider, Switch, Tooltip,
  Avatar, Menu, Badge,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/SpaceDashboard";
import TransactionsIcon from "@mui/icons-material/ReceiptLong";
import InsightsIcon from "@mui/icons-material/Insights";
import AdminIcon from "@mui/icons-material/ManageAccounts";
import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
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
const COLLAPSED_WIDTH = 68;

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
  const [anchor, setAnchor] = useState(null);
  const open = Boolean(anchor);
  const user = USER_PROFILES[role];
  const handleClose = () => setAnchor(null);

  const menuItems = [
    { icon: <PersonIcon fontSize="small" />, label: "My Profile", sub: "View account details" },
    { icon: <SettingsIcon fontSize="small" />, label: "Preferences", sub: "Notifications & display" },
    { icon: <SecurityIcon fontSize="small" />, label: "Security", sub: "Password & 2FA" },
    { icon: <HelpIcon fontSize="small" />, label: "Help & Support", sub: "Docs & contact" },
  ];

  return (
    <>
      <Tooltip title="Account settings">
        <IconButton onClick={(e) => setAnchor(e.currentTarget)} size="small" sx={{ p: 0 }}>
          <Badge overlap="circular" anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            badgeContent={
              <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#00D9A3", border: "2px solid", borderColor: "background.default" }} />
            }>
            <Avatar sx={{
              width: 36, height: 36, bgcolor: user.color, fontSize: 13, fontWeight: 700, cursor: "pointer",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
              "&:hover": { transform: "scale(1.08)", boxShadow: `0 0 0 3px ${user.color}44` },
            }}>
              {user.avatar}
            </Avatar>
          </Badge>
        </IconButton>
      </Tooltip>

      <Menu anchorEl={anchor} open={open} onClose={handleClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        PaperProps={{
          elevation: 0,
          sx: {
            mt: 1.5, minWidth: 260, bgcolor: "background.paper",
            border: "1px solid", borderColor: "divider", borderRadius: 3,
            overflow: "visible",
            "&:before": {
              content: '""', display: "block", position: "absolute",
              top: -6, right: 16, width: 12, height: 12,
              bgcolor: "background.paper", border: "1px solid", borderColor: "divider",
              transform: "rotate(45deg)", borderBottom: "none", borderRight: "none",
            },
          },
        }}>
        <Box sx={{ px: 2, py: 1.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Avatar sx={{ width: 42, height: 42, bgcolor: user.color, fontSize: 15, fontWeight: 700 }}>{user.avatar}</Avatar>
            <Box>
              <Typography variant="body2" fontWeight={700}>{user.name}</Typography>
              <Typography variant="caption" color="text.secondary">{user.email}</Typography>
              <Box>
                <Chip label={role === "admin" ? "🛡 Admin" : "👁 Viewer"} size="small"
                  sx={{
                    height: 18, fontSize: "0.6rem", fontWeight: 700, mt: 0.3,
                    bgcolor: role === "admin" ? "rgba(0,217,163,0.15)" : "rgba(108,99,255,0.15)",
                    color: role === "admin" ? "#00D9A3" : "#6C63FF",
                  }} />
              </Box>
            </Box>
          </Box>
        </Box>

        <Divider />

        {menuItems.map((item) => (
          <MenuItem key={item.label} onClick={handleClose} sx={{
            py: 1.2, px: 2, gap: 1.5,
            "&:hover": { bgcolor: "rgba(108,99,255,0.06)" },
          }}>
            <Box sx={{ p: 0.8, borderRadius: 1.5, bgcolor: "rgba(108,99,255,0.1)", color: "primary.main", display: "flex" }}>
              {item.icon}
            </Box>
            <Box>
              <Typography variant="body2" fontWeight={600}>{item.label}</Typography>
              <Typography variant="caption" color="text.secondary">{item.sub}</Typography>
            </Box>
          </MenuItem>
        ))}

        <MenuItem sx={{ py: 1.2, px: 2, gap: 1.5, "&:hover": { bgcolor: "rgba(108,99,255,0.06)" } }}
          onClick={toggleDarkMode}>
          <Box sx={{ p: 0.8, borderRadius: 1.5, bgcolor: "rgba(108,99,255,0.1)", color: "primary.main", display: "flex" }}>
            {darkMode ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" fontWeight={600}>{darkMode ? "Switch to Light" : "Switch to Dark"}</Typography>
            <Typography variant="caption" color="text.secondary">Toggle appearance</Typography>
          </Box>
          <Switch size="small" checked={darkMode} color="primary" onChange={toggleDarkMode}
            onClick={(e) => e.stopPropagation()} />
        </MenuItem>

        <Divider />

        <MenuItem onClick={handleClose} sx={{ py: 1.2, px: 2, gap: 1.5, "&:hover": { bgcolor: "rgba(255,107,107,0.08)" } }}>
          <Box sx={{ p: 0.8, borderRadius: 1.5, bgcolor: "rgba(255,107,107,0.1)", color: "error.main", display: "flex" }}>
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

// ── Top Bar (notifications + user profile only) ───────────────────────────────
function TopBar({ collapsed, onMobileMenuClick, isMobile }) {
  const sidebarWidth = isMobile ? 0 : collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH;

  return (
    <AppBar position="fixed" elevation={0} sx={{
      bgcolor: "background.paper",
      borderBottom: "1px solid", borderColor: "divider",
      width: `calc(100% - ${sidebarWidth}px)`,
      ml: `${sidebarWidth}px`,
      transition: "width 0.25s ease, margin-left 0.25s ease",
    }}>
      <Toolbar sx={{ minHeight: "56px !important" }}>
        {/* Mobile only: hamburger + brand */}
        {isMobile && (
          <>
            <IconButton onClick={onMobileMenuClick} size="small" sx={{ color: "text.secondary", mr: 1 }}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" sx={{
              fontWeight: 800,
              background: "linear-gradient(135deg, #6C63FF, #00D9A3)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              FinTrack
            </Typography>
          </>
        )}

        {/* Notifications + Avatar pushed to right */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, ml: "auto" }}>
          <Tooltip title="Notifications">
            <IconButton size="small" sx={{ color: "text.secondary" }}>
              <Badge badgeContent={3} color="error"
                sx={{ "& .MuiBadge-badge": { fontSize: 9, minWidth: 16, height: 16 } }}>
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

// ── Sidebar Content (collapse toggle lives in the brand header) ───────────────
function SidebarContent({ collapsed, onToggleCollapse }) {
  const activeTab = useStore((s) => s.activeTab);
  const setActiveTab = useStore((s) => s.setActiveTab);
  const role = useStore((s) => s.role);
  const setRole = useStore((s) => s.setRole);
  const darkMode = useStore((s) => s.darkMode);
  const toggleDarkMode = useStore((s) => s.toggleDarkMode);

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column", py: 2, overflow: "hidden" }}>

      {/* Brand + collapse toggle */}
      <Box sx={{
        px: 1.5, mb: 2, minHeight: 48,
        display: "flex", alignItems: "center",
        justifyContent: collapsed ? "center" : "space-between",
      }}>
        {/* Brand text — hidden when collapsed */}
        {!collapsed && (
          <Box sx={{ overflow: "hidden" }}>
            <Typography variant="h6" sx={{
              fontWeight: 800, whiteSpace: "nowrap",
              background: "linear-gradient(135deg, #6C63FF, #00D9A3)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>FinTrack</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: "nowrap" }}>
              Personal Finance Dashboard
            </Typography>
          </Box>
        )}

        {/* Collapse / expand button inside sidebar */}
        <Tooltip title={collapsed ? "Expand sidebar" : "Collapse sidebar"} placement="right">
          <IconButton
            onClick={onToggleCollapse}
            size="small"
            sx={{
              color: "text.secondary",
              bgcolor: "rgba(108,99,255,0.08)",
              borderRadius: 2,
              transition: "all 0.2s ease",
              "&:hover": { bgcolor: "rgba(108,99,255,0.18)", color: "primary.main" },
              ...(collapsed && { mx: "auto" }),
            }}
          >
            {collapsed ? <MenuIcon fontSize="small" /> : <MenuOpenIcon fontSize="small" />}
          </IconButton>
        </Tooltip>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Nav items */}
      <List disablePadding sx={{ flex: 1, px: collapsed ? 0.5 : 1 }}>
        {NAV_ITEMS.map((item) => (
          <Tooltip key={item.id} title={collapsed ? item.label : ""} placement="right">
            <ListItemButton
              selected={activeTab === item.id}
              onClick={() => setActiveTab(item.id)}
              sx={{
                borderRadius: 2, mb: 0.5,
                justifyContent: collapsed ? "center" : "flex-start",
                px: collapsed ? 1 : 2,
                minHeight: 44,
                transition: "all 0.2s ease",
                "&.Mui-selected": {
                  background: "linear-gradient(135deg, rgba(108,99,255,0.2), rgba(0,217,163,0.1))",
                  borderLeft: collapsed ? "none" : "3px solid #6C63FF",
                  "& .MuiListItemIcon-root": { color: "#6C63FF" },
                },
                "&:hover": { transform: collapsed ? "scale(1.08)" : "translateX(3px)" },
              }}>
              <ListItemIcon sx={{
                minWidth: collapsed ? 0 : 38,
                color: activeTab === item.id ? "#6C63FF" : "text.secondary",
                justifyContent: "center",
              }}>
                {item.icon}
              </ListItemIcon>
              {!collapsed && (
                <ListItemText primary={item.label}
                  primaryTypographyProps={{ fontWeight: activeTab === item.id ? 700 : 400 }} />
              )}
            </ListItemButton>
          </Tooltip>
        ))}
      </List>

      <Divider sx={{ mb: 2 }} />

      {/* Dark mode */}
      <Box sx={{ px: collapsed ? 0.5 : 1, mb: 2 }}>
        <Tooltip title={collapsed ? (darkMode ? "Light Mode" : "Dark Mode") : ""} placement="right">
          <ListItemButton onClick={toggleDarkMode} sx={{
            borderRadius: 2, justifyContent: collapsed ? "center" : "flex-start",
            px: collapsed ? 1 : 2, minHeight: 44,
            "&:hover": { transform: collapsed ? "scale(1.08)" : "translateX(3px)" },
            transition: "all 0.2s ease",
          }}>
            <ListItemIcon sx={{ minWidth: collapsed ? 0 : 38, color: "text.secondary", justifyContent: "center" }}>
              {darkMode ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
            </ListItemIcon>
            {!collapsed && (
              <>
                <ListItemText primary={darkMode ? "Dark Mode" : "Light Mode"}
                  primaryTypographyProps={{ variant: "body2" }} />
                <Switch size="small" checked={darkMode} color="primary"
                  onClick={(e) => e.stopPropagation()} onChange={toggleDarkMode} />
              </>
            )}
          </ListItemButton>
        </Tooltip>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Role switcher */}
      <Box sx={{ px: collapsed ? 0.5 : 1 }}>
        {collapsed ? (
          <Tooltip title={`Role: ${role}`} placement="right">
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Avatar sx={{
                width: 32, height: 32, fontSize: 12, fontWeight: 700,
                bgcolor: role === "admin" ? "rgba(0,217,163,0.2)" : "rgba(108,99,255,0.2)",
                color: role === "admin" ? "#00D9A3" : "#6C63FF",
              }}>
                {role === "admin" ? "🛡" : "👁"}
              </Avatar>
            </Box>
          </Tooltip>
        ) : (
          <>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5, px: 1 }}>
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
          </>
        )}
      </Box>
    </Box>
  );
}

// ── Layout ────────────────────────────────────────────────────────────────────
export default function Layout({ children }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const sidebarWidth = collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH;

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>

      {/* Desktop sidebar */}
      {!isMobile && (
        <Drawer variant="permanent" sx={{
          width: sidebarWidth, flexShrink: 0,
          transition: "width 0.25s ease",
          "& .MuiDrawer-paper": {
            width: sidebarWidth, boxSizing: "border-box",
            bgcolor: "background.paper",
            borderRight: "1px solid", borderColor: "divider",
            overflowX: "hidden",
            transition: "width 0.25s ease",
          },
        }}>
          <SidebarContent collapsed={collapsed} onToggleCollapse={() => setCollapsed((c) => !c)} />
        </Drawer>
      )}

      {/* Mobile drawer */}
      {isMobile && (
        <Drawer variant="temporary" open={mobileOpen} onClose={() => setMobileOpen(false)}
          sx={{ "& .MuiDrawer-paper": { width: DRAWER_WIDTH, bgcolor: "background.paper" } }}>
          <SidebarContent collapsed={false} onToggleCollapse={() => {}} />
        </Drawer>
      )}

      {/* Top bar */}
      <TopBar
        collapsed={collapsed}
        onMobileMenuClick={() => setMobileOpen(true)}
        isMobile={isMobile}
      />

      {/* Main content */}
      <Box component="main" sx={{
        flex: 1,
        p: { xs: 2, md: 3 },
        pt: { xs: 9, md: 9 },
        overflow: "auto",
        transition: "all 0.25s ease",
      }}>
        {children}
      </Box>
    </Box>
  );
}
import { createTheme } from "@mui/material/styles";

export const getTheme = (darkMode) =>
  createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: { main: "#6C63FF" },
      secondary: { main: "#00D9A3" },
      error: { main: "#FF6B6B" },
      background: darkMode
        ? { default: "#0D0F1A", paper: "#141728" }
        : { default: "#F4F5FA", paper: "#FFFFFF" },
      text: darkMode
        ? { primary: "#E8EAF6", secondary: "#8B92B8" }
        : { primary: "#1A1D2E", secondary: "#5A607A" },
      divider: darkMode ? "rgba(108,99,255,0.15)" : "rgba(108,99,255,0.12)",
    },
    typography: { fontFamily: '"DM Sans", "Segoe UI", sans-serif' },
    shape: { borderRadius: 14 },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            border: darkMode
              ? "1px solid rgba(108,99,255,0.12)"
              : "1px solid rgba(108,99,255,0.1)",
            boxShadow: darkMode ? "none" : "0 2px 12px rgba(0,0,0,0.06)",
          },
        },
      },
      MuiChip: { styleOverrides: { root: { fontWeight: 600, borderRadius: 8 } } },
      MuiButton: { styleOverrides: { root: { textTransform: "none", fontWeight: 600, borderRadius: 10 } } },
      MuiTextField: {
        styleOverrides: { root: { "& .MuiOutlinedInput-root": { borderRadius: 10 } } },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderBottom: darkMode
              ? "1px solid rgba(108,99,255,0.1)"
              : "1px solid rgba(108,99,255,0.08)",
          },
        },
      },
    },
  });
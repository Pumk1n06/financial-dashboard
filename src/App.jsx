import React, { useMemo } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { getTheme } from "./theme";
import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import useStore from "./store";

export default function App() {
  const activeTab = useStore((s) => s.activeTab);
  const darkMode = useStore((s) => s.darkMode);
  const theme = useMemo(() => getTheme(darkMode), [darkMode]);

  const renderPage = () => {
    switch (activeTab) {
      case "dashboard": return <Dashboard />;
      case "transactions": return <Transactions />;
      case "insights": return <Insights />;
      default: return <Dashboard />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Layout>{renderPage()}</Layout>
    </ThemeProvider>
  );
}
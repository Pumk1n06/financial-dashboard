import React from "react";
import {
  Box, Grid, Card, CardContent, Typography, Avatar,
  LinearProgress, List, ListItem, ListItemText, Button,
} from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import useStore from "../store";
import { computeMonthlyData, computeCategoryBreakdown, CATEGORY_COLORS } from "../mockdata";
import dayjs from "dayjs";

const fmt = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

// ── Summary Cards ─────────────────────────────────────────────────────────────
function StatCard({ title, value, subtitle, icon, gradient, textColor }) {
  return (
    <Card sx={{ height: "100%", position: "relative", overflow: "hidden" }}>
      <Box sx={{
        position: "absolute", top: 0, right: 0,
        width: 120, height: 120, borderRadius: "50%",
        background: gradient, opacity: 0.12,
        transform: "translate(30px, -30px)",
      }} />
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <Box>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>{title}</Typography>
            <Typography variant="h4" sx={{ fontWeight: 800, color: textColor || "text.primary", lineHeight: 1.1 }}>
              {fmt(value)}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          <Box sx={{ p: 1.5, borderRadius: 2.5, background: gradient, display: "flex" }}>
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

// ── Chart Tooltip ─────────────────────────────────────────────────────────────
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <Box sx={{ bgcolor: "#1E2035", border: "1px solid rgba(108,99,255,0.3)", borderRadius: 2, p: 1.5 }}>
      <Typography variant="caption" color="text.secondary" fontWeight={700}>{label}</Typography>
      {payload.map((p) => (
        <Box key={p.dataKey} sx={{ display: "flex", justifyContent: "space-between", gap: 2, mt: 0.5 }}>
          <Typography variant="caption" sx={{ color: p.color || p.fill }}>{p.name}</Typography>
          <Typography variant="caption" fontWeight={700} sx={{ color: p.color || p.fill }}>{fmt(p.value)}</Typography>
        </Box>
      ))}
    </Box>
  );
}

// ── Dashboard Page ────────────────────────────────────────────────────────────
export default function Dashboard() {
  const transactions = useStore((s) => s.transactions);
  const getSummary = useStore((s) => s.getSummary);
  const setActiveTab = useStore((s) => s.setActiveTab);

  const { income, expenses, balance } = getSummary();
  const monthly = computeMonthlyData(transactions);
  const categories = computeCategoryBreakdown(transactions);
  const total = categories.reduce((s, c) => s + c.value, 0);
  const recent = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4">Dashboard</Typography>
        <Typography variant="subtitle2">Here's your financial snapshot.</Typography>
      </Box>

      <Grid container spacing={2.5}>
        {/* Summary Cards */}
        <Grid item xs={12} sm={4}>
          <StatCard title="Total Balance" value={balance} subtitle="Net across all time"
            icon={<AccountBalanceWalletIcon sx={{ color: "#fff", fontSize: 22 }} />}
            gradient="linear-gradient(135deg, #6C63FF, #9C8CFF)"
            textColor={balance >= 0 ? "#E8EAF6" : "#FF6B6B"} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard title="Total Income" value={income} subtitle="All-time earnings"
            icon={<TrendingUpIcon sx={{ color: "#fff", fontSize: 22 }} />}
            gradient="linear-gradient(135deg, #00D9A3, #00B37D)" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard title="Total Expenses" value={expenses} subtitle="All-time spending"
            icon={<TrendingDownIcon sx={{ color: "#fff", fontSize: 22 }} />}
            gradient="linear-gradient(135deg, #FF6B6B, #FF4444)"
            textColor="#FF6B6B" />
        </Grid>

        {/* Balance Trend Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Monthly Overview</Typography>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>Income vs Expenses trend</Typography>
              <Box sx={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthly} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                    <defs>
                      {[["Income", "#00D9A3"], ["Expenses", "#FF6B6B"], ["Balance", "#6C63FF"]].map(([name, color]) => (
                        <linearGradient key={name} id={`color${name}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                      ))}
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" tick={{ fill: "#8B92B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#8B92B8", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                    <Tooltip content={<ChartTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 12, color: "#8B92B8" }} />
                    <Area type="monotone" dataKey="income" name="Income" stroke="#00D9A3" strokeWidth={2} fill="url(#colorIncome)" />
                    <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#FF6B6B" strokeWidth={2} fill="url(#colorExpenses)" />
                    <Area type="monotone" dataKey="balance" name="Balance" stroke="#6C63FF" strokeWidth={2} fill="url(#colorBalance)" />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Spending Breakdown */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Spending Breakdown</Typography>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>By category (all-time)</Typography>
              <Box sx={{ height: 180 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categories} cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                      dataKey="value" strokeWidth={2} stroke="#141728">
                      {categories.map((entry) => (
                        <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || "#8884d8"} />
                      ))}
                    </Pie>
                    <Tooltip content={<ChartTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mt: 1 }}>
                {categories.slice(0, 4).map((item) => (
                  <Box key={item.name}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.3 }}>
                      <Typography variant="caption" color="text.secondary">{item.name}</Typography>
                      <Typography variant="caption" fontWeight={700}>{fmt(item.value)}</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={(item.value / total) * 100}
                      sx={{
                        height: 4, borderRadius: 4, bgcolor: "rgba(255,255,255,0.06)",
                        "& .MuiLinearProgress-bar": { bgcolor: CATEGORY_COLORS[item.name], borderRadius: 4 },
                      }} />
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Transactions */}
        <Grid item xs={12}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography variant="h6">Recent Transactions</Typography>
                <Button size="small" endIcon={<ArrowForwardIcon />} onClick={() => setActiveTab("transactions")}
                  sx={{ color: "primary.main" }}>
                  View All
                </Button>
              </Box>
              {recent.length === 0 ? (
                <Typography color="text.secondary" sx={{ textAlign: "center", py: 4 }}>No transactions yet.</Typography>
              ) : (
                <List disablePadding>
                  {recent.map((tx, i) => (
                    <ListItem key={tx.id} disablePadding sx={{
                      py: 1,
                      borderBottom: i < recent.length - 1 ? "1px solid rgba(108,99,255,0.08)" : "none",
                    }}>
                      <Avatar sx={{ width: 36, height: 36, mr: 1.5, bgcolor: `${CATEGORY_COLORS[tx.category]}22`, fontSize: 14 }}>
                        {tx.category.charAt(0)}
                      </Avatar>
                      <ListItemText
                        primary={tx.description}
                        secondary={`${tx.category} · ${dayjs(tx.date).format("MMM D, YYYY")}`}
                        primaryTypographyProps={{ variant: "body2", fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: "caption" }}
                      />
                      <Typography variant="body2" fontWeight={700}
                        sx={{ color: tx.type === "income" ? "#00D9A3" : "#FF6B6B", ml: 1 }}>
                        {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
                      </Typography>
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
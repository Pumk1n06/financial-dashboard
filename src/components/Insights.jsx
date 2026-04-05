import React from "react";
import {
  Box, Typography, Grid, Card, CardContent, Chip,
  LinearProgress, Divider, Avatar,
} from "@mui/material";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import useStore from "../store";
import { computeMonthlyData, computeCategoryBreakdown, CATEGORY_COLORS } from "../mockdata";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import SavingsIcon from "@mui/icons-material/Savings";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

const fmt = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

function InsightCard({ icon, title, value, sub, color }) {
  return (
    <Card sx={{ height: "100%" }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
          <Avatar sx={{ bgcolor: `${color}22`, color }}>{icon}</Avatar>
          <Box>
            <Typography variant="subtitle2" color="text.secondary">{title}</Typography>
            <Typography variant="h6" fontWeight={700} sx={{ color, lineHeight: 1.2, my: 0.3 }}>{value}</Typography>
            <Typography variant="caption" color="text.secondary">{sub}</Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <Box sx={{ bgcolor: "#1E2035", border: "1px solid rgba(108,99,255,0.3)", borderRadius: 2, p: 1.5 }}>
      <Typography variant="caption" color="text.secondary">{label}</Typography>
      {payload.map((p) => (
        <Box key={p.dataKey} sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
          <Typography variant="caption" sx={{ color: p.fill }}>{p.name}</Typography>
          <Typography variant="caption" fontWeight={700}>{fmt(p.value)}</Typography>
        </Box>
      ))}
    </Box>
  );
}

export default function Insights() {
  const transactions = useStore((s) => s.transactions);
  const monthly = computeMonthlyData(transactions);
  const categories = computeCategoryBreakdown(transactions);
  const total = categories.reduce((s, c) => s + c.value, 0);

  const topCategory = categories[0];
  const lastTwo = monthly.slice(-2);
  const prev = lastTwo[0];
  const curr = lastTwo[1] || lastTwo[0];
  const expenseChange = prev && curr
    ? (((curr.expenses - prev.expenses) / prev.expenses) * 100).toFixed(1)
    : 0;
  const avgSavings = monthly.length
    ? (monthly.reduce((s, m) => s + m.balance, 0) / monthly.length).toFixed(0)
    : 0;
  const highSpendMonths = monthly.filter((m) => m.expenses > m.income);

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4">Insights</Typography>
        <Typography variant="subtitle2">Patterns and observations from your spending</Typography>
      </Box>

      <Grid container spacing={2.5}>
        {/* Insight Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <InsightCard icon={<EmojiEventsIcon />} title="Top Spending Category"
            value={topCategory?.name || "—"} sub={topCategory ? fmt(topCategory.value) + " total" : "No data"}
            color="#FFB347" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <InsightCard icon={<TrendingUpIcon />} title="Expense Change"
            value={`${expenseChange > 0 ? "+" : ""}${expenseChange}%`} sub="vs previous month"
            color={expenseChange > 0 ? "#FF6B6B" : "#00D9A3"} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <InsightCard icon={<SavingsIcon />} title="Avg Monthly Savings"
            value={fmt(avgSavings)} sub="across all months" color="#6C63FF" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <InsightCard icon={<WarningAmberIcon />} title="Deficit Months"
            value={`${highSpendMonths.length} month${highSpendMonths.length !== 1 ? "s" : ""}`}
            sub="expenses exceeded income"
            color={highSpendMonths.length > 0 ? "#FF6B6B" : "#00D9A3"} />
        </Grid>

        {/* Bar Chart */}
        <Grid item xs={12} md={7}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Monthly Income vs Expenses</Typography>
              <Box sx={{ height: 280 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthly} barCategoryGap="30%">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" tick={{ fill: "#8B92B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#8B92B8", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                    <Tooltip content={<ChartTooltip />} />
                    <Bar dataKey="income" name="Income" fill="#00D9A3" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="expenses" name="Expenses" fill="#FF6B6B" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Category Rankings */}
        <Grid item xs={12} md={5}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Category Rankings</Typography>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>% of total spending</Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {categories.map((cat, i) => (
                  <Box key={cat.name}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Typography variant="caption" color="text.secondary" sx={{ minWidth: 16 }}>#{i + 1}</Typography>
                        <Typography variant="body2" fontWeight={600}>{cat.name}</Typography>
                      </Box>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Typography variant="body2" fontWeight={700}>{fmt(cat.value)}</Typography>
                        <Chip label={`${((cat.value / total) * 100).toFixed(1)}%`} size="small" sx={{
                          bgcolor: `${CATEGORY_COLORS[cat.name]}22`, color: CATEGORY_COLORS[cat.name],
                          fontWeight: 700, fontSize: "0.65rem", height: 20,
                        }} />
                      </Box>
                    </Box>
                    <LinearProgress variant="determinate" value={(cat.value / total) * 100}
                      sx={{
                        height: 5, borderRadius: 5, bgcolor: "rgba(255,255,255,0.06)",
                        "& .MuiLinearProgress-bar": { bgcolor: CATEGORY_COLORS[cat.name], borderRadius: 5 },
                      }} />
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Observations */}
        <Grid item xs={12}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>📝 Observations</Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                {[
                  {
                    text: `Your biggest expense category is ${topCategory?.name || "unknown"}, accounting for ${total ? ((topCategory?.value / total) * 100).toFixed(1) : 0}% of total spending.`,
                    color: "#FFB347",
                  },
                  {
                    text: `Your expenses ${expenseChange > 0 ? "increased" : "decreased"} by ${Math.abs(expenseChange)}% compared to the previous month.`,
                    color: expenseChange > 0 ? "#FF6B6B" : "#00D9A3",
                  },
                  {
                    text: `You've averaged ${fmt(avgSavings)} in monthly savings. ${avgSavings > 500 ? "Great job maintaining positive cash flow! 🎉" : "Consider reviewing your expenses to improve savings."}`,
                    color: "#6C63FF",
                  },
                  {
                    text: highSpendMonths.length > 0
                      ? `You had ${highSpendMonths.length} month(s) where expenses exceeded income. Keep an eye on these patterns.`
                      : "All months show positive cash flow — excellent financial health! ✅",
                    color: highSpendMonths.length > 0 ? "#FF6B6B" : "#00D9A3",
                  },
                ].map((obs, i) => (
                  <Grid item xs={12} sm={6} key={i}>
                    <Box sx={{ p: 2, borderRadius: 2, bgcolor: `${obs.color}10`, borderLeft: `3px solid ${obs.color}` }}>
                      <Typography variant="body2">{obs.text}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
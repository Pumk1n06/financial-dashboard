import React, { useState, useEffect } from "react";
import {
  Box, Typography, Card, CardContent, TextField, MenuItem,
  Select, FormControl, InputLabel, Button, Chip, IconButton,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  InputAdornment, Tooltip, TableSortLabel, Alert, Dialog, DialogTitle,
  DialogContent, DialogActions, Grid,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import FilterListOffIcon from "@mui/icons-material/FilterListOff";
import useStore from "../store";
import { CATEGORIES, CATEGORY_COLORS } from "../mockdata";
import dayjs from "dayjs";

const fmt = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
const EMPTY = { description: "", amount: "", category: "Food & Dining", type: "expense", date: new Date().toISOString().split("T")[0] };

// ── Add / Edit Dialog ─────────────────────────────────────────────────────────
function TransactionDialog({ open, onClose, editTx }) {
  const addTransaction = useStore((s) => s.addTransaction);
  const updateTransaction = useStore((s) => s.updateTransaction);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(editTx ? { ...editTx, amount: String(editTx.amount) } : EMPTY);
    setErrors({});
  }, [editTx, open]);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = () => {
    const e = {};
    if (!form.description.trim()) e.description = "Required";
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) e.amount = "Must be > 0";
    if (Object.keys(e).length) { setErrors(e); return; }
    editTx ? updateTransaction(editTx.id, form) : addTransaction(form);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth
      PaperProps={{ sx: { bgcolor: "background.paper", borderRadius: 3 } }}>
      <DialogTitle><Typography fontWeight={700}>{editTx ? "Edit Transaction" : "Add Transaction"}</Typography></DialogTitle>
      <DialogContent sx={{ pt: 1 }}>
        <Grid container spacing={2} sx={{ mt: 0 }}>
          <Grid item xs={12}>
            <TextField label="Description" value={form.description} onChange={(e) => set("description", e.target.value)}
              fullWidth size="small" error={!!errors.description} helperText={errors.description} />
          </Grid>
          <Grid item xs={6}>
            <TextField label="Amount ($)" value={form.amount} onChange={(e) => set("amount", e.target.value)}
              fullWidth size="small" type="number" error={!!errors.amount} helperText={errors.amount} />
          </Grid>
          <Grid item xs={6}>
            <TextField label="Date" value={form.date} onChange={(e) => set("date", e.target.value)}
              fullWidth size="small" type="date" InputLabelProps={{ shrink: true }} />
          </Grid>
          <Grid item xs={6}>
            <FormControl fullWidth size="small">
              <InputLabel>Type</InputLabel>
              <Select value={form.type} onChange={(e) => set("type", e.target.value)} label="Type">
                <MenuItem value="income">Income</MenuItem>
                <MenuItem value="expense">Expense</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6}>
            <FormControl fullWidth size="small">
              <InputLabel>Category</InputLabel>
              <Select value={form.category} onChange={(e) => set("category", e.target.value)} label="Category">
                {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ p: 2.5, pt: 1 }}>
        <Button onClick={onClose} color="inherit">Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">{editTx ? "Update" : "Add"}</Button>
      </DialogActions>
    </Dialog>
  );
}

// ── Transactions Page ─────────────────────────────────────────────────────────
export default function Transactions() {
  const role = useStore((s) => s.role);
  const filters = useStore((s) => s.filters);
  const setFilter = useStore((s) => s.setFilter);
  const resetFilters = useStore((s) => s.resetFilters);
  const getFiltered = useStore((s) => s.getFilteredTransactions);
  const deleteTransaction = useStore((s) => s.deleteTransaction);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editTx, setEditTx] = useState(null);

  const rows = getFiltered();

  const handleSort = (col) => {
    if (filters.sortBy === col) setFilter("sortDir", filters.sortDir === "asc" ? "desc" : "asc");
    else { setFilter("sortBy", col); setFilter("sortDir", "desc"); }
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 3 }}>
        <Box>
          <Typography variant="h4">Transactions</Typography>
          <Typography variant="subtitle2">{rows.length} records found</Typography>
        </Box>
        {role === "admin" && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditTx(null); setDialogOpen(true); }}>
            Add Transaction
          </Button>
        )}
      </Box>

      {role === "viewer" && (
        <Alert severity="info" sx={{ mb: 2, borderRadius: 2 }}>
          You're in <strong>Viewer</strong> mode. Switch to Admin to add or edit transactions.
        </Alert>
      )}

      {/* Filters */}
      <Card sx={{ mb: 2.5 }}>
        <CardContent sx={{ p: 2 }}>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, alignItems: "center" }}>
            <TextField
              placeholder="Search..." size="small" value={filters.search}
              onChange={(e) => setFilter("search", e.target.value)}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> }}
              sx={{ minWidth: 200 }}
            />
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Type</InputLabel>
              <Select value={filters.type} onChange={(e) => setFilter("type", e.target.value)} label="Type">
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="income">Income</MenuItem>
                <MenuItem value="expense">Expense</MenuItem>
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Category</InputLabel>
              <Select value={filters.category} onChange={(e) => setFilter("category", e.target.value)} label="Category">
                <MenuItem value="all">All Categories</MenuItem>
                {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
              </Select>
            </FormControl>
            <Tooltip title="Reset filters">
              <IconButton onClick={resetFilters} size="small"><FilterListOffIcon fontSize="small" /></IconButton>
            </Tooltip>
          </Box>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>
                  <TableSortLabel active={filters.sortBy === "date"} direction={filters.sortBy === "date" ? filters.sortDir : "desc"} onClick={() => handleSort("date")}>
                    Date
                  </TableSortLabel>
                </TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Type</TableCell>
                <TableCell align="right">
                  <TableSortLabel active={filters.sortBy === "amount"} direction={filters.sortBy === "amount" ? filters.sortDir : "desc"} onClick={() => handleSort("amount")}>
                    Amount
                  </TableSortLabel>
                </TableCell>
                {role === "admin" && <TableCell align="center">Actions</TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                    <Typography color="text.secondary">No transactions match your filters.</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((tx) => (
                  <TableRow key={tx.id} hover sx={{ "&:hover": { bgcolor: "rgba(108,99,255,0.04)" } }}>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">{dayjs(tx.date).format("MMM D, YYYY")}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>{tx.description}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={tx.category} size="small" sx={{
                        bgcolor: `${CATEGORY_COLORS[tx.category]}22`,
                        color: CATEGORY_COLORS[tx.category],
                        fontWeight: 600, fontSize: "0.7rem",
                      }} />
                    </TableCell>
                    <TableCell>
                      <Chip label={tx.type} size="small" sx={{
                        bgcolor: tx.type === "income" ? "rgba(0,217,163,0.15)" : "rgba(255,107,107,0.15)",
                        color: tx.type === "income" ? "#00D9A3" : "#FF6B6B",
                        fontWeight: 700, textTransform: "capitalize", fontSize: "0.7rem",
                      }} />
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" fontWeight={700}
                        sx={{ color: tx.type === "income" ? "#00D9A3" : "#FF6B6B" }}>
                        {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
                      </Typography>
                    </TableCell>
                    {role === "admin" && (
                      <TableCell align="center">
                        <IconButton size="small" sx={{ color: "primary.main" }} onClick={() => { setEditTx(tx); setDialogOpen(true); }}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" sx={{ color: "error.main" }} onClick={() => deleteTransaction(tx.id)}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <TransactionDialog open={dialogOpen} onClose={() => setDialogOpen(false)} editTx={editTx} />
    </Box>
  );
}
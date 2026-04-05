import React, { useState, useEffect } from "react";
import {
  Box, Typography, Card, CardContent, TextField, MenuItem,
  Select, FormControl, InputLabel, Button, Chip, IconButton,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  InputAdornment, Tooltip, TableSortLabel, Alert, Dialog, DialogTitle,
  DialogContent, DialogActions, Grid, CircularProgress, Collapse,
  Accordion, AccordionSummary, AccordionDetails, Fade, Divider,
  ButtonGroup, Snackbar,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import FilterListOffIcon from "@mui/icons-material/FilterListOff";
import DownloadIcon from "@mui/icons-material/Download";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import useStore from "../store";
import { CATEGORIES, CATEGORY_COLORS } from "../mockdata";
import dayjs from "dayjs";

const fmt = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
const EMPTY = {
  description: "", amount: "", category: "Food & Dining",
  type: "expense", date: new Date().toISOString().split("T")[0],
};

// ── Export helpers ────────────────────────────────────────────────────────────
function exportCSV(rows) {
  const headers = ["Date", "Description", "Category", "Type", "Amount"];
  const lines = rows.map((tx) =>
    [tx.date, `"${tx.description}"`, tx.category, tx.type, tx.amount].join(",")
  );
  const blob = new Blob([[headers.join(","), ...lines].join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "transactions.csv"; a.click();
  URL.revokeObjectURL(url);
}

function exportJSON(rows) {
  const blob = new Blob([JSON.stringify(rows, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "transactions.json"; a.click();
  URL.revokeObjectURL(url);
}

// ── Add / Edit Dialog ─────────────────────────────────────────────────────────
function TransactionDialog({ open, onClose, editTx }) {
  const addTransaction = useStore((s) => s.addTransaction);
  const updateTransaction = useStore((s) => s.updateTransaction);
  const apiLoading = useStore((s) => s.apiLoading);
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
      TransitionComponent={Fade} TransitionProps={{ timeout: 300 }}
      PaperProps={{ sx: { bgcolor: "background.paper", borderRadius: 3 } }}>
      <DialogTitle>
        <Typography fontWeight={700}>{editTx ? "Edit Transaction" : "Add Transaction"}</Typography>
      </DialogTitle>
      <DialogContent sx={{ pt: 1 }}>
        <Grid container spacing={2} sx={{ mt: 0 }}>
          <Grid item xs={12}>
            <TextField label="Description" value={form.description}
              onChange={(e) => set("description", e.target.value)}
              fullWidth size="small" error={!!errors.description} helperText={errors.description} />
          </Grid>
          <Grid item xs={6}>
            <TextField label="Amount ($)" value={form.amount}
              onChange={(e) => set("amount", e.target.value)}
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
        <Button onClick={handleSubmit} variant="contained" disabled={apiLoading}
          startIcon={apiLoading ? <CircularProgress size={16} color="inherit" /> : null}>
          {editTx ? "Update" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// ── Transaction Row ───────────────────────────────────────────────────────────
function TxRow({ tx, role, onEdit, onDelete, index }) {
  return (
    <Fade in timeout={200 + index * 30}>
      <TableRow hover sx={{
        "&:hover": { bgcolor: "rgba(108,99,255,0.04)" },
        transition: "background-color 0.15s ease",
      }}>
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
            <IconButton size="small" sx={{ color: "primary.main" }} onClick={() => onEdit(tx)}>
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: "error.main" }} onClick={() => onDelete(tx.id)}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </TableCell>
        )}
      </TableRow>
    </Fade>
  );
}

// ── Transactions Page ─────────────────────────────────────────────────────────
export default function Transactions() {
  const role = useStore((s) => s.role);
  const filters = useStore((s) => s.filters);
  const setFilter = useStore((s) => s.setFilter);
  const resetFilters = useStore((s) => s.resetFilters);
  const getFiltered = useStore((s) => s.getFilteredTransactions);
  const getGrouped = useStore((s) => s.getGroupedTransactions);
  const deleteTransaction = useStore((s) => s.deleteTransaction);
  const apiLoading = useStore((s) => s.apiLoading);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [snackbar, setSnackbar] = useState("");

  const rows = getFiltered();
  const grouped = getGrouped();
  const isGrouped = filters.groupBy !== "none";

  const handleDelete = (id) => {
    deleteTransaction(id);
    setSnackbar("Transaction deleted.");
  };

  const handleExportCSV = () => { exportCSV(rows); setSnackbar("Exported as CSV!"); };
  const handleExportJSON = () => { exportJSON(rows); setSnackbar("Exported as JSON!"); };

  const handleSort = (col) => {
    if (filters.sortBy === col) setFilter("sortDir", filters.sortDir === "asc" ? "desc" : "asc");
    else { setFilter("sortBy", col); setFilter("sortDir", "desc"); }
  };

  const TableHeader = ({ showActions }) => (
    <TableHead>
      <TableRow>
        <TableCell>
          <TableSortLabel active={filters.sortBy === "date"}
            direction={filters.sortBy === "date" ? filters.sortDir : "desc"}
            onClick={() => handleSort("date")}>Date</TableSortLabel>
        </TableCell>
        <TableCell>Description</TableCell>
        <TableCell>Category</TableCell>
        <TableCell>Type</TableCell>
        <TableCell align="right">
          <TableSortLabel active={filters.sortBy === "amount"}
            direction={filters.sortBy === "amount" ? filters.sortDir : "desc"}
            onClick={() => handleSort("amount")}>Amount</TableSortLabel>
        </TableCell>
        {showActions && <TableCell align="center">Actions</TableCell>}
      </TableRow>
    </TableHead>
  );

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 3, flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>Transactions</Typography>
          <Typography variant="subtitle2" color="text.secondary">
            {rows.length} records found
            {apiLoading && <CircularProgress size={12} sx={{ ml: 1, verticalAlign: "middle" }} />}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          {/* Export buttons */}
          <ButtonGroup variant="outlined" size="small">
            <Tooltip title="Export CSV">
              <Button startIcon={<DownloadIcon />} onClick={handleExportCSV}>CSV</Button>
            </Tooltip>
            <Tooltip title="Export JSON">
              <Button onClick={handleExportJSON}>JSON</Button>
            </Tooltip>
          </ButtonGroup>
          {role === "admin" && (
            <Button variant="contained" startIcon={<AddIcon />}
              onClick={() => { setEditTx(null); setDialogOpen(true); }}>
              Add Transaction
            </Button>
          )}
        </Box>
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
            <TextField placeholder="Search..." size="small" value={filters.search}
              onChange={(e) => setFilter("search", e.target.value)}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> }}
              sx={{ minWidth: 180 }} />

            <FormControl size="small" sx={{ minWidth: 110 }}>
              <InputLabel>Type</InputLabel>
              <Select value={filters.type} onChange={(e) => setFilter("type", e.target.value)} label="Type">
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="income">Income</MenuItem>
                <MenuItem value="expense">Expense</MenuItem>
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 145 }}>
              <InputLabel>Category</InputLabel>
              <Select value={filters.category} onChange={(e) => setFilter("category", e.target.value)} label="Category">
                <MenuItem value="all">All Categories</MenuItem>
                {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
              </Select>
            </FormControl>

            {/* Date range */}
            <TextField label="From" type="date" size="small" value={filters.dateFrom}
              onChange={(e) => setFilter("dateFrom", e.target.value)}
              InputLabelProps={{ shrink: true }} sx={{ width: 145 }} />
            <TextField label="To" type="date" size="small" value={filters.dateTo}
              onChange={(e) => setFilter("dateTo", e.target.value)}
              InputLabelProps={{ shrink: true }} sx={{ width: 145 }} />

            {/* Group by */}
            <FormControl size="small" sx={{ minWidth: 130 }}>
              <InputLabel>Group By</InputLabel>
              <Select value={filters.groupBy} onChange={(e) => setFilter("groupBy", e.target.value)} label="Group By">
                <MenuItem value="none">No Grouping</MenuItem>
                <MenuItem value="category">Category</MenuItem>
                <MenuItem value="month">Month</MenuItem>
                <MenuItem value="type">Type</MenuItem>
              </Select>
            </FormControl>

            <Tooltip title="Reset all filters">
              <IconButton onClick={resetFilters} size="small"><FilterListOffIcon fontSize="small" /></IconButton>
            </Tooltip>
          </Box>
        </CardContent>
      </Card>

      {/* Table — flat or grouped */}
      {!isGrouped ? (
        <Card>
          <TableContainer>
            <Table size="small">
              <TableHeader showActions={role === "admin"} />
              <TableBody>
                {rows.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                      <Typography color="text.secondary">No transactions match your filters.</Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  rows.map((tx, i) => (
                    <TxRow key={tx.id} tx={tx} role={role} index={i}
                      onEdit={(tx) => { setEditTx(tx); setDialogOpen(true); }}
                      onDelete={handleDelete} />
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {Object.entries(grouped).map(([group, txs]) => {
            const groupTotal = txs.reduce((s, tx) => s + (tx.type === "income" ? tx.amount : -tx.amount), 0);
            return (
              <Accordion key={group} defaultExpanded
                sx={{ bgcolor: "background.paper", border: "1px solid", borderColor: "divider", borderRadius: "14px !important", "&:before": { display: "none" } }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%", pr: 2, alignItems: "center" }}>
                    <Typography fontWeight={700} sx={{ textTransform: "capitalize" }}>
                      {filters.groupBy === "month" ? dayjs(group).format("MMMM YYYY") : group}
                      <Chip label={`${txs.length} txns`} size="small" sx={{ ml: 1, fontSize: "0.65rem" }} />
                    </Typography>
                    <Typography fontWeight={700} sx={{ color: groupTotal >= 0 ? "#00D9A3" : "#FF6B6B" }}>
                      {groupTotal >= 0 ? "+" : ""}{fmt(groupTotal)}
                    </Typography>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 0 }}>
                  <TableContainer>
                    <Table size="small">
                      <TableHeader showActions={role === "admin"} />
                      <TableBody>
                        {txs.map((tx, i) => (
                          <TxRow key={tx.id} tx={tx} role={role} index={i}
                            onEdit={(tx) => { setEditTx(tx); setDialogOpen(true); }}
                            onDelete={handleDelete} />
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </Box>
      )}

      <TransactionDialog open={dialogOpen} onClose={() => setDialogOpen(false)} editTx={editTx} />

      <Snackbar open={!!snackbar} autoHideDuration={2500} onClose={() => setSnackbar("")}
        message={snackbar} anchorOrigin={{ vertical: "bottom", horizontal: "center" }} />
    </Box>
  );
}
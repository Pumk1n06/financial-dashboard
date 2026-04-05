import { create } from "zustand";
import { persist } from "zustand/middleware";
import { INITIAL_TRANSACTIONS } from "./mockdata";

let nextId = 1000;

const DEFAULT_FILTERS = {
  search: "",
  type: "all",
  category: "all",
  sortBy: "date",
  sortDir: "desc",
  dateFrom: "",
  dateTo: "",
  groupBy: "none",
};

const useStore = create(
  persist(
    (set, get) => ({
      // Dark Mode
      darkMode: true,
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),

      // Role
      role: "viewer",
      setRole: (role) => set({ role }),

      // Active tab
      activeTab: "dashboard",
      setActiveTab: (tab) => set({ activeTab: tab }),

      // Mock API state
      apiLoading: false,
      apiError: null,

      // Transactions
      transactions: INITIAL_TRANSACTIONS,

      addTransaction: (tx) => {
        set({ apiLoading: true, apiError: null });
        setTimeout(() => {
          set((state) => ({
            apiLoading: false,
            transactions: [
              { ...tx, id: nextId++, amount: parseFloat(tx.amount) },
              ...state.transactions,
            ],
          }));
        }, 500);
      },

      updateTransaction: (id, updated) => {
        set({ apiLoading: true, apiError: null });
        setTimeout(() => {
          set((state) => ({
            apiLoading: false,
            transactions: state.transactions.map((tx) =>
              tx.id === id ? { ...tx, ...updated, amount: parseFloat(updated.amount) } : tx
            ),
          }));
        }, 400);
      },

      deleteTransaction: (id) => {
        set({ apiLoading: true, apiError: null });
        setTimeout(() => {
          set((state) => ({
            apiLoading: false,
            transactions: state.transactions.filter((tx) => tx.id !== id),
          }));
        }, 300);
      },

      // Filters
      filters: DEFAULT_FILTERS,

      setFilter: (key, value) =>
        set((state) => ({ filters: { ...state.filters, [key]: value } })),

      resetFilters: () => set({ filters: DEFAULT_FILTERS }),

      // Derived
      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        let list = [...transactions];
        if (filters.search)
          list = list.filter(
            (tx) =>
              tx.description.toLowerCase().includes(filters.search.toLowerCase()) ||
              tx.category.toLowerCase().includes(filters.search.toLowerCase())
          );
        if (filters.type !== "all") list = list.filter((tx) => tx.type === filters.type);
        if (filters.category !== "all") list = list.filter((tx) => tx.category === filters.category);
        if (filters.dateFrom) list = list.filter((tx) => tx.date >= filters.dateFrom);
        if (filters.dateTo) list = list.filter((tx) => tx.date <= filters.dateTo);
        list.sort((a, b) => {
          const dir = filters.sortDir === "asc" ? 1 : -1;
          if (filters.sortBy === "amount") return (a.amount - b.amount) * dir;
          return (new Date(a.date) - new Date(b.date)) * dir;
        });
        return list;
      },

      getGroupedTransactions: () => {
        const { filters, getFilteredTransactions } = get();
        const list = getFilteredTransactions();
        if (filters.groupBy === "none") return { ungrouped: list };
        return list.reduce((acc, tx) => {
          let key;
          if (filters.groupBy === "category") key = tx.category;
          else if (filters.groupBy === "month") key = tx.date.slice(0, 7);
          else if (filters.groupBy === "type") key = tx.type;
          else key = "all";
          if (!acc[key]) acc[key] = [];
          acc[key].push(tx);
          return acc;
        }, {});
      },

      getSummary: () => {
        const { transactions } = get();
        const income = transactions.filter((tx) => tx.type === "income").reduce((s, tx) => s + tx.amount, 0);
        const expenses = transactions.filter((tx) => tx.type === "expense").reduce((s, tx) => s + tx.amount, 0);
        return { income, expenses, balance: income - expenses };
      },
    }),
    {
      name: "fintrack-storage",
      partialize: (state) => ({
        transactions: state.transactions,
        darkMode: state.darkMode,
        role: state.role,
        filters: state.filters,
      }),
    }
  )
);

export default useStore;
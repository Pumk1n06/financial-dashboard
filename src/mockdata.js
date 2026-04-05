import dayjs from "dayjs";

export const CATEGORIES = [
  "Food & Dining", "Shopping", "Transport", "Entertainment",
  "Utilities", "Health", "Salary", "Freelance", "Investment", "Rent",
];

export const CATEGORY_COLORS = {
  "Food & Dining": "#FF6B6B",
  Shopping: "#4ECDC4",
  Transport: "#45B7D1",
  Entertainment: "#96CEB4",
  Utilities: "#FFEAA7",
  Health: "#DDA0DD",
  Salary: "#98D8C8",
  Freelance: "#F7DC6F",
  Investment: "#82E0AA",
  Rent: "#F1948A",
};

let idCounter = 1;
const mkTx = (date, desc, amount, category, type) => ({
  id: idCounter++, date, description: desc, amount, category, type,
});

export const INITIAL_TRANSACTIONS = [
  mkTx("2024-01-01", "Monthly Salary", 5000, "Salary", "income"),
  mkTx("2024-01-03", "Grocery Store", 85.5, "Food & Dining", "expense"),
  mkTx("2024-01-05", "Netflix Subscription", 15.99, "Entertainment", "expense"),
  mkTx("2024-01-07", "Bus Pass", 45, "Transport", "expense"),
  mkTx("2024-01-10", "Freelance Project", 800, "Freelance", "income"),
  mkTx("2024-01-12", "Restaurant Dinner", 62.3, "Food & Dining", "expense"),
  mkTx("2024-01-15", "Electricity Bill", 90, "Utilities", "expense"),
  mkTx("2024-01-18", "Amazon Purchase", 134.99, "Shopping", "expense"),
  mkTx("2024-01-20", "Gym Membership", 40, "Health", "expense"),
  mkTx("2024-01-22", "Apartment Rent", 1200, "Rent", "expense"),
  mkTx("2024-01-25", "Stock Dividend", 120, "Investment", "income"),
  mkTx("2024-01-28", "Coffee Shop", 12.5, "Food & Dining", "expense"),

  mkTx("2024-02-01", "Monthly Salary", 5000, "Salary", "income"),
  mkTx("2024-02-02", "Grocery Store", 91, "Food & Dining", "expense"),
  mkTx("2024-02-05", "Netflix Subscription", 15.99, "Entertainment", "expense"),
  mkTx("2024-02-07", "Uber Ride", 23.5, "Transport", "expense"),
  mkTx("2024-02-10", "Doctor Visit", 75, "Health", "expense"),
  mkTx("2024-02-12", "Freelance Project", 950, "Freelance", "income"),
  mkTx("2024-02-14", "Valentine's Dinner", 110, "Food & Dining", "expense"),
  mkTx("2024-02-15", "Internet Bill", 55, "Utilities", "expense"),
  mkTx("2024-02-18", "Clothing Store", 189, "Shopping", "expense"),
  mkTx("2024-02-22", "Apartment Rent", 1200, "Rent", "expense"),
  mkTx("2024-02-25", "Stock Dividend", 120, "Investment", "income"),
  mkTx("2024-02-27", "Movie Tickets", 28, "Entertainment", "expense"),

  mkTx("2024-03-01", "Monthly Salary", 5200, "Salary", "income"),
  mkTx("2024-03-03", "Grocery Store", 77.4, "Food & Dining", "expense"),
  mkTx("2024-03-05", "Netflix Subscription", 15.99, "Entertainment", "expense"),
  mkTx("2024-03-08", "Bus Pass", 45, "Transport", "expense"),
  mkTx("2024-03-10", "Freelance Project", 1100, "Freelance", "income"),
  mkTx("2024-03-12", "Restaurant Lunch", 38, "Food & Dining", "expense"),
  mkTx("2024-03-15", "Electricity Bill", 88, "Utilities", "expense"),
  mkTx("2024-03-17", "Bookstore", 52, "Shopping", "expense"),
  mkTx("2024-03-20", "Pharmacy", 35, "Health", "expense"),
  mkTx("2024-03-22", "Apartment Rent", 1200, "Rent", "expense"),
  mkTx("2024-03-25", "Stock Dividend", 120, "Investment", "income"),
  mkTx("2024-03-28", "Coffee & Snacks", 18.5, "Food & Dining", "expense"),

  mkTx("2024-04-01", "Monthly Salary", 5200, "Salary", "income"),
  mkTx("2024-04-02", "Grocery Store", 95, "Food & Dining", "expense"),
  mkTx("2024-04-04", "Streaming Services", 35, "Entertainment", "expense"),
  mkTx("2024-04-06", "Uber Ride", 18, "Transport", "expense"),
  mkTx("2024-04-08", "Freelance Project", 600, "Freelance", "income"),
  mkTx("2024-04-10", "Lunch Out", 22, "Food & Dining", "expense"),
  mkTx("2024-04-12", "Water Bill", 30, "Utilities", "expense"),
  mkTx("2024-04-15", "Online Shopping", 210, "Shopping", "expense"),
  mkTx("2024-04-18", "Gym Membership", 40, "Health", "expense"),
  mkTx("2024-04-22", "Apartment Rent", 1200, "Rent", "expense"),
];

export const computeMonthlyData = (transactions) => {
  const months = {};
  transactions.forEach((tx) => {
    const month = dayjs(tx.date).format("MMM YYYY");
    if (!months[month]) months[month] = { month, income: 0, expenses: 0 };
    if (tx.type === "income") months[month].income += tx.amount;
    else months[month].expenses += tx.amount;
  });
  return Object.values(months).map((m) => ({ ...m, balance: m.income - m.expenses }));
};

export const computeCategoryBreakdown = (transactions) => {
  const cats = {};
  transactions
    .filter((tx) => tx.type === "expense")
    .forEach((tx) => { cats[tx.category] = (cats[tx.category] || 0) + tx.amount; });
  return Object.entries(cats)
    .map(([name, value]) => ({ name, value: +value.toFixed(2) }))
    .sort((a, b) => b.value - a.value);
};
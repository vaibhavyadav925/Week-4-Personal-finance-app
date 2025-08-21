import type { User, Wallet, Goal, Investment, Transaction } from "@/types/finance"

export const mockUser: User = {
  id: "1",
  username: "johndoe",
  email: "john@example.com",
  role: "user",
  createdAt: new Date("2024-01-01"),
}

export const mockWallets: Wallet[] = [
  {
    id: "1",
    userId: "1",
    name: "Main Checking",
    type: "checking",
    balance: 5420.5,
    currency: "USD",
    color: "#3B82F6",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "2",
    userId: "1",
    name: "Emergency Savings",
    type: "savings",
    balance: 12500.0,
    currency: "USD",
    color: "#10B981",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "3",
    userId: "1",
    name: "Credit Card",
    type: "credit",
    balance: -1250.75,
    currency: "USD",
    color: "#EF4444",
    createdAt: new Date("2024-01-01"),
  },
]

export const mockGoals: Goal[] = [
  {
    id: "1",
    userId: "1",
    title: "Emergency Fund",
    description: "6 months of expenses",
    targetAmount: 15000,
    currentAmount: 12500,
    targetDate: new Date("2024-12-31"),
    category: "emergency",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "2",
    userId: "1",
    title: "Vacation to Japan",
    description: "Two week trip to Tokyo and Kyoto",
    targetAmount: 8000,
    currentAmount: 3200,
    targetDate: new Date("2024-08-15"),
    category: "vacation",
    createdAt: new Date("2024-02-01"),
  },
]

export const mockInvestments: Investment[] = [
  {
    id: "1",
    userId: "1",
    symbol: "AAPL",
    name: "Apple Inc.",
    shares: 10,
    purchasePrice: 150.0,
    currentPrice: 175.5,
    type: "stock",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    userId: "1",
    symbol: "VTI",
    name: "Vanguard Total Stock Market ETF",
    shares: 25,
    purchasePrice: 220.0,
    currentPrice: 235.75,
    type: "etf",
    createdAt: new Date("2024-02-01"),
  },
]

export const mockTransactions: Transaction[] = [
  {
    id: "1",
    walletId: "1",
    amount: 3200.0,
    description: "Salary Deposit",
    category: "Income",
    type: "income",
    date: new Date("2024-03-01"),
  },
  {
    id: "2",
    walletId: "1",
    amount: -85.5,
    description: "Grocery Shopping",
    category: "Food",
    type: "expense",
    date: new Date("2024-03-02"),
  },
  {
    id: "3",
    walletId: "1",
    amount: -1200.0,
    description: "Rent Payment",
    category: "Housing",
    type: "expense",
    date: new Date("2024-03-01"),
  },
]

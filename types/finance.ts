export interface User {
  id: string
  username: string
  email: string
  role: "user" | "admin"
  createdAt: Date
}

export interface Wallet {
  id: string
  userId: string
  name: string
  type: "checking" | "savings" | "credit" | "investment"
  balance: number
  currency: string
  color: string
  createdAt: Date
}

export interface Goal {
  id: string
  userId: string
  title: string
  description: string
  targetAmount: number
  currentAmount: number
  targetDate: Date
  category: "emergency" | "vacation" | "house" | "car" | "education" | "other"
  createdAt: Date
}

export interface Investment {
  id: string
  userId: string
  symbol: string
  name: string
  shares: number
  purchasePrice: number
  currentPrice: number
  type: "stock" | "etf" | "crypto" | "bond"
  createdAt: Date
}

export interface Transaction {
  id: string
  walletId: string
  amount: number
  description: string
  category: string
  type: "income" | "expense" | "transfer"
  date: Date
}

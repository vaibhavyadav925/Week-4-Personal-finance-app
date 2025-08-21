"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { Wallet, Goal, Investment, Transaction } from "@/types/finance"

interface FinancialSummaryProps {
  wallets: Wallet[]
  goals: Goal[]
  investments: Investment[]
  transactions: Transaction[]
}

export function FinancialSummary({ wallets, goals, investments, transactions }: FinancialSummaryProps) {
  const totalBalance = wallets.reduce((sum, wallet) => sum + wallet.balance, 0)
  const totalGoalsTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0)
  const totalGoalsProgress = goals.reduce((sum, goal) => sum + goal.currentAmount, 0)
  const totalInvestments = investments.reduce((sum, inv) => sum + inv.shares * inv.currentPrice, 0)
  const totalInvestmentCost = investments.reduce((sum, inv) => sum + inv.shares * inv.purchasePrice, 0)
  const investmentGainLoss = totalInvestments - totalInvestmentCost

  const netWorth = totalBalance + totalInvestments
  const goalsProgress = totalGoalsTarget > 0 ? (totalGoalsProgress / totalGoalsTarget) * 100 : 0

  // Calculate monthly income and expenses from recent transactions
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()
  const monthlyTransactions = transactions.filter((t) => {
    const transactionDate = new Date(t.date)
    return transactionDate.getMonth() === currentMonth && transactionDate.getFullYear() === currentYear
  })

  const monthlyIncome = monthlyTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Math.abs(t.amount), 0)

  const monthlyExpenses = monthlyTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Math.abs(t.amount), 0)

  const monthlySavings = monthlyIncome - monthlyExpenses

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Net Worth Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="text-blue-900 dark:text-blue-100">Net Worth</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold text-blue-900 dark:text-blue-100 mb-2">{formatCurrency(netWorth)}</p>
          <div className="flex gap-4 text-sm">
            <span className="text-blue-700 dark:text-blue-300">Cash: {formatCurrency(totalBalance)}</span>
            <span className="text-blue-700 dark:text-blue-300">Investments: {formatCurrency(totalInvestments)}</span>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Income</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{formatCurrency(monthlyIncome)}</p>
            <p className="text-xs text-muted-foreground mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">{formatCurrency(monthlyExpenses)}</p>
            <p className="text-xs text-muted-foreground mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Savings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-bold ${monthlySavings >= 0 ? "text-green-600" : "text-red-600"}`}>
              {formatCurrency(monthlySavings)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">This month</p>
          </CardContent>
        </Card>
      </div>

      {/* Goals and Investment Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Goals Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Overall Progress</span>
                <span className="font-medium">{Math.round(goalsProgress)}%</span>
              </div>
              <Progress value={goalsProgress} className="h-2" />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{formatCurrency(totalGoalsProgress)}</span>
                <span className="font-medium">{formatCurrency(totalGoalsTarget)}</span>
              </div>
            </div>
            <div className="text-center text-sm text-muted-foreground">
              {goals.length} active goal{goals.length !== 1 ? "s" : ""}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Investment Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Portfolio Value</p>
                <p className="text-2xl font-bold">{formatCurrency(totalInvestments)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Total Gain/Loss</p>
                <p className={`text-xl font-bold ${investmentGainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {investmentGainLoss >= 0 ? "+" : ""}
                  {formatCurrency(investmentGainLoss)}
                </p>
                <p className={`text-sm ${investmentGainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                  ({investmentGainLoss >= 0 ? "+" : ""}
                  {totalInvestmentCost > 0 ? ((investmentGainLoss / totalInvestmentCost) * 100).toFixed(2) : "0.00"}%)
                </p>
              </div>
            </div>
            <div className="text-center text-sm text-muted-foreground">
              {investments.length} investment{investments.length !== 1 ? "s" : ""} tracked
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

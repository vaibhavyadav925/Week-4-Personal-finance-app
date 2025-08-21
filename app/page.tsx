"use client"

import { useState } from "react"
import { LoginForm } from "@/components/auth/login-form"
import { WalletCard } from "@/components/dashboard/wallet-card"
import { GoalCard } from "@/components/goals/goal-card"
import { InvestmentCard } from "@/components/investments/investment-card"
import { FinancialSummary } from "@/components/overview/financial-summary"
import { RecentActivity } from "@/components/overview/recent-activity"
import { AccountBreakdown } from "@/components/overview/account-breakdown"
import { AddWalletDialog } from "@/components/wallet/add-wallet-dialog"
import { AddGoalDialog } from "@/components/goals/add-goal-dialog"
import { AddInvestmentDialog } from "@/components/investments/add-investment-dialog"
import { WalletDetailsDialog } from "@/components/wallet/wallet-details-dialog"
import { GoalDetailsDialog } from "@/components/goals/goal-details-dialog"
import { InvestmentDetailsDialog } from "@/components/investments/investment-details-dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockUser, mockWallets, mockGoals, mockInvestments, mockTransactions } from "@/lib/mock-data"
import type { Wallet, Transaction, Goal, Investment } from "@/types/finance"

export default function HomePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(mockUser)
  const [wallets, setWallets] = useState<Wallet[]>(mockWallets)
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions)
  const [goals, setGoals] = useState<Goal[]>(mockGoals)
  const [investments, setInvestments] = useState<Investment[]>(mockInvestments)
  const [selectedWallet, setSelectedWallet] = useState<Wallet | null>(null)
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null)
  const [selectedInvestment, setSelectedInvestment] = useState<Investment | null>(null)
  const [walletDialogOpen, setWalletDialogOpen] = useState(false)
  const [goalDialogOpen, setGoalDialogOpen] = useState(false)
  const [investmentDialogOpen, setInvestmentDialogOpen] = useState(false)

  const handleLogin = (email: string, password: string) => {
    // Mock authentication - in real app, this would validate credentials
    setIsAuthenticated(true)
    setUser({ ...mockUser, email })
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
  }

  const handleAddWallet = (newWalletData: Omit<Wallet, "id" | "userId" | "createdAt">) => {
    const newWallet: Wallet = {
      ...newWalletData,
      id: (wallets.length + 1).toString(),
      userId: user.id,
      createdAt: new Date(),
    }
    setWallets([...wallets, newWallet])
  }

  const handleAddGoal = (newGoalData: Omit<Goal, "id" | "userId" | "createdAt">) => {
    const newGoal: Goal = {
      ...newGoalData,
      id: (goals.length + 1).toString(),
      userId: user.id,
      createdAt: new Date(),
    }
    setGoals([...goals, newGoal])
  }

  const handleAddInvestment = (newInvestmentData: Omit<Investment, "id" | "userId" | "createdAt">) => {
    const newInvestment: Investment = {
      ...newInvestmentData,
      id: (investments.length + 1).toString(),
      userId: user.id,
      createdAt: new Date(),
    }
    setInvestments([...investments, newInvestment])
  }

  const handleAddTransaction = (newTransactionData: Omit<Transaction, "id">) => {
    const newTransaction: Transaction = {
      ...newTransactionData,
      id: (transactions.length + 1).toString(),
    }

    // Update wallet balance
    setWallets(
      wallets.map((wallet) =>
        wallet.id === newTransactionData.walletId
          ? { ...wallet, balance: wallet.balance + newTransactionData.amount }
          : wallet,
      ),
    )

    setTransactions([newTransaction, ...transactions])
  }

  const handleUpdateGoal = (goalId: string, contributionAmount: number) => {
    setGoals(
      goals.map((goal) =>
        goal.id === goalId ? { ...goal, currentAmount: goal.currentAmount + contributionAmount } : goal,
      ),
    )
  }

  const handleUpdateInvestmentPrice = (investmentId: string, newPrice: number) => {
    setInvestments(
      investments.map((investment) =>
        investment.id === investmentId ? { ...investment, currentPrice: newPrice } : investment,
      ),
    )
  }

  const handleUpdateInvestmentShares = (investmentId: string, additionalShares: number, pricePerShare: number) => {
    setInvestments(
      investments.map((investment) => {
        if (investment.id === investmentId) {
          const newTotalShares = investment.shares + additionalShares
          const newTotalCost = investment.shares * investment.purchasePrice + additionalShares * pricePerShare
          const newAveragePurchasePrice = newTotalCost / newTotalShares

          return {
            ...investment,
            shares: newTotalShares,
            purchasePrice: newAveragePurchasePrice,
            currentPrice: pricePerShare, // Update current price to the latest purchase price
          }
        }
        return investment
      }),
    )
  }

  const handleWalletClick = (wallet: Wallet) => {
    setSelectedWallet(wallet)
    setWalletDialogOpen(true)
  }

  const handleGoalClick = (goal: Goal) => {
    setSelectedGoal(goal)
    setGoalDialogOpen(true)
  }

  const handleInvestmentClick = (investment: Investment) => {
    setSelectedInvestment(investment)
    setInvestmentDialogOpen(true)
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <LoginForm onLogin={handleLogin} />
      </div>
    )
  }

  const totalBalance = wallets.reduce((sum, wallet) => sum + wallet.balance, 0)
  const totalGoals = goals.reduce((sum, goal) => sum + goal.targetAmount, 0)
  const totalGoalsProgress = goals.reduce((sum, goal) => sum + goal.currentAmount, 0)
  const totalInvestments = investments.reduce((sum, inv) => sum + inv.shares * inv.currentPrice, 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Personal Finance</h1>
            <p className="text-sm text-muted-foreground">Welcome back, {user.username}</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Sign Out
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="wallets">Wallets</TabsTrigger>
            <TabsTrigger value="goals">Goals</TabsTrigger>
            <TabsTrigger value="investments">Investments</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <FinancialSummary wallets={wallets} goals={goals} investments={investments} transactions={transactions} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RecentActivity transactions={transactions} wallets={wallets} />
              <AccountBreakdown wallets={wallets} />
            </div>
          </TabsContent>

          <TabsContent value="wallets" className="space-y-6">
            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Balance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">
                    ${totalBalance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Across all accounts</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Goals Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">
                    ${totalGoalsProgress.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">of ${totalGoals.toLocaleString("en-US")} target</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Investments</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">
                    ${totalInvestments.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Portfolio value</p>
                </CardContent>
              </Card>
            </div>

            {/* Wallets Section */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-foreground">Your Wallets</h2>
                <AddWalletDialog onAddWallet={handleAddWallet} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {wallets.map((wallet) => (
                  <WalletCard key={wallet.id} wallet={wallet} onClick={() => handleWalletClick(wallet)} />
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="goals" className="space-y-6">
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-foreground">Your Goals</h2>
                <AddGoalDialog onAddGoal={handleAddGoal} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {goals.map((goal) => (
                  <GoalCard key={goal.id} goal={goal} onClick={() => handleGoalClick(goal)} />
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="investments" className="space-y-6">
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-foreground">Your Investments</h2>
                <AddInvestmentDialog onAddInvestment={handleAddInvestment} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {investments.map((investment) => (
                  <InvestmentCard
                    key={investment.id}
                    investment={investment}
                    onClick={() => handleInvestmentClick(investment)}
                  />
                ))}
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </main>

      <WalletDetailsDialog
        wallet={selectedWallet}
        transactions={transactions}
        open={walletDialogOpen}
        onOpenChange={setWalletDialogOpen}
        onAddTransaction={handleAddTransaction}
      />

      <GoalDetailsDialog
        goal={selectedGoal}
        open={goalDialogOpen}
        onOpenChange={setGoalDialogOpen}
        onUpdateGoal={handleUpdateGoal}
      />

      <InvestmentDetailsDialog
        investment={selectedInvestment}
        open={investmentDialogOpen}
        onOpenChange={setInvestmentDialogOpen}
        onUpdatePrice={handleUpdateInvestmentPrice}
        onUpdateShares={handleUpdateInvestmentShares}
      />
    </div>
  )
}

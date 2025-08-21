"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Goal } from "@/types/finance"

interface GoalDetailsDialogProps {
  goal: Goal | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpdateGoal: (goalId: string, amount: number) => void
}

export function GoalDetailsDialog({ goal, open, onOpenChange, onUpdateGoal }: GoalDetailsDialogProps) {
  const [contributionAmount, setContributionAmount] = useState("")

  if (!goal) return null

  const progress = (goal.currentAmount / goal.targetAmount) * 100
  const remaining = goal.targetAmount - goal.currentAmount
  const daysLeft = Math.ceil((goal.targetDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const getCategoryEmoji = (category: string) => {
    const emojis = {
      emergency: "🚨",
      vacation: "✈️",
      house: "🏠",
      car: "🚗",
      education: "🎓",
      other: "🎯",
    }
    return emojis[category as keyof typeof emojis] || "🎯"
  }

  const handleContribution = (e: React.FormEvent) => {
    e.preventDefault()
    const amount = Number.parseFloat(contributionAmount)
    if (amount > 0) {
      onUpdateGoal(goal.id, amount)
      setContributionAmount("")
    }
  }

  const suggestedMonthlyAmount = remaining / Math.max(1, Math.ceil(daysLeft / 30))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span>{getCategoryEmoji(goal.category)}</span>
            {goal.title}
          </DialogTitle>
          <DialogDescription>{goal.description}</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="contribute">Contribute</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-3" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{formatCurrency(goal.currentAmount)}</span>
                  <span className="font-medium">{formatCurrency(goal.targetAmount)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">Remaining</p>
                  <p className="text-xl font-bold">{formatCurrency(remaining)}</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">Days Left</p>
                  <p className={`text-xl font-bold ${daysLeft < 30 ? "text-orange-600" : ""}`}>
                    {daysLeft > 0 ? daysLeft : "Overdue"}
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">Suggested Monthly Savings</p>
                <p className="text-lg font-bold text-blue-900 dark:text-blue-100">
                  {formatCurrency(suggestedMonthlyAmount)}
                </p>
              </div>

              <div className="text-center text-sm text-muted-foreground">
                Target Date: {goal.targetDate.toLocaleDateString()}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="contribute" className="space-y-4">
            <form onSubmit={handleContribution} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="contribution">Contribution Amount</Label>
                <Input
                  id="contribution"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={contributionAmount}
                  onChange={(e) => setContributionAmount(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                Add Contribution
              </Button>
            </form>

            <div className="space-y-2">
              <p className="text-sm font-medium">Quick Amounts</p>
              <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" size="sm" onClick={() => setContributionAmount("50")} className="text-xs">
                  $50
                </Button>
                <Button variant="outline" size="sm" onClick={() => setContributionAmount("100")} className="text-xs">
                  $100
                </Button>
                <Button variant="outline" size="sm" onClick={() => setContributionAmount("250")} className="text-xs">
                  $250
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}

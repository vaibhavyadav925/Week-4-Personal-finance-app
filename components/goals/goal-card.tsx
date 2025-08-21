"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { Goal } from "@/types/finance"

interface GoalCardProps {
  goal: Goal
  onClick?: () => void
}

export function GoalCard({ goal, onClick }: GoalCardProps) {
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

  return (
    <Card
      className={`relative overflow-hidden ${onClick ? "cursor-pointer hover:shadow-md transition-shadow" : ""}`}
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <span>{getCategoryEmoji(goal.category)}</span>
          {goal.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{formatCurrency(goal.currentAmount)}</span>
            <span className="font-medium">{formatCurrency(goal.targetAmount)}</span>
          </div>
        </div>

        <div className="flex justify-between items-center text-sm">
          <div>
            <p className="text-muted-foreground">Remaining</p>
            <p className="font-semibold text-foreground">{formatCurrency(remaining)}</p>
          </div>
          <div className="text-right">
            <p className="text-muted-foreground">Days left</p>
            <p className={`font-semibold ${daysLeft < 30 ? "text-orange-600" : "text-foreground"}`}>
              {daysLeft > 0 ? daysLeft : "Overdue"}
            </p>
          </div>
        </div>

        {progress >= 100 && (
          <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-3">
            <p className="text-green-800 dark:text-green-200 text-sm font-medium">🎉 Goal completed!</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Investment } from "@/types/finance"

interface InvestmentCardProps {
  investment: Investment
  onClick?: () => void
}

export function InvestmentCard({ investment, onClick }: InvestmentCardProps) {
  const totalValue = investment.shares * investment.currentPrice
  const totalCost = investment.shares * investment.purchasePrice
  const gainLoss = totalValue - totalCost
  const gainLossPercentage = (gainLoss / totalCost) * 100

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const getTypeEmoji = (type: string) => {
    const emojis = {
      stock: "📈",
      etf: "📊",
      crypto: "₿",
      bond: "🏦",
    }
    return emojis[type as keyof typeof emojis] || "📈"
  }

  return (
    <Card
      className={`relative overflow-hidden ${onClick ? "cursor-pointer hover:shadow-md transition-shadow" : ""}`}
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>{getTypeEmoji(investment.type)}</span>
            <div>
              <p className="font-bold text-base">{investment.symbol}</p>
              <p className="text-xs text-muted-foreground font-normal">{investment.name}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Current</p>
            <p className="font-semibold">{formatCurrency(investment.currentPrice)}</p>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-muted-foreground">Shares</p>
            <p className="font-semibold">{investment.shares}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total Value</p>
            <p className="font-bold text-lg">{formatCurrency(totalValue)}</p>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-muted-foreground">Purchase Price</p>
            <p className="font-medium">{formatCurrency(investment.purchasePrice)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Gain/Loss</p>
            <p className={`font-semibold ${gainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
              {gainLoss >= 0 ? "+" : ""}
              {formatCurrency(gainLoss)}
            </p>
            <p className={`text-xs ${gainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
              ({gainLoss >= 0 ? "+" : ""}
              {gainLossPercentage.toFixed(2)}%)
            </p>
          </div>
        </div>

        <div className="pt-2 border-t">
          <p className="text-xs text-muted-foreground">Purchased: {investment.createdAt.toLocaleDateString()}</p>
        </div>
      </CardContent>
    </Card>
  )
}

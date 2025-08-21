"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Wallet } from "@/types/finance"

interface AccountBreakdownProps {
  wallets: Wallet[]
}

export function AccountBreakdown({ wallets }: AccountBreakdownProps) {
  const totalBalance = wallets.reduce((sum, wallet) => sum + wallet.balance, 0)

  const accountTypes = wallets.reduce(
    (acc, wallet) => {
      if (!acc[wallet.type]) {
        acc[wallet.type] = { balance: 0, count: 0 }
      }
      acc[wallet.type].balance += wallet.balance
      acc[wallet.type].count += 1
      return acc
    },
    {} as Record<string, { balance: number; count: number }>,
  )

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const getTypeIcon = (type: string) => {
    const icons = {
      checking: "🏦",
      savings: "💰",
      credit: "💳",
      investment: "📈",
    }
    return icons[type as keyof typeof icons] || "💼"
  }

  const getTypeColor = (type: string) => {
    const colors = {
      checking: "text-blue-600",
      savings: "text-green-600",
      credit: "text-red-600",
      investment: "text-purple-600",
    }
    return colors[type as keyof typeof colors] || "text-gray-600"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Account Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {Object.entries(accountTypes).map(([type, data]) => {
            const percentage = totalBalance !== 0 ? (Math.abs(data.balance) / Math.abs(totalBalance)) * 100 : 0
            return (
              <div key={type} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-lg">{getTypeIcon(type)}</span>
                  <div>
                    <p className="font-medium capitalize">{type}</p>
                    <p className="text-sm text-muted-foreground">
                      {data.count} account{data.count !== 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${getTypeColor(type)}`}>{formatCurrency(data.balance)}</p>
                  <p className="text-sm text-muted-foreground">{percentage.toFixed(1)}%</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

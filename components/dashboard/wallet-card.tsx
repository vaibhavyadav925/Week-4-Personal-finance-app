"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Wallet } from "@/types/finance"

interface WalletCardProps {
  wallet: Wallet
  onClick?: () => void
}

export function WalletCard({ wallet, onClick }: WalletCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: wallet.currency,
    }).format(amount)
  }

  const isNegative = wallet.balance < 0

  return (
    <Card
      className={`relative overflow-hidden ${onClick ? "cursor-pointer hover:shadow-md transition-shadow" : ""}`}
      onClick={onClick}
    >
      <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: wallet.color }} />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{wallet.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-2xl font-bold ${isNegative ? "text-destructive" : "text-foreground"}`}>
              {formatCurrency(Math.abs(wallet.balance))}
            </p>
            <p className="text-xs text-muted-foreground capitalize">
              {wallet.type} {isNegative && "(Credit)"}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

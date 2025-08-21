"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Investment } from "@/types/finance"

interface InvestmentDetailsDialogProps {
  investment: Investment | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpdatePrice: (investmentId: string, newPrice: number) => void
  onUpdateShares: (investmentId: string, additionalShares: number, pricePerShare: number) => void
}

export function InvestmentDetailsDialog({
  investment,
  open,
  onOpenChange,
  onUpdatePrice,
  onUpdateShares,
}: InvestmentDetailsDialogProps) {
  const [newPrice, setNewPrice] = useState("")
  const [additionalShares, setAdditionalShares] = useState("")
  const [sharePrice, setSharePrice] = useState("")

  if (!investment) return null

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

  const handleUpdatePrice = (e: React.FormEvent) => {
    e.preventDefault()
    const price = Number.parseFloat(newPrice)
    if (price > 0) {
      onUpdatePrice(investment.id, price)
      setNewPrice("")
    }
  }

  const handleBuyShares = (e: React.FormEvent) => {
    e.preventDefault()
    const shares = Number.parseFloat(additionalShares)
    const price = Number.parseFloat(sharePrice)
    if (shares > 0 && price > 0) {
      onUpdateShares(investment.id, shares, price)
      setAdditionalShares("")
      setSharePrice("")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span>{getTypeEmoji(investment.type)}</span>
            {investment.symbol}
          </DialogTitle>
          <DialogDescription>{investment.name}</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="update">Update Price</TabsTrigger>
            <TabsTrigger value="buy">Buy More</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm text-muted-foreground">Current Price</p>
                <p className="text-xl font-bold">{formatCurrency(investment.currentPrice)}</p>
              </div>
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm text-muted-foreground">Shares Owned</p>
                <p className="text-xl font-bold">{investment.shares}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-2xl font-bold">{formatCurrency(totalValue)}</p>
              </div>
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm text-muted-foreground">Total Cost</p>
                <p className="text-xl font-bold">{formatCurrency(totalCost)}</p>
              </div>
            </div>

            <div
              className={`rounded-lg p-4 ${gainLoss >= 0 ? "bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800" : "bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800"}`}
            >
              <p
                className={`text-sm font-medium ${gainLoss >= 0 ? "text-green-800 dark:text-green-200" : "text-red-800 dark:text-red-200"}`}
              >
                {gainLoss >= 0 ? "Total Gain" : "Total Loss"}
              </p>
              <p
                className={`text-2xl font-bold ${gainLoss >= 0 ? "text-green-900 dark:text-green-100" : "text-red-900 dark:text-red-100"}`}
              >
                {gainLoss >= 0 ? "+" : ""}
                {formatCurrency(gainLoss)}
              </p>
              <p
                className={`text-sm ${gainLoss >= 0 ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300"}`}
              >
                ({gainLoss >= 0 ? "+" : ""}
                {gainLossPercentage.toFixed(2)}%)
              </p>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              Purchased: {investment.createdAt.toLocaleDateString()} at {formatCurrency(investment.purchasePrice)}
            </div>
          </TabsContent>

          <TabsContent value="update" className="space-y-4">
            <form onSubmit={handleUpdatePrice} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="new-price">New Current Price</Label>
                <Input
                  id="new-price"
                  type="number"
                  step="0.01"
                  placeholder={investment.currentPrice.toString()}
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                Update Price
              </Button>
            </form>

            <div className="text-center text-sm text-muted-foreground">
              Current price: {formatCurrency(investment.currentPrice)}
            </div>
          </TabsContent>

          <TabsContent value="buy" className="space-y-4">
            <form onSubmit={handleBuyShares} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="additional-shares">Additional Shares</Label>
                <Input
                  id="additional-shares"
                  type="number"
                  step="0.001"
                  placeholder="10"
                  value={additionalShares}
                  onChange={(e) => setAdditionalShares(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="share-price">Price per Share</Label>
                <Input
                  id="share-price"
                  type="number"
                  step="0.01"
                  placeholder={investment.currentPrice.toString()}
                  value={sharePrice}
                  onChange={(e) => setSharePrice(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                Buy More Shares
              </Button>
            </form>

            <div className="text-center text-sm text-muted-foreground">Currently own: {investment.shares} shares</div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}

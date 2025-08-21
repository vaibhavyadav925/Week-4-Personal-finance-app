"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { Investment } from "@/types/finance"

interface AddInvestmentDialogProps {
  onAddInvestment: (investment: Omit<Investment, "id" | "userId" | "createdAt">) => void
}

export function AddInvestmentDialog({ onAddInvestment }: AddInvestmentDialogProps) {
  const [open, setOpen] = useState(false)
  const [symbol, setSymbol] = useState("")
  const [name, setName] = useState("")
  const [shares, setShares] = useState("")
  const [purchasePrice, setPurchasePrice] = useState("")
  const [currentPrice, setCurrentPrice] = useState("")
  const [type, setType] = useState<"stock" | "etf" | "crypto" | "bond">("stock")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    onAddInvestment({
      symbol: symbol.toUpperCase(),
      name,
      shares: Number.parseFloat(shares) || 0,
      purchasePrice: Number.parseFloat(purchasePrice) || 0,
      currentPrice: Number.parseFloat(currentPrice) || Number.parseFloat(purchasePrice) || 0,
      type,
    })

    // Reset form
    setSymbol("")
    setName("")
    setShares("")
    setPurchasePrice("")
    setCurrentPrice("")
    setType("stock")
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Add Investment
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Investment</DialogTitle>
          <DialogDescription>Track a new investment in your portfolio</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="symbol">Symbol</Label>
            <Input
              id="symbol"
              placeholder="e.g., AAPL, BTC"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="e.g., Apple Inc."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Type</Label>
            <Select value={type} onValueChange={(value: any) => setType(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="stock">📈 Stock</SelectItem>
                <SelectItem value="etf">📊 ETF</SelectItem>
                <SelectItem value="crypto">₿ Cryptocurrency</SelectItem>
                <SelectItem value="bond">🏦 Bond</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="shares">Shares</Label>
              <Input
                id="shares"
                type="number"
                step="0.001"
                placeholder="10"
                value={shares}
                onChange={(e) => setShares(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="purchase-price">Purchase Price</Label>
              <Input
                id="purchase-price"
                type="number"
                step="0.01"
                placeholder="150.00"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="current-price">Current Price (optional)</Label>
            <Input
              id="current-price"
              type="number"
              step="0.01"
              placeholder="Leave empty to use purchase price"
              value={currentPrice}
              onChange={(e) => setCurrentPrice(e.target.value)}
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Add Investment
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

"use client"

import { useState } from "react"
import { mockEquityData } from "@/lib/mock-data"
import { TrendingUp, DollarSign, CheckCircle } from "lucide-react"

export default function EquityPage() {
  const [sortBy, setSortBy] = useState<"valuation" | "roi" | "name">("valuation")

  const sorted = [...mockEquityData].sort((a, b) => {
    if (sortBy === "valuation") return b.valuation - a.valuation
    if (sortBy === "roi") return b.roiProjection - a.roiProjection
    return a.company.localeCompare(b.company)
  })

  const totalValue = mockEquityData.reduce((sum, eq) => sum + eq.valuation, 0)
  const avgROI = mockEquityData.reduce((sum, eq) => sum + eq.roiProjection, 0) / mockEquityData.length

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Equity Portfolio Manager</h1>
        <p className="text-muted-foreground mt-2">Government stake tracking and portfolio analysis</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Portfolio Value</p>
              <p className="text-3xl font-bold text-foreground mt-2">₦{(totalValue / 1000000).toFixed(0)}M</p>
            </div>
            <DollarSign className="w-8 h-8 text-accent" />
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Avg ROI Projection</p>
              <p className="text-3xl font-bold text-accent mt-2">{avgROI.toFixed(0)}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-accent" />
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Companies</p>
              <p className="text-3xl font-bold text-foreground mt-2">{mockEquityData.length}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Sort Controls */}
      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setSortBy("valuation")}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
            sortBy === "valuation" ? "bg-accent text-accent-foreground" : "bg-muted text-foreground hover:bg-secondary"
          }`}
        >
          By Valuation
        </button>
        <button
          onClick={() => setSortBy("roi")}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
            sortBy === "roi" ? "bg-accent text-accent-foreground" : "bg-muted text-foreground hover:bg-secondary"
          }`}
        >
          By ROI
        </button>
        <button
          onClick={() => setSortBy("name")}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
            sortBy === "name" ? "bg-accent text-accent-foreground" : "bg-muted text-foreground hover:bg-secondary"
          }`}
        >
          By Name
        </button>
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sorted.map((equity) => (
          <div
            key={equity.id}
            className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-foreground">{equity.company}</h3>
                <p className="text-sm text-muted-foreground mt-1">{equity.founder}</p>
              </div>
              <span
                className={`px-3 py-1 rounded text-xs font-semibold ${
                  equity.stage === "Growth" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                }`}
              >
                {equity.stage}
              </span>
            </div>

            <div className="space-y-4">
              {/* Valuation */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-semibold text-muted-foreground uppercase">Valuation</span>
                  <span className="text-sm font-bold text-foreground">₦{(equity.valuation / 1000000).toFixed(1)}M</span>
                </div>
              </div>

              {/* Government Stake */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-muted-foreground uppercase">Government Stake</span>
                  <span className="text-sm font-bold text-accent">{equity.govtStake}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-accent h-full rounded-full" style={{ width: `${equity.govtStake}%` }} />
                </div>
              </div>

              {/* ROI Projection */}
              <div className="pt-2 border-t border-border">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-muted-foreground">ROI Projection</span>
                  <span className="text-lg font-bold text-accent">{equity.roiProjection}%</span>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <button className="w-full mt-4 px-4 py-2 border border-border text-foreground rounded font-medium text-sm hover:bg-muted transition">
              View Agreement
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

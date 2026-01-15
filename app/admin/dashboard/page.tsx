"use client"

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { DashboardCard } from "@/components/dashboard-card"
import { mockAnalytics } from "@/lib/mock-data"
import { TrendingUp, Users, DollarSign, Zap } from "lucide-react"

export default function DashboardPage() {
  const colors = ["#FB651E", "#4B5563", "#E8E8E8", "#FF8C42"]

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-2">Youth Tech-Equity Initiative - Real-time Program Metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <DashboardCard
          title="Total Beneficiaries"
          value={mockAnalytics.totalBeneficiaries}
          subtitle="Active participants in YTEI"
          icon={<Users className="w-8 h-8" />}
        />
        <DashboardCard
          title="Funds Released"
          value={`₦${(mockAnalytics.totalFundsReleased / 1000000).toFixed(1)}M`}
          subtitle={`of ₦${(mockAnalytics.totalFundsAllocated / 1000000).toFixed(0)}M allocated`}
          icon={<DollarSign className="w-8 h-8" />}
        />
        <DashboardCard
          title="Avg Skills Progress"
          value={`${mockAnalytics.avgSkillsProgress}%`}
          subtitle="Across all beneficiaries"
          icon={<Zap className="w-8 h-8" />}
        />
        <DashboardCard
          title="Portfolio Value"
          value={`₦${(mockAnalytics.portfolioValue / 1000000).toFixed(0)}M`}
          subtitle={`${mockAnalytics.roi}% projected ROI`}
          icon={<TrendingUp className="w-8 h-8" />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Fund Release Trend */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-bold mb-6 text-foreground">Fund Release Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockAnalytics.fundReleaseTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
                formatter={(value) => `₦${(value / 1000000).toFixed(1)}M`}
              />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="var(--accent)"
                strokeWidth={3}
                dot={{ fill: "var(--accent)", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Gender Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-bold mb-6 text-foreground">Beneficiary Demographics</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={mockAnalytics.demographics}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ label, value }) => `${label} (${value})`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {mockAnalytics.demographics.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value} beneficiaries`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Skills Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-bold mb-6 text-foreground">Skills Development Rates</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockAnalytics.skillsDistribution} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis type="number" stroke="var(--muted-foreground)" />
              <YAxis dataKey="skill" type="category" width={100} stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
                formatter={(value) => `${value}%`}
              />
              <Bar dataKey="percentage" fill="var(--accent)" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Location Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-bold mb-6 text-foreground">Geographic Distribution</h2>
          <div className="space-y-3">
            {mockAnalytics.locations.map((location) => (
              <div key={location.name} className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{location.name}</span>
                <div className="flex items-center gap-3">
                  <div className="w-48 bg-muted rounded-full h-2">
                    <div
                      className="bg-accent h-full rounded-full"
                      style={{ width: `${(location.count / mockAnalytics.totalBeneficiaries) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-foreground w-8">{location.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Compliance and Summary */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-lg font-bold mb-6 text-foreground">Program Health</h2>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Compliance Rate</p>
            <p className="text-2xl font-bold text-accent">{mockAnalytics.complianceRate}%</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Active Tranches</p>
            <p className="text-2xl font-bold text-foreground">{mockAnalytics.activeFunding}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Projected ROI</p>
            <p className="text-2xl font-bold text-foreground">{mockAnalytics.roi}%</p>
          </div>
        </div>
      </div>
    </div>
  )
}

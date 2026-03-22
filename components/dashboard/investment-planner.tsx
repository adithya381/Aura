"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  TrendingUp, 
  PiggyBank, 
  Landmark,
  BarChart3,
  Shield,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Info
} from "lucide-react"
import type { UserProfile } from "@/app/page"

interface InvestmentPlannerProps {
  userProfile: UserProfile
}

export function InvestmentPlanner({ userProfile }: InvestmentPlannerProps) {
  const [selectedRiskProfile, setSelectedRiskProfile] = useState<"conservative" | "moderate" | "aggressive">("moderate")

  const monthlyInvestment = userProfile.monthlyIncome * 0.15
  const currentPortfolioValue = 850000 // Sample data
  const investedAmount = 720000
  const returns = currentPortfolioValue - investedAmount
  const returnsPercentage = (returns / investedAmount) * 100

  const investmentOptions = {
    conservative: {
      name: "Conservative",
      description: "Low risk, stable returns",
      expectedReturn: "8-10%",
      allocation: [
        { name: "Fixed Deposits", percentage: 40, color: "bg-chart-1" },
        { name: "Government Bonds", percentage: 30, color: "bg-chart-2" },
        { name: "Debt Mutual Funds", percentage: 20, color: "bg-chart-3" },
        { name: "Equity Funds", percentage: 10, color: "bg-chart-4" },
      ]
    },
    moderate: {
      name: "Moderate",
      description: "Balanced risk and returns",
      expectedReturn: "12-15%",
      allocation: [
        { name: "Equity Mutual Funds", percentage: 40, color: "bg-chart-1" },
        { name: "Debt Mutual Funds", percentage: 25, color: "bg-chart-2" },
        { name: "PPF/EPF", percentage: 20, color: "bg-chart-3" },
        { name: "Gold/REITs", percentage: 15, color: "bg-chart-4" },
      ]
    },
    aggressive: {
      name: "Aggressive",
      description: "High risk, high potential returns",
      expectedReturn: "15-20%",
      allocation: [
        { name: "Direct Equity", percentage: 45, color: "bg-chart-1" },
        { name: "Equity Mutual Funds", percentage: 30, color: "bg-chart-2" },
        { name: "Small Cap Funds", percentage: 15, color: "bg-chart-3" },
        { name: "Debt Funds", percentage: 10, color: "bg-chart-4" },
      ]
    }
  }

  const currentPlan = investmentOptions[selectedRiskProfile]

  const goals = [
    { name: "Emergency Fund", target: 500000, current: 300000, years: 1 },
    { name: "Home Down Payment", target: 2000000, current: 650000, years: 3 },
    { name: "Retirement Corpus", target: 10000000, current: 1800000, years: 25 },
    ...(userProfile.householdType === "family" ? [
      { name: "Children's Education", target: 2500000, current: 400000, years: 15 }
    ] : [])
  ]

  const calculateFutureValue = (monthly: number, years: number, rate: number) => {
    const n = years * 12
    const r = rate / 12 / 100
    return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r)
  }

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Investment Planner</h1>
        <p className="text-muted-foreground mt-1">
          Build long-term wealth with personalized investment strategies
        </p>
      </div>

      {/* Portfolio Overview */}
      <div className="grid sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Portfolio Value</p>
            <p className="text-2xl font-bold text-foreground">₹{currentPortfolioValue.toLocaleString()}</p>
            <div className="flex items-center gap-1 mt-2 text-sm text-primary">
              <ArrowUpRight className="w-4 h-4" />
              <span>+{returnsPercentage.toFixed(1)}% returns</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Invested</p>
            <p className="text-2xl font-bold text-foreground">₹{investedAmount.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground mt-2">Since inception</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Returns</p>
            <p className="text-2xl font-bold text-primary">₹{returns.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground mt-2">Unrealized gains</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Monthly SIP</p>
            <p className="text-2xl font-bold text-foreground">₹{Math.round(monthlyInvestment).toLocaleString()}</p>
            <p className="text-sm text-muted-foreground mt-2">15% of income</p>
          </CardContent>
        </Card>
      </div>

      {/* Risk Profile Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Investment Strategy</CardTitle>
          <CardDescription>Choose a strategy based on your risk appetite</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {(["conservative", "moderate", "aggressive"] as const).map((profile) => {
              const option = investmentOptions[profile]
              const isSelected = selectedRiskProfile === profile
              return (
                <button
                  key={profile}
                  onClick={() => setSelectedRiskProfile(profile)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    isSelected 
                      ? "border-primary bg-primary/5" 
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{option.name}</h4>
                    {isSelected && <Badge className="bg-primary text-primary-foreground">Selected</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground">{option.description}</p>
                  <p className="text-sm text-primary font-medium mt-2">
                    Expected: {option.expectedReturn} p.a.
                  </p>
                </button>
              )
            })}
          </div>

          {/* Allocation Chart */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-foreground mb-4">Recommended Allocation</h4>
              <div className="space-y-3">
                {currentPlan.allocation.map((item, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground">{item.name}</span>
                      <span className="text-muted-foreground">{item.percentage}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${item.color}`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Projected Growth</h4>
              <div className="space-y-4">
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">5 Years</span>
                    <span className="font-bold text-foreground">
                      ₹{Math.round(calculateFutureValue(monthlyInvestment, 5, selectedRiskProfile === "conservative" ? 9 : selectedRiskProfile === "moderate" ? 13 : 17) / 100000).toLocaleString()}L
                    </span>
                  </div>
                </div>
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">10 Years</span>
                    <span className="font-bold text-foreground">
                      ₹{Math.round(calculateFutureValue(monthlyInvestment, 10, selectedRiskProfile === "conservative" ? 9 : selectedRiskProfile === "moderate" ? 13 : 17) / 100000).toLocaleString()}L
                    </span>
                  </div>
                </div>
                <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">20 Years</span>
                    <span className="font-bold text-primary text-lg">
                      ₹{(calculateFutureValue(monthlyInvestment, 20, selectedRiskProfile === "conservative" ? 9 : selectedRiskProfile === "moderate" ? 13 : 17) / 10000000).toFixed(1)} Cr
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Investment Goals */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Financial Goals
          </CardTitle>
          <CardDescription>Track progress towards your financial milestones</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {goals.map((goal, index) => {
              const progress = (goal.current / goal.target) * 100
              const monthlyRequired = (goal.target - goal.current) / (goal.years * 12)
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-foreground">{goal.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        Target: ₹{(goal.target / 100000).toFixed(0)}L in {goal.years} years
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">₹{(goal.current / 100000).toFixed(1)}L</p>
                      <p className="text-xs text-muted-foreground">{progress.toFixed(0)}% achieved</p>
                    </div>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <p className="text-xs text-primary">
                    Need ₹{Math.round(monthlyRequired).toLocaleString()}/month to achieve this goal
                  </p>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Tax-Saving Investments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Tax-Saving Investments
          </CardTitle>
          <CardDescription>Maximize your tax benefits under Section 80C</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 border border-border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <PiggyBank className="w-5 h-5 text-primary" />
                <h4 className="font-semibold text-foreground">PPF</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Public Provident Fund</p>
              <p className="text-lg font-bold text-foreground">7.1% p.a.</p>
              <Badge variant="outline" className="mt-2 text-primary border-primary">Tax Free</Badge>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h4 className="font-semibold text-foreground">ELSS</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Equity Linked Savings</p>
              <p className="text-lg font-bold text-foreground">12-15% p.a.</p>
              <Badge variant="outline" className="mt-2 text-muted-foreground">3 Year Lock-in</Badge>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Landmark className="w-5 h-5 text-primary" />
                <h4 className="font-semibold text-foreground">NPS</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-2">National Pension System</p>
              <p className="text-lg font-bold text-foreground">9-12% p.a.</p>
              <Badge variant="outline" className="mt-2 text-primary border-primary">Extra ₹50K benefit</Badge>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-primary" />
                <h4 className="font-semibold text-foreground">Insurance</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Term Life Insurance</p>
              <p className="text-lg font-bold text-foreground">Premium Deduction</p>
              <Badge variant="outline" className="mt-2 text-muted-foreground">Up to ₹1.5L</Badge>
            </div>
          </div>
          <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-lg flex items-start gap-3">
            <Info className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Section 80C Limit: ₹1,50,000</p>
              <p className="text-sm text-muted-foreground">
                Invest in PPF, ELSS, NPS, and life insurance to maximize your tax savings up to ₹46,800 annually (at 30% tax bracket).
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

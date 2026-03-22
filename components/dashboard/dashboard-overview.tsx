"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  PiggyBank, 
  Shield,
  Heart,
  Target,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"
import type { UserProfile } from "@/app/page"

interface DashboardOverviewProps {
  userProfile: UserProfile
}

export function DashboardOverview({ userProfile }: DashboardOverviewProps) {
  // Calculate sample data based on user profile
  const monthlyIncome = userProfile.monthlyIncome
  const estimatedExpenses = monthlyIncome * 0.6
  const savings = monthlyIncome * 0.25
  const investments = monthlyIncome * 0.15
  
  const dependentsCost = userProfile.dependents * 15000
  const rentEstimate = userProfile.householdType === "single" ? monthlyIncome * 0.25 : monthlyIncome * 0.2
  const utilitiesEstimate = userProfile.householdType === "family" ? 8000 : 5000
  const groceriesEstimate = (userProfile.dependents + 1) * 6000

  const expenseBreakdown = [
    { category: "Rent/Housing", amount: rentEstimate, percentage: (rentEstimate / estimatedExpenses) * 100 },
    { category: "Groceries", amount: groceriesEstimate, percentage: (groceriesEstimate / estimatedExpenses) * 100 },
    { category: "Utilities", amount: utilitiesEstimate, percentage: (utilitiesEstimate / estimatedExpenses) * 100 },
    { category: "Transportation", amount: 8000, percentage: (8000 / estimatedExpenses) * 100 },
    { category: "Healthcare", amount: 5000 + (userProfile.dependents * 2000), percentage: ((5000 + userProfile.dependents * 2000) / estimatedExpenses) * 100 },
  ]

  const financialHealth = savings / monthlyIncome > 0.2 ? "Excellent" : savings / monthlyIncome > 0.1 ? "Good" : "Needs Attention"
  const healthColor = financialHealth === "Excellent" ? "text-primary" : financialHealth === "Good" ? "text-warning" : "text-destructive"

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
            Welcome back, {userProfile.name.split(" ")[0]}
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's your financial overview for this month
          </p>
        </div>
        <Badge variant="outline" className={`${healthColor} border-current`}>
          <Shield className="w-4 h-4 mr-1" />
          Financial Health: {financialHealth}
        </Badge>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Income</p>
                <p className="text-2xl font-bold text-foreground">₹{monthlyIncome.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Wallet className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-primary">
              <ArrowUpRight className="w-4 h-4" />
              <span>+5.2% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Expenses</p>
                <p className="text-2xl font-bold text-foreground">₹{Math.round(estimatedExpenses).toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-destructive" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-destructive">
              <ArrowDownRight className="w-4 h-4" />
              <span>-2.1% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Savings</p>
                <p className="text-2xl font-bold text-foreground">₹{Math.round(savings).toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <PiggyBank className="w-6 h-6 text-primary" />
              </div>
            </div>
            <Progress value={(savings / monthlyIncome) * 100} className="mt-3 h-2" />
            <p className="text-xs text-muted-foreground mt-1">{Math.round((savings / monthlyIncome) * 100)}% of income</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Investments</p>
                <p className="text-2xl font-bold text-foreground">₹{Math.round(investments).toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-primary">
              <ArrowUpRight className="w-4 h-4" />
              <span>+12.3% returns YTD</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Expense Breakdown & Goals */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Expense Breakdown</CardTitle>
            <CardDescription>Where your money goes each month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {expenseBreakdown.map((expense, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground">{expense.category}</span>
                  <span className="text-muted-foreground">₹{Math.round(expense.amount).toLocaleString()}</span>
                </div>
                <Progress value={expense.percentage} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Financial Goals</CardTitle>
            <CardDescription>Track your progress towards key milestones</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-primary" />
                  <span className="font-medium text-foreground">Emergency Fund</span>
                </div>
                <span className="text-sm text-muted-foreground">₹3,00,000 / ₹5,00,000</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>
            
            {userProfile.householdType === "family" && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-primary" />
                    <span className="font-medium text-foreground">Children's Education</span>
                  </div>
                  <span className="text-sm text-muted-foreground">₹8,50,000 / ₹25,00,000</span>
                </div>
                <Progress value={34} className="h-2" />
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-primary" />
                  <span className="font-medium text-foreground">Home Purchase</span>
                </div>
                <span className="text-sm text-muted-foreground">₹12,00,000 / ₹50,00,000</span>
              </div>
              <Progress value={24} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-primary" />
                  <span className="font-medium text-foreground">Retirement Fund</span>
                </div>
                <span className="text-sm text-muted-foreground">₹18,00,000 / ₹1,00,00,000</span>
              </div>
              <Progress value={18} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions & Health Summary */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Insurance Coverage</CardTitle>
            <CardDescription>Your family's protection summary</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-4 bg-secondary/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Life Insurance</p>
                <p className="text-xl font-bold text-foreground">₹1 Cr</p>
                <Badge variant="outline" className="mt-2 text-primary border-primary">Active</Badge>
              </div>
              <div className="p-4 bg-secondary/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Health Insurance</p>
                <p className="text-xl font-bold text-foreground">₹10 Lakhs</p>
                <Badge variant="outline" className="mt-2 text-primary border-primary">Active</Badge>
              </div>
              <div className="p-4 bg-secondary/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Vehicle Insurance</p>
                <p className="text-xl font-bold text-foreground">₹5 Lakhs</p>
                <Badge variant="outline" className="mt-2 text-warning border-warning">Renew Soon</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" />
              Health Score
            </CardTitle>
            <CardDescription>Based on your tracked habits</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    className="fill-none stroke-muted stroke-[8]"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    className="fill-none stroke-primary stroke-[8]"
                    strokeDasharray={`${75 * 3.14} ${100 * 3.14}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-foreground">75</span>
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Good health = lower medical expenses
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

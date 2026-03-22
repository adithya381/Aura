"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { 
  Plus, 
  ShoppingCart, 
  Home, 
  Zap, 
  Car, 
  Utensils, 
  Heart,
  GraduationCap,
  Shirt,
  Plane,
  MoreHorizontal,
  TrendingUp,
  TrendingDown
} from "lucide-react"
import type { UserProfile } from "@/app/page"

interface ExpenseTrackerProps {
  userProfile: UserProfile
}

type Expense = {
  id: string
  category: string
  description: string
  amount: number
  date: string
  icon: React.ElementType
}

const categoryIcons: Record<string, React.ElementType> = {
  groceries: ShoppingCart,
  rent: Home,
  utilities: Zap,
  transportation: Car,
  dining: Utensils,
  healthcare: Heart,
  education: GraduationCap,
  clothing: Shirt,
  travel: Plane,
  other: MoreHorizontal,
}

export function ExpenseTracker({ userProfile }: ExpenseTrackerProps) {
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: "1", category: "groceries", description: "Weekly groceries", amount: 4500, date: "2024-03-18", icon: ShoppingCart },
    { id: "2", category: "utilities", description: "Electricity bill", amount: 2800, date: "2024-03-15", icon: Zap },
    { id: "3", category: "transportation", description: "Fuel", amount: 3200, date: "2024-03-14", icon: Car },
    { id: "4", category: "dining", description: "Restaurant dinner", amount: 1800, date: "2024-03-12", icon: Utensils },
    { id: "5", category: "healthcare", description: "Doctor visit", amount: 1500, date: "2024-03-10", icon: Heart },
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [newExpense, setNewExpense] = useState({
    category: "",
    description: "",
    amount: ""
  })

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0)
  const budget = userProfile.monthlyIncome * 0.6
  const budgetUsed = (totalExpenses / budget) * 100

  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount
    return acc
  }, {} as Record<string, number>)

  const handleAddExpense = () => {
    if (newExpense.category && newExpense.description && newExpense.amount) {
      const expense: Expense = {
        id: Date.now().toString(),
        category: newExpense.category,
        description: newExpense.description,
        amount: parseFloat(newExpense.amount),
        date: new Date().toISOString().split("T")[0],
        icon: categoryIcons[newExpense.category] || MoreHorizontal
      }
      setExpenses([expense, ...expenses])
      setNewExpense({ category: "", description: "", amount: "" })
      setShowAddForm(false)
    }
  }

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Expense Tracker</h1>
          <p className="text-muted-foreground mt-1">
            Track and categorize your spending
          </p>
        </div>
        <Button 
          onClick={() => setShowAddForm(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Expense
        </Button>
      </div>

      {/* Budget Overview */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Monthly Budget</p>
            <p className="text-2xl font-bold text-foreground">₹{Math.round(budget).toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">60% of income allocated</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Spent This Month</p>
            <p className="text-2xl font-bold text-foreground">₹{totalExpenses.toLocaleString()}</p>
            <div className="flex items-center gap-1 mt-1 text-sm">
              {budgetUsed > 80 ? (
                <>
                  <TrendingUp className="w-4 h-4 text-destructive" />
                  <span className="text-destructive">High spending</span>
                </>
              ) : (
                <>
                  <TrendingDown className="w-4 h-4 text-primary" />
                  <span className="text-primary">On track</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Remaining</p>
            <p className="text-2xl font-bold text-foreground">₹{Math.round(budget - totalExpenses).toLocaleString()}</p>
            <div className="w-full bg-muted rounded-full h-2 mt-2">
              <div 
                className={`h-2 rounded-full ${budgetUsed > 80 ? "bg-destructive" : "bg-primary"}`}
                style={{ width: `${Math.min(budgetUsed, 100)}%` }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Expense Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Expense</CardTitle>
            <CardDescription>Record a new expense transaction</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select 
                  value={newExpense.category}
                  onValueChange={(value) => setNewExpense({ ...newExpense, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="groceries">Groceries</SelectItem>
                    <SelectItem value="rent">Rent/Housing</SelectItem>
                    <SelectItem value="utilities">Utilities</SelectItem>
                    <SelectItem value="transportation">Transportation</SelectItem>
                    <SelectItem value="dining">Dining</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="clothing">Clothing</SelectItem>
                    <SelectItem value="travel">Travel</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input
                  placeholder="e.g., Weekly groceries"
                  value={newExpense.description}
                  onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Amount (INR)</Label>
                <Input
                  type="number"
                  placeholder="0"
                  value={newExpense.amount}
                  onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button onClick={handleAddExpense} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Add Expense
              </Button>
              <Button variant="outline" onClick={() => setShowAddForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Category Breakdown & Recent Expenses */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>By Category</CardTitle>
            <CardDescription>Spending breakdown</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(categoryTotals)
              .sort(([, a], [, b]) => b - a)
              .map(([category, amount]) => {
                const Icon = categoryIcons[category] || MoreHorizontal
                const percentage = (amount / totalExpenses) * 100
                return (
                  <div key={category} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-foreground capitalize">{category}</span>
                        <span className="text-sm text-muted-foreground">₹{amount.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-1.5 mt-1">
                        <div 
                          className="h-1.5 rounded-full bg-primary"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Your latest expenses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {expenses.map((expense) => {
                const Icon = expense.icon
                return (
                  <div 
                    key={expense.id}
                    className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{expense.description}</p>
                        <p className="text-xs text-muted-foreground capitalize">{expense.category} • {expense.date}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-foreground">-₹{expense.amount.toLocaleString()}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Scenario Planning */}
      <Card>
        <CardHeader>
          <CardTitle>Budget Scenarios</CardTitle>
          <CardDescription>
            See how different spending patterns affect your finances based on your {userProfile.householdType} household
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-4 border border-border rounded-lg">
              <h4 className="font-semibold text-foreground">Conservative</h4>
              <p className="text-sm text-muted-foreground mt-1">50% expenses, 30% savings</p>
              <div className="mt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Monthly Savings</span>
                  <span className="text-primary font-medium">₹{Math.round(userProfile.monthlyIncome * 0.3).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Annual Growth</span>
                  <span className="text-primary font-medium">₹{Math.round(userProfile.monthlyIncome * 0.3 * 12).toLocaleString()}</span>
                </div>
              </div>
            </div>
            <div className="p-4 border-2 border-primary rounded-lg bg-primary/5">
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-foreground">Balanced</h4>
                <Badge variant="outline" className="text-primary border-primary text-xs">Recommended</Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-1">60% expenses, 25% savings</p>
              <div className="mt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Monthly Savings</span>
                  <span className="text-primary font-medium">₹{Math.round(userProfile.monthlyIncome * 0.25).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Annual Growth</span>
                  <span className="text-primary font-medium">₹{Math.round(userProfile.monthlyIncome * 0.25 * 12).toLocaleString()}</span>
                </div>
              </div>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <h4 className="font-semibold text-foreground">Aggressive Growth</h4>
              <p className="text-sm text-muted-foreground mt-1">45% expenses, 35% savings</p>
              <div className="mt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Monthly Savings</span>
                  <span className="text-primary font-medium">₹{Math.round(userProfile.monthlyIncome * 0.35).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Annual Growth</span>
                  <span className="text-primary font-medium">₹{Math.round(userProfile.monthlyIncome * 0.35 * 12).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

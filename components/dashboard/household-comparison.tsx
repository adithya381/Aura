"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  User, 
  Users, 
  Heart, 
  GraduationCap,
  Home,
  Shield,
  TrendingUp,
  PiggyBank,
  ArrowRight,
  CheckCircle2
} from "lucide-react"
import type { UserProfile } from "@/app/page"

interface HouseholdComparisonProps {
  userProfile: UserProfile
}

export function HouseholdComparison({ userProfile }: HouseholdComparisonProps) {
  // Sample income for comparison (normalized to 75000 for fair comparison)
  const baseIncome = 75000

  const singleScenario = {
    income: baseIncome,
    rent: baseIncome * 0.30,
    utilities: 4000,
    groceries: 6000,
    transportation: 6000,
    healthcare: 3000,
    entertainment: 5000,
    savings: baseIncome * 0.20,
    investments: baseIncome * 0.15,
    insurance: 2500,
    goals: ["Emergency Fund", "Career Growth", "Travel", "Retirement"]
  }

  const marriedScenario = {
    income: baseIncome * 2, // Dual income
    rent: baseIncome * 0.25, // Shared, so lower percentage
    utilities: 6000, // Slightly higher
    groceries: 10000, // Two people
    transportation: 10000, // Two vehicles potentially
    healthcare: 6000, // Two people
    entertainment: 8000, // Combined
    childrenEducation: 15000, // If applicable
    savings: (baseIncome * 2) * 0.20,
    investments: (baseIncome * 2) * 0.15,
    insurance: 8000, // Family coverage
    goals: ["Children's Education", "Home Purchase", "Family Insurance", "Retirement", "Medical Fund"]
  }

  const singleTotalExpenses = singleScenario.rent + singleScenario.utilities + singleScenario.groceries + 
    singleScenario.transportation + singleScenario.healthcare + singleScenario.entertainment + singleScenario.insurance

  const marriedTotalExpenses = marriedScenario.rent + marriedScenario.utilities + marriedScenario.groceries + 
    marriedScenario.transportation + marriedScenario.healthcare + marriedScenario.entertainment + 
    marriedScenario.insurance + marriedScenario.childrenEducation

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Household Comparison</h1>
        <p className="text-muted-foreground mt-1">
          Compare financial scenarios between single and married households
        </p>
        <Badge variant="outline" className="mt-2 text-primary border-primary">
          Your Profile: {userProfile.maritalStatus === "single" ? "Single" : "Married"} ({userProfile.householdType})
        </Badge>
      </div>

      {/* Side by Side Comparison */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Single Person */}
        <Card className={userProfile.maritalStatus === "single" ? "border-2 border-primary" : ""}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle>Single Individual</CardTitle>
                  <CardDescription>Personal financial growth path</CardDescription>
                </div>
              </div>
              {userProfile.maritalStatus === "single" && (
                <Badge className="bg-primary text-primary-foreground">Your Scenario</Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Income Summary */}
            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <p className="text-sm text-muted-foreground">Monthly Income</p>
              <p className="text-3xl font-bold text-foreground">₹{singleScenario.income.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground mt-1">Single income stream</p>
            </div>

            {/* Expense Breakdown */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Monthly Expenses</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Rent/Housing (30%)</span>
                  <span className="font-medium text-foreground">₹{singleScenario.rent.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Utilities</span>
                  <span className="font-medium text-foreground">₹{singleScenario.utilities.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Groceries</span>
                  <span className="font-medium text-foreground">₹{singleScenario.groceries.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Transportation</span>
                  <span className="font-medium text-foreground">₹{singleScenario.transportation.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Healthcare</span>
                  <span className="font-medium text-foreground">₹{singleScenario.healthcare.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Entertainment</span>
                  <span className="font-medium text-foreground">₹{singleScenario.entertainment.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Insurance</span>
                  <span className="font-medium text-foreground">₹{singleScenario.insurance.toLocaleString()}</span>
                </div>
                <div className="border-t border-border pt-2 flex items-center justify-between font-semibold">
                  <span className="text-foreground">Total Expenses</span>
                  <span className="text-foreground">₹{singleTotalExpenses.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Savings & Investments */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <PiggyBank className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Savings</span>
                </div>
                <p className="font-bold text-foreground">₹{singleScenario.savings.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">20% of income</p>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Investments</span>
                </div>
                <p className="font-bold text-foreground">₹{singleScenario.investments.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">15% of income</p>
              </div>
            </div>

            {/* Goals */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Financial Goals</h4>
              <div className="flex flex-wrap gap-2">
                {singleScenario.goals.map((goal, index) => (
                  <Badge key={index} variant="outline" className="text-muted-foreground">
                    {goal}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Married / Family */}
        <Card className={userProfile.maritalStatus === "married" ? "border-2 border-primary" : ""}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle>Married / Family</CardTitle>
                  <CardDescription>Shared financial planning path</CardDescription>
                </div>
              </div>
              {userProfile.maritalStatus === "married" && (
                <Badge className="bg-primary text-primary-foreground">Your Scenario</Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Income Summary */}
            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <p className="text-sm text-muted-foreground">Combined Monthly Income</p>
              <p className="text-3xl font-bold text-foreground">₹{marriedScenario.income.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground mt-1">Dual income advantage</p>
            </div>

            {/* Expense Breakdown */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Monthly Expenses</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Rent/Housing (25% - shared)</span>
                  <span className="font-medium text-foreground">₹{marriedScenario.rent.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Utilities</span>
                  <span className="font-medium text-foreground">₹{marriedScenario.utilities.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Groceries (family)</span>
                  <span className="font-medium text-foreground">₹{marriedScenario.groceries.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Transportation</span>
                  <span className="font-medium text-foreground">₹{marriedScenario.transportation.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Healthcare (family)</span>
                  <span className="font-medium text-foreground">₹{marriedScenario.healthcare.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Entertainment</span>
                  <span className="font-medium text-foreground">₹{marriedScenario.entertainment.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Children's Education</span>
                  <span className="font-medium text-foreground">₹{marriedScenario.childrenEducation.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Family Insurance</span>
                  <span className="font-medium text-foreground">₹{marriedScenario.insurance.toLocaleString()}</span>
                </div>
                <div className="border-t border-border pt-2 flex items-center justify-between font-semibold">
                  <span className="text-foreground">Total Expenses</span>
                  <span className="text-foreground">₹{marriedTotalExpenses.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Savings & Investments */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <PiggyBank className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Savings</span>
                </div>
                <p className="font-bold text-foreground">₹{marriedScenario.savings.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">20% of income</p>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Investments</span>
                </div>
                <p className="font-bold text-foreground">₹{marriedScenario.investments.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">15% of income</p>
              </div>
            </div>

            {/* Goals */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Financial Goals</h4>
              <div className="flex flex-wrap gap-2">
                {marriedScenario.goals.map((goal, index) => (
                  <Badge key={index} variant="outline" className="text-muted-foreground">
                    {goal}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Differences Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Key Differences at a Glance</CardTitle>
          <CardDescription>Understanding the financial implications of household types</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-secondary/30 rounded-lg">
              <h4 className="font-semibold text-foreground mb-2">Income Potential</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Single</span>
                  <span className="text-foreground">1x salary</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Married</span>
                  <span className="text-primary font-medium">2x salary</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-secondary/30 rounded-lg">
              <h4 className="font-semibold text-foreground mb-2">Housing Cost %</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Single</span>
                  <span className="text-foreground">30% of income</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Married</span>
                  <span className="text-primary font-medium">25% (shared)</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-secondary/30 rounded-lg">
              <h4 className="font-semibold text-foreground mb-2">Insurance Needs</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Single</span>
                  <span className="text-foreground">Basic coverage</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Married</span>
                  <span className="text-primary font-medium">Family coverage</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-secondary/30 rounded-lg">
              <h4 className="font-semibold text-foreground mb-2">Future Planning</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Single</span>
                  <span className="text-foreground">Personal goals</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Married</span>
                  <span className="text-primary font-medium">Family security</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Personalized Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Personalized Recommendations</CardTitle>
          <CardDescription>Based on your {userProfile.householdType} household profile</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {userProfile.maritalStatus === "single" ? (
              <>
                <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Build Emergency Fund First</p>
                    <p className="text-sm text-muted-foreground">As a single individual, aim for 6 months of expenses as emergency savings before aggressive investing.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Maximize Tax-Saving Investments</p>
                    <p className="text-sm text-muted-foreground">Take full advantage of Section 80C and other tax benefits as a single filer.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Consider Term Life Insurance</p>
                    <p className="text-sm text-muted-foreground">Even as a single person, term insurance can protect any dependents or leave a legacy.</p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Prioritize Family Insurance</p>
                    <p className="text-sm text-muted-foreground">Ensure adequate life and health coverage for all family members. Family floater plans can be cost-effective.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Start Children's Education Fund</p>
                    <p className="text-sm text-muted-foreground">Begin investing early for children's higher education. Consider education-specific mutual funds or PPF.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Joint Financial Planning</p>
                    <p className="text-sm text-muted-foreground">Coordinate investments with spouse to maximize tax benefits across both incomes.</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { 
  Car, 
  Home, 
  GraduationCap, 
  Plus,
  Calculator,
  TrendingDown,
  CheckCircle2,
  AlertCircle,
  IndianRupee,
  Calendar
} from "lucide-react"
import type { UserProfile } from "@/app/page"

interface LoanManagerProps {
  userProfile: UserProfile
}

type Loan = {
  id: string
  type: "home" | "vehicle" | "education" | "personal"
  name: string
  principal: number
  remaining: number
  interestRate: number
  emi: number
  tenure: number
  tenureRemaining: number
  autoDeduct: boolean
}

export function LoanManager({ userProfile }: LoanManagerProps) {
  const [loans, setLoans] = useState<Loan[]>([
    {
      id: "1",
      type: "home",
      name: "Home Loan - SBI",
      principal: 4500000,
      remaining: 3200000,
      interestRate: 8.5,
      emi: 42500,
      tenure: 240,
      tenureRemaining: 168,
      autoDeduct: true
    },
    {
      id: "2",
      type: "vehicle",
      name: "Car Loan - HDFC",
      principal: 800000,
      remaining: 450000,
      interestRate: 9.2,
      emi: 17500,
      tenure: 60,
      tenureRemaining: 28,
      autoDeduct: true
    }
  ])

  const [showCalculator, setShowCalculator] = useState(false)
  const [calculatorType, setCalculatorType] = useState<"home" | "vehicle" | "education" | "personal">("home")
  const [calculatorData, setCalculatorData] = useState({
    amount: "",
    tenure: "",
    rate: ""
  })

  const totalEMI = loans.reduce((sum, loan) => sum + loan.emi, 0)
  const totalRemaining = loans.reduce((sum, loan) => sum + loan.remaining, 0)
  const emiToIncomeRatio = (totalEMI / userProfile.monthlyIncome) * 100

  const loanTypeIcons = {
    home: Home,
    vehicle: Car,
    education: GraduationCap,
    personal: IndianRupee
  }

  const loanTypeRates = {
    home: { min: 8.0, max: 9.5 },
    vehicle: { min: 8.5, max: 12.0 },
    education: { min: 7.5, max: 10.5 },
    personal: { min: 10.0, max: 18.0 }
  }

  const calculateEMI = () => {
    const p = parseFloat(calculatorData.amount)
    const r = parseFloat(calculatorData.rate) / 12 / 100
    const n = parseFloat(calculatorData.tenure)
    
    if (p && r && n) {
      const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
      return Math.round(emi)
    }
    return 0
  }

  const toggleAutoDeduct = (loanId: string) => {
    setLoans(loans.map(loan => 
      loan.id === loanId ? { ...loan, autoDeduct: !loan.autoDeduct } : loan
    ))
  }

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Loan Manager</h1>
          <p className="text-muted-foreground mt-1">
            Track and manage your loans with automatic salary deductions
          </p>
        </div>
        <Button 
          onClick={() => setShowCalculator(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Calculator className="w-4 h-4 mr-2" />
          Loan Calculator
        </Button>
      </div>

      {/* Overview Cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total EMI / Month</p>
            <p className="text-2xl font-bold text-foreground">₹{totalEMI.toLocaleString()}</p>
            <div className="flex items-center gap-1 mt-2">
              {emiToIncomeRatio > 50 ? (
                <>
                  <AlertCircle className="w-4 h-4 text-destructive" />
                  <span className="text-sm text-destructive">{emiToIncomeRatio.toFixed(1)}% of income (High)</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span className="text-sm text-primary">{emiToIncomeRatio.toFixed(1)}% of income</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Outstanding Balance</p>
            <p className="text-2xl font-bold text-foreground">₹{totalRemaining.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground mt-2">Across {loans.length} active loans</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Remaining After EMI</p>
            <p className="text-2xl font-bold text-foreground">₹{(userProfile.monthlyIncome - totalEMI).toLocaleString()}</p>
            <p className="text-sm text-muted-foreground mt-2">Available for expenses & savings</p>
          </CardContent>
        </Card>
      </div>

      {/* Loan Calculator Modal */}
      {showCalculator && (
        <Card className="border-2 border-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>EMI Calculator</CardTitle>
                <CardDescription>Calculate EMI for a new loan</CardDescription>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setShowCalculator(false)}>
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Loan Type</Label>
                <Select 
                  value={calculatorType}
                  onValueChange={(v) => {
                    setCalculatorType(v as typeof calculatorType)
                    setCalculatorData({
                      ...calculatorData,
                      rate: loanTypeRates[v as keyof typeof loanTypeRates].min.toString()
                    })
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="home">Home Loan</SelectItem>
                    <SelectItem value="vehicle">Vehicle Loan</SelectItem>
                    <SelectItem value="education">Education Loan</SelectItem>
                    <SelectItem value="personal">Personal Loan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Loan Amount (₹)</Label>
                <Input
                  type="number"
                  placeholder="e.g., 1000000"
                  value={calculatorData.amount}
                  onChange={(e) => setCalculatorData({ ...calculatorData, amount: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Tenure (Months)</Label>
                <Input
                  type="number"
                  placeholder="e.g., 60"
                  value={calculatorData.tenure}
                  onChange={(e) => setCalculatorData({ ...calculatorData, tenure: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Interest Rate (%)</Label>
                <Input
                  type="number"
                  step="0.1"
                  placeholder={`${loanTypeRates[calculatorType].min} - ${loanTypeRates[calculatorType].max}`}
                  value={calculatorData.rate}
                  onChange={(e) => setCalculatorData({ ...calculatorData, rate: e.target.value })}
                />
              </div>
            </div>
            {calculatorData.amount && calculatorData.tenure && calculatorData.rate && (
              <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
                <div className="grid sm:grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly EMI</p>
                    <p className="text-2xl font-bold text-primary">₹{calculateEMI().toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Interest</p>
                    <p className="text-2xl font-bold text-foreground">
                      ₹{(calculateEMI() * parseInt(calculatorData.tenure) - parseInt(calculatorData.amount)).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Payment</p>
                    <p className="text-2xl font-bold text-foreground">
                      ₹{(calculateEMI() * parseInt(calculatorData.tenure)).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    EMI to Income Ratio: {((calculateEMI() / userProfile.monthlyIncome) * 100).toFixed(1)}%
                  </span>
                  {(calculateEMI() / userProfile.monthlyIncome) * 100 > 40 ? (
                    <Badge variant="outline" className="text-warning border-warning">
                      Consider lower amount
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-primary border-primary">
                      Affordable
                    </Badge>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Active Loans */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Active Loans</h2>
        {loans.map((loan) => {
          const Icon = loanTypeIcons[loan.type]
          const progress = ((loan.principal - loan.remaining) / loan.principal) * 100
          
          return (
            <Card key={loan.id}>
              <CardContent className="pt-6">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">{loan.name}</h3>
                        <Badge variant="outline" className="capitalize">{loan.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {loan.interestRate}% p.a. • {loan.tenureRemaining} months remaining
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-8">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Monthly EMI</p>
                      <p className="font-bold text-foreground">₹{loan.emi.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Outstanding</p>
                      <p className="font-bold text-foreground">₹{(loan.remaining / 100000).toFixed(1)}L</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Progress</p>
                      <p className="font-bold text-primary">{progress.toFixed(0)}%</p>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <p className="text-xs text-muted-foreground">Auto-Deduct</p>
                      <Switch
                        checked={loan.autoDeduct}
                        onCheckedChange={() => toggleAutoDeduct(loan.id)}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                    <span>Paid: ₹{((loan.principal - loan.remaining) / 100000).toFixed(1)}L</span>
                    <span>Total: ₹{(loan.principal / 100000).toFixed(1)}L</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Loan Options */}
      <Card>
        <CardHeader>
          <CardTitle>Available Loan Options</CardTitle>
          <CardDescription>Pre-approved offers based on your income profile</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Home className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Home Loan</h4>
                  <p className="text-xs text-muted-foreground">From 8.0% p.a.</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">Up to ₹1 Cr based on your income</p>
              <Badge variant="outline" className="text-primary border-primary">Pre-approved</Badge>
            </div>

            <div className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Car className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Vehicle Loan</h4>
                  <p className="text-xs text-muted-foreground">From 8.5% p.a.</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">Up to ₹25 Lakh for new vehicles</p>
              <Badge variant="outline" className="text-primary border-primary">Pre-approved</Badge>
            </div>

            <div className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Education Loan</h4>
                  <p className="text-xs text-muted-foreground">From 7.5% p.a.</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">Up to ₹50 Lakh for higher studies</p>
              <Badge variant="outline" className="text-muted-foreground">Apply Now</Badge>
            </div>

            <div className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <IndianRupee className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Personal Loan</h4>
                  <p className="text-xs text-muted-foreground">From 10.0% p.a.</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">Up to ₹15 Lakh instant approval</p>
              <Badge variant="outline" className="text-primary border-primary">Pre-approved</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

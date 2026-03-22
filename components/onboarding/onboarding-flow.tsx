"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { 
  ArrowLeft, 
  ArrowRight, 
  User, 
  Phone, 
  FileText, 
  Shield, 
  CheckCircle2,
  Upload,
  Lock
} from "lucide-react"
import type { UserProfile } from "@/app/page"

interface OnboardingFlowProps {
  onComplete: (profile: UserProfile) => void
  onBack: () => void
}

type Step = "basics" | "contact" | "financial" | "documents" | "security"

export function OnboardingFlow({ onComplete, onBack }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState<Step>("basics")
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    maritalStatus: "" as "single" | "married" | "divorced" | "widowed" | "",
    householdType: "" as "single" | "couple" | "family" | "multi-generational" | "",
    monthlyIncome: "",
    occupation: "",
    dependents: "",
    pan: "",
    aadhar: "",
    driverLicense: "",
    mfaEnabled: true
  })

  const steps: { id: Step; label: string; icon: React.ElementType }[] = [
    { id: "basics", label: "Basic Info", icon: User },
    { id: "contact", label: "Contact", icon: Phone },
    { id: "financial", label: "Financial", icon: FileText },
    { id: "documents", label: "Documents", icon: Upload },
    { id: "security", label: "Security", icon: Shield }
  ]

  const currentStepIndex = steps.findIndex(s => s.id === currentStep)
  const progress = ((currentStepIndex + 1) / steps.length) * 100

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const canProceed = () => {
    switch (currentStep) {
      case "basics":
        return formData.name && formData.age && formData.maritalStatus && formData.householdType
      case "contact":
        return formData.email && formData.phone
      case "financial":
        return formData.monthlyIncome && formData.occupation
      case "documents":
        return true // Optional
      case "security":
        return true
      default:
        return false
    }
  }

  const handleNext = () => {
    const stepOrder: Step[] = ["basics", "contact", "financial", "documents", "security"]
    const currentIndex = stepOrder.indexOf(currentStep)
    if (currentIndex < stepOrder.length - 1) {
      setCurrentStep(stepOrder[currentIndex + 1])
    }
  }

  const handlePrev = () => {
    const stepOrder: Step[] = ["basics", "contact", "financial", "documents", "security"]
    const currentIndex = stepOrder.indexOf(currentStep)
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1])
    } else {
      onBack()
    }
  }

  const handleComplete = () => {
    const profile: UserProfile = {
      name: formData.name,
      age: parseInt(formData.age),
      email: formData.email,
      phone: formData.phone,
      maritalStatus: formData.maritalStatus as UserProfile["maritalStatus"],
      householdType: formData.householdType as UserProfile["householdType"],
      monthlyIncome: parseFloat(formData.monthlyIncome),
      occupation: formData.occupation,
      dependents: parseInt(formData.dependents || "0"),
      documents: {
        pan: formData.pan || undefined,
        aadhar: formData.aadhar || undefined,
        driverLicense: formData.driverLicense || undefined
      }
    }
    onComplete(profile)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">A</span>
            </div>
            <span className="font-semibold text-xl text-foreground">Aura</span>
          </div>
          <Button variant="ghost" size="sm" onClick={onBack}>
            Exit Setup
          </Button>
        </div>
      </header>

      {/* Progress */}
      <div className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = step.id === currentStep
              const isCompleted = index < currentStepIndex
              return (
                <div 
                  key={step.id}
                  className={`flex items-center gap-2 ${
                    isActive ? "text-primary" : isCompleted ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isActive ? "bg-primary text-primary-foreground" : 
                    isCompleted ? "bg-primary/20 text-primary" : "bg-muted"
                  }`}>
                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <span className="hidden sm:block text-sm font-medium">{step.label}</span>
                </div>
              )
            })}
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {currentStep === "basics" && (
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-2xl">Let's get to know you</CardTitle>
                <CardDescription>
                  Tell us about yourself so we can personalize your financial journey.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Enter your age"
                    value={formData.age}
                    onChange={(e) => handleInputChange("age", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maritalStatus">Marital Status</Label>
                  <Select 
                    value={formData.maritalStatus}
                    onValueChange={(value) => handleInputChange("maritalStatus", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your marital status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Single</SelectItem>
                      <SelectItem value="married">Married</SelectItem>
                      <SelectItem value="divorced">Divorced</SelectItem>
                      <SelectItem value="widowed">Widowed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="householdType">Household Type</Label>
                  <Select 
                    value={formData.householdType}
                    onValueChange={(value) => handleInputChange("householdType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your household type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Single Individual</SelectItem>
                      <SelectItem value="couple">Couple (No Children)</SelectItem>
                      <SelectItem value="family">Family with Children</SelectItem>
                      <SelectItem value="multi-generational">Multi-Generational</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === "contact" && (
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-2xl">Contact Information</CardTitle>
                <CardDescription>
                  We'll use this to secure your account with multi-factor authentication.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                  />
                </div>
                <div className="bg-secondary/50 rounded-lg p-4 flex items-start gap-3">
                  <Lock className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm text-foreground">Multi-Factor Authentication</p>
                    <p className="text-sm text-muted-foreground">
                      Your phone and email will be used for secure login verification.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === "financial" && (
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-2xl">Financial Profile</CardTitle>
                <CardDescription>
                  This helps us create personalized budgets and investment recommendations.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="occupation">Occupation</Label>
                  <Input
                    id="occupation"
                    placeholder="e.g., Software Engineer, Doctor, Business Owner"
                    value={formData.occupation}
                    onChange={(e) => handleInputChange("occupation", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="monthlyIncome">Monthly Income (INR)</Label>
                  <Input
                    id="monthlyIncome"
                    type="number"
                    placeholder="e.g., 75000"
                    value={formData.monthlyIncome}
                    onChange={(e) => handleInputChange("monthlyIncome", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dependents">Number of Dependents</Label>
                  <Input
                    id="dependents"
                    type="number"
                    placeholder="0"
                    value={formData.dependents}
                    onChange={(e) => handleInputChange("dependents", e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Include children, elderly parents, or anyone financially dependent on you.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === "documents" && (
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-2xl">Identity Documents (Optional)</CardTitle>
                <CardDescription>
                  Store your important documents securely. All data is encrypted end-to-end.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="pan">PAN Number</Label>
                  <Input
                    id="pan"
                    placeholder="ABCDE1234F"
                    value={formData.pan}
                    onChange={(e) => handleInputChange("pan", e.target.value.toUpperCase())}
                    maxLength={10}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="aadhar">Aadhar Number</Label>
                  <Input
                    id="aadhar"
                    placeholder="1234 5678 9012"
                    value={formData.aadhar}
                    onChange={(e) => handleInputChange("aadhar", e.target.value)}
                    maxLength={14}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="driverLicense">Driver's License (Optional)</Label>
                  <Input
                    id="driverLicense"
                    placeholder="DL-1234567890123"
                    value={formData.driverLicense}
                    onChange={(e) => handleInputChange("driverLicense", e.target.value)}
                  />
                </div>
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 flex items-start gap-3">
                  <Shield className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm text-foreground">Bank-Grade Security</p>
                    <p className="text-sm text-muted-foreground">
                      Your documents are encrypted with 256-bit AES encryption. Only you can access them.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === "security" && (
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-2xl">Security Confirmation</CardTitle>
                <CardDescription>
                  Review your security settings before completing setup.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">Multi-Factor Authentication</span>
                    </div>
                    <span className="text-sm text-primary font-medium">Enabled</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">End-to-End Encryption</span>
                    </div>
                    <span className="text-sm text-primary font-medium">Active</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">Data Privacy Controls</span>
                    </div>
                    <span className="text-sm text-primary font-medium">User-Controlled</span>
                  </div>
                </div>
                <div className="border-t border-border pt-6">
                  <h4 className="font-medium text-foreground mb-4">Your Profile Summary</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Name:</span>
                      <span className="ml-2 text-foreground">{formData.name}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Age:</span>
                      <span className="ml-2 text-foreground">{formData.age}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Status:</span>
                      <span className="ml-2 text-foreground capitalize">{formData.maritalStatus}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Household:</span>
                      <span className="ml-2 text-foreground capitalize">{formData.householdType}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Income:</span>
                      <span className="ml-2 text-foreground">₹{parseInt(formData.monthlyIncome || "0").toLocaleString()}/mo</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Dependents:</span>
                      <span className="ml-2 text-foreground">{formData.dependents || "0"}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={handlePrev}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              {currentStep === "basics" ? "Exit" : "Back"}
            </Button>
            {currentStep === "security" ? (
              <Button onClick={handleComplete} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Complete Setup
                <CheckCircle2 className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button 
                onClick={handleNext} 
                disabled={!canProceed()}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

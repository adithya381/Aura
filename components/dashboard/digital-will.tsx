"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  FileText, 
  Users, 
  Shield, 
  Lock,
  Plus,
  Home,
  Landmark,
  Car,
  Wallet,
  CheckCircle2,
  AlertTriangle,
  Edit,
  Trash2
} from "lucide-react"
import type { UserProfile } from "@/app/page"

interface DigitalWillProps {
  userProfile: UserProfile
}

type Asset = {
  id: string
  type: "property" | "bank" | "vehicle" | "investment" | "insurance" | "other"
  name: string
  value: number
  nominee?: string
  allocation: { name: string; percentage: number }[]
}

type Beneficiary = {
  id: string
  name: string
  relationship: string
  percentage: number
}

export function DigitalWill({ userProfile }: DigitalWillProps) {
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([
    { id: "1", name: "Spouse", relationship: "Spouse", percentage: 50 },
    { id: "2", name: "Child 1", relationship: "Child", percentage: 25 },
    { id: "3", name: "Child 2", relationship: "Child", percentage: 25 },
  ])

  const [assets, setAssets] = useState<Asset[]>([
    {
      id: "1",
      type: "property",
      name: "Primary Residence",
      value: 8500000,
      allocation: [
        { name: "Spouse", percentage: 100 }
      ]
    },
    {
      id: "2",
      type: "bank",
      name: "Savings Account - SBI",
      value: 1200000,
      allocation: [
        { name: "Spouse", percentage: 50 },
        { name: "Child 1", percentage: 25 },
        { name: "Child 2", percentage: 25 }
      ]
    },
    {
      id: "3",
      type: "investment",
      name: "Mutual Fund Portfolio",
      value: 850000,
      allocation: [
        { name: "Child 1", percentage: 50 },
        { name: "Child 2", percentage: 50 }
      ]
    },
    {
      id: "4",
      type: "insurance",
      name: "Life Insurance - LIC",
      value: 10000000,
      nomination: "Spouse",
      allocation: [
        { name: "Spouse", percentage: 100 }
      ]
    }
  ])

  const [showAddAsset, setShowAddAsset] = useState(false)
  const [newAsset, setNewAsset] = useState({
    type: "bank" as Asset["type"],
    name: "",
    value: ""
  })

  const totalAssetValue = assets.reduce((sum, asset) => sum + asset.value, 0)
  const totalAllocationPercentage = beneficiaries.reduce((sum, b) => sum + b.percentage, 0)

  const assetTypeIcons = {
    property: Home,
    bank: Landmark,
    vehicle: Car,
    investment: Wallet,
    insurance: Shield,
    other: FileText
  }

  const completionSteps = [
    { label: "Add Beneficiaries", completed: beneficiaries.length > 0 },
    { label: "List All Assets", completed: assets.length >= 3 },
    { label: "Allocate Assets", completed: assets.every(a => a.allocation.length > 0) },
    { label: "Add Nominees", completed: assets.filter(a => a.type === "insurance" || a.type === "bank").every(a => a.nomination) },
    { label: "Verify Details", completed: false },
  ]

  const completionPercentage = (completionSteps.filter(s => s.completed).length / completionSteps.length) * 100

  const handleAddAsset = () => {
    if (newAsset.name && newAsset.value) {
      const asset: Asset = {
        id: Date.now().toString(),
        type: newAsset.type,
        name: newAsset.name,
        value: parseFloat(newAsset.value),
        allocation: []
      }
      setAssets([...assets, asset])
      setNewAsset({ type: "bank", name: "", value: "" })
      setShowAddAsset(false)
    }
  }

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Digital Will</h1>
          <p className="text-muted-foreground mt-1">
            Secure your family's future with digital estate planning
          </p>
        </div>
        <Badge variant="outline" className="text-primary border-primary">
          <Lock className="w-4 h-4 mr-1" />
          End-to-End Encrypted
        </Badge>
      </div>

      {/* Completion Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-foreground">Will Completion</h3>
              <p className="text-sm text-muted-foreground">Complete all steps to finalize your digital will</p>
            </div>
            <span className="text-2xl font-bold text-primary">{completionPercentage.toFixed(0)}%</span>
          </div>
          <Progress value={completionPercentage} className="h-2 mb-4" />
          <div className="flex flex-wrap gap-2">
            {completionSteps.map((step, index) => (
              <Badge 
                key={index}
                variant={step.completed ? "default" : "outline"}
                className={step.completed ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                {step.completed && <CheckCircle2 className="w-3 h-3 mr-1" />}
                {step.label}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Assets Overview */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Estate Value</p>
            <p className="text-2xl font-bold text-foreground">₹{(totalAssetValue / 10000000).toFixed(2)} Cr</p>
            <p className="text-sm text-muted-foreground mt-2">{assets.length} assets registered</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Beneficiaries</p>
            <p className="text-2xl font-bold text-foreground">{beneficiaries.length}</p>
            <p className="text-sm text-muted-foreground mt-2">Family members</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Last Updated</p>
            <p className="text-2xl font-bold text-foreground">Today</p>
            <p className="text-sm text-primary mt-2">Review recommended annually</p>
          </CardContent>
        </Card>
      </div>

      {/* Beneficiaries */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Beneficiaries
              </CardTitle>
              <CardDescription>People who will inherit your assets</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Beneficiary
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-3 gap-4">
            {beneficiaries.map((beneficiary) => (
              <div 
                key={beneficiary.id}
                className="p-4 border border-border rounded-lg"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold">
                      {beneficiary.name.charAt(0)}
                    </span>
                  </div>
                  <Badge variant="outline">{beneficiary.percentage}%</Badge>
                </div>
                <h4 className="font-semibold text-foreground">{beneficiary.name}</h4>
                <p className="text-sm text-muted-foreground">{beneficiary.relationship}</p>
              </div>
            ))}
          </div>
          {totalAllocationPercentage !== 100 && (
            <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning" />
              <span className="text-sm text-warning">
                Total allocation is {totalAllocationPercentage}%. Adjust to equal 100%.
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Assets List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-primary" />
                Asset Registry
              </CardTitle>
              <CardDescription>All your assets and their allocations</CardDescription>
            </div>
            <Button 
              onClick={() => setShowAddAsset(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Asset
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {showAddAsset && (
            <div className="mb-6 p-4 border border-primary rounded-lg bg-primary/5">
              <h4 className="font-semibold text-foreground mb-4">Add New Asset</h4>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Asset Type</Label>
                  <select 
                    className="w-full p-2 border border-border rounded-lg bg-background text-foreground"
                    value={newAsset.type}
                    onChange={(e) => setNewAsset({ ...newAsset, type: e.target.value as Asset["type"] })}
                  >
                    <option value="property">Property</option>
                    <option value="bank">Bank Account</option>
                    <option value="investment">Investment</option>
                    <option value="insurance">Insurance</option>
                    <option value="vehicle">Vehicle</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Asset Name</Label>
                  <Input
                    placeholder="e.g., Fixed Deposit - HDFC"
                    value={newAsset.name}
                    onChange={(e) => setNewAsset({ ...newAsset, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Estimated Value (₹)</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 500000"
                    value={newAsset.value}
                    onChange={(e) => setNewAsset({ ...newAsset, value: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={handleAddAsset} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Add Asset
                </Button>
                <Button variant="outline" onClick={() => setShowAddAsset(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {assets.map((asset) => {
              const Icon = assetTypeIcons[asset.type]
              return (
                <div 
                  key={asset.id}
                  className="p-4 border border-border rounded-lg"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-foreground">{asset.name}</h4>
                          <Badge variant="outline" className="capitalize">{asset.type}</Badge>
                        </div>
                        <p className="text-lg font-bold text-foreground">₹{asset.value.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  {asset.allocation.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground mb-2">Allocation:</p>
                      <div className="flex flex-wrap gap-2">
                        {asset.allocation.map((alloc, index) => (
                          <Badge key={index} variant="secondary">
                            {alloc.name}: {alloc.percentage}%
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Security Notice */}
      <Card className="border-primary/50 bg-primary/5">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Your Will is Secure</h3>
              <p className="text-sm text-muted-foreground mb-4">
                All information is encrypted with 256-bit AES encryption. Only you and your designated nominees 
                can access this information. We recommend reviewing your digital will annually or after major 
                life events.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-primary border-primary">
                  <Lock className="w-3 h-3 mr-1" />
                  256-bit Encryption
                </Badge>
                <Badge variant="outline" className="text-primary border-primary">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Legally Valid
                </Badge>
                <Badge variant="outline" className="text-primary border-primary">
                  <Users className="w-3 h-3 mr-1" />
                  Nominee Access
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

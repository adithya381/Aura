"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { 
  Heart, 
  Footprints, 
  Apple, 
  Moon, 
  Dumbbell,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Droplets
} from "lucide-react"

export function HealthTracker() {
  const [healthData, setHealthData] = useState({
    steps: 7500,
    stepsGoal: 10000,
    water: 6,
    waterGoal: 8,
    sleep: 7,
    sleepGoal: 8,
    exercise: 45,
    exerciseGoal: 60,
    healthyMeals: 2,
    mealsGoal: 3
  })

  const healthScore = Math.round(
    ((healthData.steps / healthData.stepsGoal) * 20 +
    (healthData.water / healthData.waterGoal) * 20 +
    (healthData.sleep / healthData.sleepGoal) * 25 +
    (healthData.exercise / healthData.exerciseGoal) * 20 +
    (healthData.healthyMeals / healthData.mealsGoal) * 15)
  )

  const weeklyData = [
    { day: "Mon", steps: 8200, exercise: 30, sleep: 7 },
    { day: "Tue", steps: 6800, exercise: 45, sleep: 6.5 },
    { day: "Wed", steps: 9100, exercise: 60, sleep: 7.5 },
    { day: "Thu", steps: 7500, exercise: 0, sleep: 8 },
    { day: "Fri", steps: 5400, exercise: 30, sleep: 6 },
    { day: "Sat", steps: 11000, exercise: 90, sleep: 8 },
    { day: "Sun", steps: 7500, exercise: 45, sleep: 7 },
  ]

  const medicalExpenseImpact = healthScore > 75 ? "Low" : healthScore > 50 ? "Moderate" : "High"
  const expenseColor = healthScore > 75 ? "text-primary" : healthScore > 50 ? "text-warning" : "text-destructive"

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Health Tracker</h1>
          <p className="text-muted-foreground mt-1">
            Monitor health habits to optimize your medical expenses
          </p>
        </div>
        <Badge variant="outline" className={expenseColor}>
          Expected Medical Costs: {medicalExpenseImpact}
        </Badge>
      </div>

      {/* Health Score & Daily Overview */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader className="text-center">
            <CardTitle>Health Score</CardTitle>
            <CardDescription>Based on daily habits</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="relative w-40 h-40">
              <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 120 120">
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
                  strokeDasharray={`${healthScore * 3.14} ${100 * 3.14}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-foreground">{healthScore}</span>
                <span className="text-sm text-muted-foreground">out of 100</span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              {healthScore >= 75 ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-primary font-medium">Excellent Health</span>
                </>
              ) : healthScore >= 50 ? (
                <>
                  <TrendingUp className="w-5 h-5 text-warning" />
                  <span className="text-warning font-medium">Good Progress</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-5 h-5 text-destructive" />
                  <span className="text-destructive font-medium">Needs Attention</span>
                </>
              )}
            </div>
            <p className="text-sm text-muted-foreground text-center mt-4">
              Better health habits reduce long-term medical expenses by up to 40%
            </p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Today's Progress</CardTitle>
            <CardDescription>Track your daily health activities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Steps */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Footprints className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">Steps</span>
                </div>
                <span className="text-sm text-muted-foreground">{healthData.steps.toLocaleString()} / {healthData.stepsGoal.toLocaleString()}</span>
              </div>
              <Progress value={(healthData.steps / healthData.stepsGoal) * 100} className="h-2" />
            </div>

            {/* Water */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">Water Intake</span>
                </div>
                <span className="text-sm text-muted-foreground">{healthData.water} / {healthData.waterGoal} glasses</span>
              </div>
              <div className="flex gap-1">
                {Array.from({ length: healthData.waterGoal }).map((_, i) => (
                  <div 
                    key={i}
                    className={`flex-1 h-6 rounded ${i < healthData.water ? "bg-primary" : "bg-muted"}`}
                  />
                ))}
              </div>
            </div>

            {/* Sleep */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Moon className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">Sleep</span>
                </div>
                <span className="text-sm text-muted-foreground">{healthData.sleep} / {healthData.sleepGoal} hours</span>
              </div>
              <Progress value={(healthData.sleep / healthData.sleepGoal) * 100} className="h-2" />
            </div>

            {/* Exercise */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Dumbbell className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">Exercise</span>
                </div>
                <span className="text-sm text-muted-foreground">{healthData.exercise} / {healthData.exerciseGoal} minutes</span>
              </div>
              <Progress value={(healthData.exercise / healthData.exerciseGoal) * 100} className="h-2" />
            </div>

            {/* Healthy Meals */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Apple className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">Healthy Meals</span>
                </div>
                <span className="text-sm text-muted-foreground">{healthData.healthyMeals} / {healthData.mealsGoal} meals</span>
              </div>
              <div className="flex gap-2">
                {Array.from({ length: healthData.mealsGoal }).map((_, i) => (
                  <div 
                    key={i}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      i < healthData.healthyMeals ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Apple className="w-5 h-5" />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Overview</CardTitle>
          <CardDescription>Your health trends over the past week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {weeklyData.map((day, index) => (
              <div key={index} className="text-center">
                <p className="text-xs text-muted-foreground mb-2">{day.day}</p>
                <div className="space-y-1">
                  <div 
                    className="mx-auto w-8 rounded-t bg-primary/80"
                    style={{ height: `${(day.steps / 15000) * 100}px` }}
                  />
                  <div 
                    className="mx-auto w-8 rounded-b bg-primary/40"
                    style={{ height: `${(day.exercise / 120) * 50}px` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">{(day.steps / 1000).toFixed(1)}k</p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-primary/80" />
              <span className="text-sm text-muted-foreground">Steps</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-primary/40" />
              <span className="text-sm text-muted-foreground">Exercise</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Impact */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            Health & Financial Connection
          </CardTitle>
          <CardDescription>
            How your health habits impact your financial planning
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="text-sm text-muted-foreground">Estimated Annual Medical</p>
              <p className="text-2xl font-bold text-foreground mt-1">
                ₹{(healthScore > 75 ? 15000 : healthScore > 50 ? 35000 : 60000).toLocaleString()}
              </p>
              <p className="text-xs text-primary mt-2">
                {healthScore > 75 ? "Excellent health reduces costs" : "Improve habits to reduce costs"}
              </p>
            </div>
            <div className="p-4 bg-secondary/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Insurance Premium Impact</p>
              <p className="text-2xl font-bold text-foreground mt-1">
                {healthScore > 75 ? "-15%" : healthScore > 50 ? "Standard" : "+10%"}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Based on health risk assessment
              </p>
            </div>
            <div className="p-4 bg-secondary/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Long-term Savings</p>
              <p className="text-2xl font-bold text-foreground mt-1">
                ₹{(healthScore > 75 ? 500000 : healthScore > 50 ? 200000 : 0).toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Projected 10-year medical savings
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

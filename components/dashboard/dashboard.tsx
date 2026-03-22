"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { DashboardOverview } from "./dashboard-overview"
import { ExpenseTracker } from "./expense-tracker"
import { HealthTracker } from "./health-tracker"
import { HouseholdComparison } from "./household-comparison"
import { LoanManager } from "./loan-manager"
import { InvestmentPlanner } from "./investment-planner"
import { DigitalWill } from "./digital-will"
import type { UserProfile } from "@/app/page"

interface DashboardProps {
  userProfile: UserProfile
}

export type DashboardView = 
  | "overview" 
  | "expenses" 
  | "health" 
  | "comparison" 
  | "loans" 
  | "investments" 
  | "will"

export function Dashboard({ userProfile }: DashboardProps) {
  const [currentView, setCurrentView] = useState<DashboardView>("overview")

  const renderContent = () => {
    switch (currentView) {
      case "overview":
        return <DashboardOverview userProfile={userProfile} />
      case "expenses":
        return <ExpenseTracker userProfile={userProfile} />
      case "health":
        return <HealthTracker />
      case "comparison":
        return <HouseholdComparison userProfile={userProfile} />
      case "loans":
        return <LoanManager userProfile={userProfile} />
      case "investments":
        return <InvestmentPlanner userProfile={userProfile} />
      case "will":
        return <DigitalWill userProfile={userProfile} />
      default:
        return <DashboardOverview userProfile={userProfile} />
    }
  }

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView}
        userProfile={userProfile}
      />
      <main className="flex-1 overflow-auto">
        {renderContent()}
      </main>
    </div>
  )
}

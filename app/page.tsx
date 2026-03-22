"use client"

import { useState } from "react"
import { LandingPage } from "@/components/landing-page"
import { OnboardingFlow } from "@/components/onboarding/onboarding-flow"
import { Dashboard } from "@/components/dashboard/dashboard"

export type UserProfile = {
  name: string
  age: number
  email: string
  phone: string
  maritalStatus: "single" | "married" | "divorced" | "widowed"
  householdType: "single" | "couple" | "family" | "multi-generational"
  monthlyIncome: number
  occupation: string
  dependents: number
  documents: {
    pan?: string
    aadhar?: string
    driverLicense?: string
  }
}

export default function Home() {
  const [currentView, setCurrentView] = useState<"landing" | "onboarding" | "dashboard">("landing")
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)

  const handleStartOnboarding = () => {
    setCurrentView("onboarding")
  }

  const handleCompleteOnboarding = (profile: UserProfile) => {
    setUserProfile(profile)
    setCurrentView("dashboard")
  }

  const handleBackToLanding = () => {
    setCurrentView("landing")
  }

  if (currentView === "landing") {
    return <LandingPage onGetStarted={handleStartOnboarding} />
  }

  if (currentView === "onboarding") {
    return (
      <OnboardingFlow
        onComplete={handleCompleteOnboarding}
        onBack={handleBackToLanding}
      />
    )
  }

  return <Dashboard userProfile={userProfile!} />
}

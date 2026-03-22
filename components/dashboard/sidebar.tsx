"use client"

import { Button } from "@/components/ui/button"
import { 
  LayoutDashboard, 
  Wallet, 
  Heart, 
  GitCompare, 
  Landmark,
  TrendingUp,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight
} from "lucide-react"
import { useState } from "react"
import type { DashboardView } from "./dashboard"
import type { UserProfile } from "@/app/page"

interface SidebarProps {
  currentView: DashboardView
  onViewChange: (view: DashboardView) => void
  userProfile: UserProfile
}

export function Sidebar({ currentView, onViewChange, userProfile }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)

  const menuItems = [
    { id: "overview" as const, label: "Overview", icon: LayoutDashboard },
    { id: "expenses" as const, label: "Expenses", icon: Wallet },
    { id: "health" as const, label: "Health", icon: Heart },
    { id: "comparison" as const, label: "Compare", icon: GitCompare },
    { id: "loans" as const, label: "Loans", icon: Landmark },
    { id: "investments" as const, label: "Investments", icon: TrendingUp },
    { id: "will" as const, label: "Digital Will", icon: FileText },
  ]

  return (
    <aside className={`${collapsed ? "w-20" : "w-64"} bg-card border-r border-border flex flex-col transition-all duration-300`}>
      {/* Logo */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <span className="text-primary-foreground font-bold text-xl">A</span>
          </div>
          {!collapsed && (
            <span className="font-semibold text-xl text-foreground">Aura</span>
          )}
        </div>
        <Button 
          variant="ghost" 
          size="icon"
          className="h-8 w-8"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* User Info */}
      {!collapsed && (
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-primary font-semibold">
                {userProfile.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground truncate">{userProfile.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{userProfile.householdType}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentView === item.id
          return (
            <Button
              key={item.id}
              variant={isActive ? "secondary" : "ghost"}
              className={`w-full ${collapsed ? "justify-center px-2" : "justify-start"} ${
                isActive ? "bg-primary/10 text-primary hover:bg-primary/20" : ""
              }`}
              onClick={() => onViewChange(item.id)}
            >
              <Icon className={`h-5 w-5 ${collapsed ? "" : "mr-3"}`} />
              {!collapsed && <span>{item.label}</span>}
            </Button>
          )
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-border space-y-1">
        <Button variant="ghost" className={`w-full ${collapsed ? "justify-center px-2" : "justify-start"}`}>
          <Settings className={`h-5 w-5 ${collapsed ? "" : "mr-3"}`} />
          {!collapsed && <span>Settings</span>}
        </Button>
        <Button 
          variant="ghost" 
          className={`w-full ${collapsed ? "justify-center px-2" : "justify-start"} text-destructive hover:text-destructive hover:bg-destructive/10`}
          onClick={() => window.location.reload()}
        >
          <LogOut className={`h-5 w-5 ${collapsed ? "" : "mr-3"}`} />
          {!collapsed && <span>Log Out</span>}
        </Button>
      </div>
    </aside>
  )
}

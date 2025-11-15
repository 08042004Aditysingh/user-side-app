"use client"

import { useState } from "react"
import LoginPage from "@/components/auth/login-page"
import SignupPage from "@/components/auth/signup-page"
import Dashboard from "@/components/dashboard/dashboard"
import { CardsProvider } from "@/components/cards/cards-context"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<"login" | "signup" | "dashboard">("login")
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleLogin = () => {
    setIsLoggedIn(true)
    setCurrentPage("dashboard")
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentPage("login")
  }

  if (isLoggedIn) {
    return (
      <CardsProvider>
        <Dashboard onLogout={handleLogout} />
      </CardsProvider>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950">
      {currentPage === "login" && <LoginPage onLogin={handleLogin} onSwitchToSignup={() => setCurrentPage("signup")} />}
      {currentPage === "signup" && (
        <SignupPage onSignup={handleLogin} onSwitchToLogin={() => setCurrentPage("login")} />
      )}
    </div>
  )
}

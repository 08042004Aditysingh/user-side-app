"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { LogOut, CreditCard, Send, Download } from "@/components/icons"
import PaymentFlow from "@/components/payment/payment-flow"
import MyCards from "@/components/cards/my-cards"
import AddCardFlow from "@/components/cards/add-card-flow"

interface DashboardProps {
  onLogout: () => void
}

type DashboardView = "home" | "payment" | "my-cards" | "add-card"

export default function Dashboard({ onLogout }: DashboardProps) {
  const [currentView, setCurrentView] = useState<DashboardView>("home")

  const getTotalCards = () => {
    const cards = JSON.parse(localStorage.getItem("cardguard_cards") || "[]")
    return cards.length
  }

  const getTotalPayments = () => {
    const payments = JSON.parse(localStorage.getItem("cardguard_payments") || "[]")
    return payments.length
  }

  const downloadCardsExcel = () => {
    const cards = JSON.parse(localStorage.getItem("cardguard_cards") || "[]")
    if (cards.length === 0) {
      alert("No cards to download")
      return
    }

    const headers = ["Card Holder", "Card Number", "Expiry", "Card Type", "Added Date"]
    const rows = cards.map((card: any) => [
      card.holder,
      `****${card.number.slice(-4)}`,
      card.expiry,
      card.type,
      new Date(card.addedDate).toLocaleString(),
    ])

    const csv = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `cardguard_cards_${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const downloadPaymentsExcel = () => {
    const payments = JSON.parse(localStorage.getItem("cardguard_payments") || "[]")
    if (payments.length === 0) {
      alert("No payments to download")
      return
    }

    const headers = ["Transaction ID", "Amount", "Recipient", "Email", "Card Used", "Timestamp"]
    const rows = payments.map((payment: any) => [
      payment.transactionId,
      `$${payment.amount}`,
      payment.recipientName,
      payment.recipientEmail,
      `****${payment.cardNumber.slice(-4)}`,
      payment.timestamp,
    ])

    const csv = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `cardguard_payments_${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-blue-950 dark:to-purple-950">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-black/40 border-b border-white/30 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center shadow-lg">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              CardGuard
            </h1>
          </div>
          <Button
            onClick={onLogout}
            variant="outline"
            className="flex items-center gap-2 rounded-xl bg-white/50 dark:bg-white/10 hover:bg-white/70 dark:hover:bg-white/20 border-white/30"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {currentView === "home" && (
          <div className="space-y-10 animate-fade-in">
            {/* Welcome Section */}
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold text-gray-800 dark:text-white mb-3">Welcome to CardGuard</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">Secure, simple, and soothing card management</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* <div className="glass dark:glass-dark p-6 rounded-3xl">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Total Cards</p>
                <p className="text-4xl font-bold text-gray-900 dark:text-white">{getTotalCards()}</p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">Cards saved in your wallet</p>
              </div>
              <div className="glass dark:glass-dark p-6 rounded-3xl">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Total Payments</p>
                <p className="text-4xl font-bold text-gray-900 dark:text-white">{getTotalPayments()}</p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">Transactions completed</p>
              </div> */}
            </div>

            {/* CTA Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              {/* Make Payment CTA */}
              <div onClick={() => setCurrentView("payment")} className="group cursor-pointer">
                <div className="glass dark:glass-dark p-8 rounded-3xl hover:shadow-xl transition-all duration-300 h-full flex flex-col items-center justify-center text-center hover:scale-105 transform">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-200 to-teal-400 dark:from-emerald-900/40 dark:to-teal-700/40 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Send className="w-10 h-10 text-emerald-600 dark:text-emerald-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Make Payment</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">Send money securely with your card</p>
                  <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-xl shadow-lg">
                    Start Payment
                  </Button>
                </div>
              </div>

              <div onClick={() => setCurrentView("add-card")} className="group cursor-pointer">
                <div className="glass dark:glass-dark p-8 rounded-3xl hover:shadow-xl transition-all duration-300 h-full flex flex-col items-center justify-center text-center hover:scale-105 transform">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-200 to-orange-400 dark:from-amber-900/40 dark:to-orange-700/40 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <CreditCard className="w-10 h-10 text-amber-600 dark:text-amber-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Add Card</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">Add a new payment card with LUHN validation</p>
                  <Button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl shadow-lg">
                    Add New Card
                  </Button>
                </div>
              </div>

              {/* My Cards CTA */}
              <div onClick={() => setCurrentView("my-cards")} className="group cursor-pointer">
                <div className="glass dark:glass-dark p-8 rounded-3xl hover:shadow-xl transition-all duration-300 h-full flex flex-col items-center justify-center text-center hover:scale-105 transform">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-200 to-indigo-400 dark:from-violet-900/40 dark:to-indigo-700/40 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <CreditCard className="w-10 h-10 text-violet-600 dark:text-violet-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">My Cards</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">Manage and share your payment cards</p>
                  <Button className="bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-600 hover:to-indigo-600 text-white rounded-xl shadow-lg">
                    View Cards
                  </Button>
                </div>
              </div>
            </div>

            {/* Download Section */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* <button
                onClick={downloadCardsExcel}
                className="glass dark:glass-dark p-6 rounded-3xl hover:shadow-lg transition-all flex items-center justify-between group"
              >
                <div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Download Cards Data</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white mt-1">Export as CSV</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-200 to-blue-400 dark:from-blue-900/40 dark:to-blue-700/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Download className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                </div>
              </button> */}

              {/* <button
                onClick={downloadPaymentsExcel}
                className="glass dark:glass-dark p-6 rounded-3xl hover:shadow-lg transition-all flex items-center justify-between group"
              >
                <div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Download Payments Data</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white mt-1">Export as CSV</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-200 to-purple-400 dark:from-purple-900/40 dark:to-purple-700/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Download className="w-6 h-6 text-purple-600 dark:text-purple-300" />
                </div>
              </button> */}
            </div>
          </div>
        )}

        {currentView === "payment" && <PaymentFlow onBack={() => setCurrentView("home")} />}

        {currentView === "add-card" && <AddCardFlow onBack={() => setCurrentView("home")} />}

        {currentView === "my-cards" && <MyCards onBack={() => setCurrentView("home")} />}
      </main>
    </div>
  )
}

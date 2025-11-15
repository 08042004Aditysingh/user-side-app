"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, AlertTriangle, TrendingUp, CheckCircle, Zap, Shield } from "@/components/icons"

interface AnomalyDashboardProps {
  onBack: () => void
}

const transactionData = [
  { time: "00:00", normal: 45, anomaly: 12 },
  { time: "04:00", normal: 52, anomaly: 8 },
  { time: "08:00", normal: 78, anomaly: 15 },
  { time: "12:00", normal: 95, anomaly: 22 },
  { time: "16:00", normal: 88, anomaly: 18 },
  { time: "20:00", normal: 72, anomaly: 25 },
  { time: "24:00", normal: 65, anomaly: 14 },
]

const anomalies = [
  {
    id: 1,
    type: "Unusual Location",
    description: "Transaction from New York detected",
    severity: "high",
    time: "2 hours ago",
    card: "•••• 4242",
    icon: "📍",
  },
  {
    id: 2,
    type: "High Amount",
    description: "Large transaction of $5,000 detected",
    severity: "medium",
    time: "4 hours ago",
    card: "•••• 5555",
    icon: "💰",
  },
  {
    id: 3,
    type: "Rapid Transactions",
    description: "5 transactions in 10 minutes",
    severity: "medium",
    time: "6 hours ago",
    card: "•••• 4242",
    icon: "⚡",
  },
  {
    id: 4,
    type: "New Merchant",
    description: "First transaction with this merchant",
    severity: "low",
    time: "8 hours ago",
    card: "•••• 3782",
    icon: "🏪",
  },
]

function SimpleLineChart() {
  const maxValue = 100
  const points = transactionData.map((d, i) => ({
    x: (i / (transactionData.length - 1)) * 100,
    normalY: (d.normal / maxValue) * 80 + 10,
    anomalyY: (d.anomaly / maxValue) * 80 + 10,
  }))

  const normalPath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.normalY}`).join(" ")
  const anomalyPath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.anomalyY}`).join(" ")

  return (
    <svg viewBox="0 0 100 100" className="w-full h-64" preserveAspectRatio="none">
      <defs>
        <linearGradient id="normalGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="anomalyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={normalPath} stroke="#14b8a6" strokeWidth="0.5" fill="none" />
      <path d={anomalyPath} stroke="#ef4444" strokeWidth="0.5" fill="none" />
    </svg>
  )
}

function SimpleBarChart() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-64" preserveAspectRatio="none">
      {transactionData.map((d, i) => {
        const x = (i / transactionData.length) * 100
        const barWidth = (100 / transactionData.length) * 0.7
        const height = (d.anomaly / 25) * 80
        return (
          <rect
            key={i}
            x={x + (100 / transactionData.length - barWidth) / 2}
            y={100 - height}
            width={barWidth}
            height={height}
            fill="#4f46e5"
            opacity="0.8"
          />
        )
      })}
    </svg>
  )
}

export default function AnomalyDashboard({ onBack }: AnomalyDashboardProps) {
  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button onClick={onBack} variant="outline" size="icon" className="rounded-lg bg-transparent">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Shield className="w-8 h-8 text-teal-500" />
            Anomaly Detection
          </h2>
          <p className="text-gray-600 dark:text-gray-400">Monitor suspicious transactions and security alerts</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {/* Total Anomalies */}
        <Card className="glass dark:glass-dark p-6 animate-slide-in-up hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 font-semibold">Total Anomalies</p>
              <p className="text-3xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                24
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-400 to-orange-500 flex items-center justify-center shadow-lg">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        {/* This Month */}
        <Card className="glass dark:glass-dark p-6 animate-slide-in-up hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 font-semibold">This Month</p>
              <p className="text-3xl font-bold bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">
                8
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        {/* Resolved */}
        <Card className="glass dark:glass-dark p-6 animate-slide-in-up hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 font-semibold">Resolved</p>
              <p className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                20
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        {/* Detection Rate */}
        <Card className="glass dark:glass-dark p-6 animate-slide-in-up hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 font-semibold">Detection Rate</p>
              <p className="text-3xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                98.5%
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Transaction Trend */}
        <Card className="glass dark:glass-dark p-6 animate-slide-in-up">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Transaction Trend</h3>
          <SimpleLineChart />
          <div className="flex gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-teal-500" />
              <span className="text-gray-600 dark:text-gray-400">Normal</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-gray-600 dark:text-gray-400">Anomaly</span>
            </div>
          </div>
        </Card>

        {/* Anomaly Distribution */}
        <Card className="glass dark:glass-dark p-6 animate-slide-in-up">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Anomaly Distribution</h3>
          <SimpleBarChart />
          <div className="flex items-center gap-2 mt-4 text-sm">
            <div className="w-3 h-3 rounded-full bg-indigo-500" />
            <span className="text-gray-600 dark:text-gray-400">Anomalies</span>
          </div>
        </Card>
      </div>

      {/* Anomalies List */}
      <Card className="glass dark:glass-dark p-6 animate-slide-in-up">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Recent Anomalies</h3>

        <div className="space-y-3">
          {anomalies.map((anomaly, index) => (
            <div
              key={anomaly.id}
              className="flex items-start justify-between p-4 bg-white/30 dark:bg-black/30 rounded-2xl hover:bg-white/50 dark:hover:bg-black/50 transition-all duration-200 border border-white/20 dark:border-white/10 hover:border-white/40 dark:hover:border-white/20 group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-4 flex-1">
                <div className="text-3xl mt-1">{anomaly.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{anomaly.type}</h4>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide ${
                        anomaly.severity === "high"
                          ? "bg-gradient-to-r from-red-400 to-red-600 text-white shadow-lg"
                          : anomaly.severity === "medium"
                            ? "bg-gradient-to-r from-amber-400 to-orange-600 text-white shadow-lg"
                            : "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white shadow-lg"
                      }`}
                    >
                      {anomaly.severity}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{anomaly.description}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-gray-400" />
                      {anomaly.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-gray-400" />
                      Card: {anomaly.card}
                    </span>
                  </div>
                </div>
              </div>
              <Button
                size="sm"
                className="rounded-lg bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white font-semibold whitespace-nowrap ml-4 transition-all duration-200 group-hover:shadow-lg"
              >
                Review
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Security Tips */}
      <Card className="glass dark:glass-dark p-6 mt-8 animate-slide-in-up bg-gradient-to-br from-teal-500/10 to-indigo-500/10 border-teal-500/20">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-teal-500" />
          Security Tips
        </h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="flex gap-3">
            <span className="text-2xl">🔐</span>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Enable 2FA</p>
              <p className="text-gray-600 dark:text-gray-400">Add an extra layer of security to your account</p>
            </div>
          </div>
          <div className="flex gap-3">
            <span className="text-2xl">📱</span>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Monitor Alerts</p>
              <p className="text-gray-600 dark:text-gray-400">Get instant notifications for suspicious activity</p>
            </div>
          </div>
          <div className="flex gap-3">
            <span className="text-2xl">🛡️</span>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Review Regularly</p>
              <p className="text-gray-600 dark:text-gray-400">Check your transactions and anomaly reports</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

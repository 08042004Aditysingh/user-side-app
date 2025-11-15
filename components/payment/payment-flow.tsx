"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Check, Loader2, Copy } from "@/components/icons"

interface PaymentFlowProps {
  onBack: () => void
}

type PaymentStep = "amount" | "payment-details" | "confirm" | "success"

interface PaymentDetails {
  amount: string
  recipientName: string
  recipientEmail: string
  cardNumber: string
  cardExpiry: string
  cardCVV: string
  selectedCard: string
}

interface SuccessData extends PaymentDetails {
  transactionId: string
  timestamp: string
}

function savePaymentToLocalStorage(payment: {
  transactionId: string
  timestamp: string
  amount: string
  recipientName: string
  recipientEmail: string
  cardNumber: string
  cardExpiry: string
}) {
  if (typeof window !== "undefined") {
    const existingPayments = JSON.parse(localStorage.getItem("cardguard_payments") || "[]")
    existingPayments.push(payment)
    localStorage.setItem("cardguard_payments", JSON.stringify(existingPayments))
  }
}

export default function PaymentFlow({ onBack }: PaymentFlowProps) {
  const [step, setStep] = useState<PaymentStep>("amount")
  const [isProcessing, setIsProcessing] = useState(false)
  const [successData, setSuccessData] = useState<SuccessData | null>(null)

  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails>({
    amount: "",
    recipientName: "",
    recipientEmail: "",
    cardNumber: "",
    cardExpiry: "",
    cardCVV: "",
    selectedCard: "visa-4242",
  })

  const handleAmountSubmit = () => {
    if (paymentDetails.amount && Number.parseFloat(paymentDetails.amount) > 0) {
      setStep("payment-details")
    }
  }

  const handlePaymentDetailsSubmit = () => {
    if (
      paymentDetails.recipientName &&
      paymentDetails.recipientEmail &&
      paymentDetails.cardNumber &&
      paymentDetails.cardExpiry &&
      paymentDetails.cardCVV
    ) {
      setStep("confirm")
    }
  }

  const handleConfirmPayment = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2500))

    // Generate transaction ID and timestamp
    const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    const timestamp = new Date().toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })

    savePaymentToLocalStorage({
      transactionId,
      timestamp,
      amount: paymentDetails.amount,
      recipientName: paymentDetails.recipientName,
      recipientEmail: paymentDetails.recipientEmail,
      cardNumber: paymentDetails.cardNumber,
      cardExpiry: paymentDetails.cardExpiry,
    })

    await fetch("https://beproj-backend0.onrender.com/api/payments/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...paymentDetails,
      transactionId,
      timestamp,
    }),
  });

    setSuccessData({
      ...paymentDetails,
      transactionId,
      timestamp,
    })

    setIsProcessing(false)
    setStep("success")
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button onClick={onBack} variant="outline" size="icon" className="rounded-lg bg-transparent">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Make Payment</h2>
          <p className="text-gray-600 dark:text-gray-400">
            {step === "success"
              ? "Complete"
              : `Step ${step === "amount" ? 1 : step === "payment-details" ? 2 : 3} of 3`}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      {step !== "success" && (
        <div className="flex gap-2 mb-8">
          {["amount", "payment-details", "confirm"].map((s, i) => (
            <div
              key={s}
              className={`h-1 flex-1 rounded-full transition-all ${
                ["amount", "payment-details", "confirm"].indexOf(step) >= i
                  ? "bg-gradient-to-r from-teal-500 to-indigo-600"
                  : "bg-gray-200 dark:bg-gray-700"
              }`}
            />
          ))}
        </div>
      )}

      {/* Step 1: Amount */}
      {step === "amount" && (
        <Card className="glass dark:glass-dark p-8 animate-slide-in-up">
          <div className="space-y-6">
            <div>
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                Amount to Send
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-900 dark:text-white">
                  $
                </span>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={paymentDetails.amount}
                  onChange={(e) => setPaymentDetails({ ...paymentDetails, amount: e.target.value })}
                  className="bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-16 px-4 pl-10 text-2xl font-bold"
                  step="0.01"
                  min="0"
                />
              </div>
            </div>

            <Button
              onClick={handleAmountSubmit}
              disabled={!paymentDetails.amount || Number.parseFloat(paymentDetails.amount) <= 0}
              className="w-full h-12 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white font-semibold rounded-xl"
            >
              Continue
            </Button>
          </div>
        </Card>
      )}

      {/* Step 2: Payment Details */}
      {step === "payment-details" && (
        <Card className="glass dark:glass-dark p-8 animate-slide-in-up">
          <div className="space-y-6">
            {/* Recipient Details */}
            <div className="space-y-4 pb-6 border-b border-white/20 dark:border-white/10">
              <h3 className="font-semibold text-gray-900 dark:text-white">Recipient Details</h3>
              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  Recipient Name
                </label>
                <Input
                  type="text"
                  placeholder="John Doe"
                  value={paymentDetails.recipientName}
                  onChange={(e) => setPaymentDetails({ ...paymentDetails, recipientName: e.target.value })}
                  className="bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  Recipient Email
                </label>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  value={paymentDetails.recipientEmail}
                  onChange={(e) => setPaymentDetails({ ...paymentDetails, recipientEmail: e.target.value })}
                  className="bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4"
                />
              </div>
            </div>

            {/* Card Details */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">Card Details</h3>

              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Card Number</label>
                <Input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={paymentDetails.cardNumber}
                  onChange={(e) => {
                    let value = e.target.value.replace(/\s/g, "")
                    value = value.replace(/(\d{4})/g, "$1 ").trim()
                    setPaymentDetails({ ...paymentDetails, cardNumber: value })
                  }}
                  maxLength="19"
                  className="bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                    Expiry Date
                  </label>
                  <Input
                    type="text"
                    placeholder="MM/YY"
                    value={paymentDetails.cardExpiry}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, "")
                      if (value.length >= 2) {
                        value = value.slice(0, 2) + "/" + value.slice(2, 4)
                      }
                      setPaymentDetails({ ...paymentDetails, cardExpiry: value })
                    }}
                    maxLength="5"
                    className="bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4 font-mono"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">CVV</label>
                  <Input
                    type="text"
                    placeholder="123"
                    value={paymentDetails.cardCVV}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "")
                      setPaymentDetails({ ...paymentDetails, cardCVV: value })
                    }}
                    maxLength="4"
                    className="bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4 font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={() => setStep("amount")} variant="outline" className="flex-1 h-12 rounded-xl">
                Back
              </Button>
              <Button
                onClick={handlePaymentDetailsSubmit}
                disabled={
                  !paymentDetails.recipientName ||
                  !paymentDetails.recipientEmail ||
                  !paymentDetails.cardNumber ||
                  !paymentDetails.cardExpiry ||
                  !paymentDetails.cardCVV
                }
                className="flex-1 h-12 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white font-semibold rounded-xl"
              >
                Continue
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Step 3: Confirm */}
      {step === "confirm" && (
        <Card className="glass dark:glass-dark p-8 animate-slide-in-up">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Review Payment</h3>

            <div className="bg-white/30 dark:bg-black/30 rounded-xl p-6 space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Amount</span>
                <span className="font-bold text-gray-900 dark:text-white">${paymentDetails.amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Recipient</span>
                <span className="font-bold text-gray-900 dark:text-white">{paymentDetails.recipientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Email</span>
                <span className="font-bold text-gray-900 dark:text-white">{paymentDetails.recipientEmail}</span>
              </div>
              <div className="border-t border-white/20 dark:border-white/10 pt-4 flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Card</span>
                <span className="font-bold text-gray-900 dark:text-white">
                  {paymentDetails.cardNumber.slice(-4).padStart(paymentDetails.cardNumber.length, "•")}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={() => setStep("payment-details")} variant="outline" className="flex-1 h-12 rounded-xl">
                Back
              </Button>
              <Button
                onClick={handleConfirmPayment}
                disabled={isProcessing}
                className="flex-1 h-12 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Confirm Payment"
                )}
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Success Screen */}
      {step === "success" && successData && (
        <Card className="glass dark:glass-dark p-8 animate-scale-in">
          <div className="space-y-8">
            {/* Success Icon */}
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center animate-pulse-glow">
                <Check className="w-12 h-12 text-white" />
              </div>
            </div>

            {/* Success Message */}
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">Payment Successful!</h3>
              <p className="text-gray-600 dark:text-gray-400">
                ${successData.amount} has been sent to {successData.recipientName}
              </p>
            </div>

            {/* Transaction Details */}
            <div className="bg-white/30 dark:bg-black/30 rounded-xl p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Transaction ID</p>
                  <div className="flex items-center gap-2">
                    <p className="font-mono text-sm font-semibold text-gray-900 dark:text-white break-all">
                      {successData.transactionId}
                    </p>
                    <button
                      onClick={() => copyToClipboard(successData.transactionId)}
                      className="p-1 hover:bg-white/20 rounded transition-colors"
                      title="Copy transaction ID"
                    >
                      <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Timestamp</p>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{successData.timestamp}</p>
                </div>
              </div>

              <div className="border-t border-white/20 dark:border-white/10 pt-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Amount</span>
                  <span className="font-bold text-gray-900 dark:text-white">${successData.amount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Recipient</span>
                  <span className="font-bold text-gray-900 dark:text-white">{successData.recipientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Email</span>
                  <span className="font-bold text-gray-900 dark:text-white">{successData.recipientEmail}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Card Used</span>
                  <span className="font-bold text-gray-900 dark:text-white">
                    {successData.cardNumber.slice(-4).padStart(successData.cardNumber.length, "•")}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={() => copyToClipboard(successData.transactionId)}
                variant="outline"
                className="flex-1 h-12 rounded-xl"
              >
                Copy Details
              </Button>
              <Button
                onClick={onBack}
                className="flex-1 h-12 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white font-semibold rounded-xl"
              >
                Back to Dashboard
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

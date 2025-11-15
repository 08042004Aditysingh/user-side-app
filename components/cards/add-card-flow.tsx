"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ArrowLeft, AlertCircle, CheckCircle, Sparkles } from "@/components/icons"
import { useCards } from "@/components/cards/cards-context"

interface AddCardFlowProps {
  onBack: () => void
}

// LUHN Algorithm Implementation
function validateLuhn(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, "")
  if (digits.length < 13 || digits.length > 19) return false

  let sum = 0
  let isEven = false

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number.parseInt(digits[i], 10)

    if (isEven) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }

    sum += digit
    isEven = !isEven
  }

  return sum % 10 === 0
}

// Get card type from number
function getCardType(cardNumber: string): string {
  const digits = cardNumber.replace(/\D/g, "")
  if (digits.startsWith("4")) return "visa"
  if (digits.startsWith("5")) return "mastercard"
  if (digits.startsWith("3")) return "amex"
  if (digits.startsWith("6")) return "discover"
  return "visa"
}

// Get vibrant gradient based on card type
function getCardGradient(cardNumber: string): string {
  const type = getCardType(cardNumber)
  const gradients: Record<string, string> = {
    visa: "bg-gradient-to-br from-blue-400 via-cyan-400 to-teal-600",
    mastercard: "bg-gradient-to-br from-red-400 via-orange-400 to-yellow-500",
    amex: "bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500",
    discover: "bg-gradient-to-br from-orange-400 via-amber-400 to-yellow-500",
  }
  return gradients[type] || gradients.visa
}

export default function AddCardFlow({ onBack }: AddCardFlowProps) {
  const { addCard } = useCards()
  const [cardNumber, setCardNumber] = useState("")
  const [cardHolder, setCardHolder] = useState("")
  const [expiryMonth, setExpiryMonth] = useState("")
  const [expiryYear, setExpiryYear] = useState("")
  const [cvv, setCvv] = useState("")
  const [isValid, setIsValid] = useState(false)
  const [luhnError, setLuhnError] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "")
    const formatted = digits.replace(/(\d{4})/g, "$1 ").trim()
    return formatted
  }

  // Handle card number change
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value)
    setCardNumber(formatted)

    // Check LUHN validation
    if (formatted.replace(/\s/g, "").length >= 13) {
      const isLuhnValid = validateLuhn(formatted)
      setLuhnError(!isLuhnValid)
    } else {
      setLuhnError(false)
    }
  }

  // Check if form is valid
  useEffect(() => {
    const isFormValid =
      cardNumber.replace(/\s/g, "").length >= 13 &&
      !luhnError &&
      cardHolder.trim() !== "" &&
      expiryMonth !== "" &&
      expiryYear !== "" &&
      cvv.length === 3

    setIsValid(isFormValid)
  }, [cardNumber, cardHolder, expiryMonth, expiryYear, cvv, luhnError])

  const handleAddCard = () => {
    if (isValid) {
      const newCard = {
        id: Date.now().toString(),
        number: cardNumber,
        holder: cardHolder,
        expiry: `${expiryMonth}/${expiryYear}`,
        type: getCardType(cardNumber) as "visa" | "mastercard" | "amex" | "discover",
        gradient: getCardGradient(cardNumber),
      }
      addCard(newCard)
      setIsAdded(true)
      setTimeout(() => {
        onBack()
      }, 2000)
    }
  }

  if (isAdded) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="glass dark:glass-dark p-8 animate-scale-in text-center">
          <div className="space-y-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center mx-auto animate-pulse-glow">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Card Added Successfully!</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Your {getCardType(cardNumber).charAt(0).toUpperCase() + getCardType(cardNumber).slice(1)} ending in{" "}
                {cardNumber.slice(-4)} has been added
              </p>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button onClick={onBack} variant="outline" size="icon" className="rounded-lg bg-transparent">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Add New Card</h2>
          <p className="text-gray-600 dark:text-gray-400">Secure card validation with LUHN algorithm</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form */}
        <Card className="glass dark:glass-dark p-8 animate-slide-in-up h-fit">
          <div className="space-y-6">
            {/* Card Number */}
            <div>
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Card Number</label>
              <div className="relative">
                <Input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  maxLength="19"
                  className={`bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4 font-mono transition-all ${
                    luhnError && cardNumber.replace(/\s/g, "").length >= 13
                      ? "border-red-500 dark:border-red-500 bg-red-50/30 dark:bg-red-950/20"
                      : ""
                  }`}
                />
                {luhnError && cardNumber.replace(/\s/g, "").length >= 13 && (
                  <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500 animate-pulse" />
                )}
              </div>
              {luhnError && cardNumber.replace(/\s/g, "").length >= 13 && (
                <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-slide-in-down">
                  <AlertCircle className="w-4 h-4" />
                  Invalid card number (LUHN validation failed)
                </p>
              )}
              {!luhnError && cardNumber.replace(/\s/g, "").length >= 13 && (
                <p className="text-emerald-500 text-sm mt-2 flex items-center gap-1 animate-slide-in-down">
                  <CheckCircle className="w-4 h-4" />
                  {getCardType(cardNumber).charAt(0).toUpperCase() + getCardType(cardNumber).slice(1)} - Valid card
                  number
                </p>
              )}
            </div>

            {/* Card Holder */}
            <div>
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                Card Holder Name
              </label>
              <Input
                type="text"
                placeholder="John Doe"
                value={cardHolder}
                onChange={(e) => setCardHolder(e.target.value)}
                className="bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4"
              />
            </div>

            {/* Expiry and CVV */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Month</label>
                <Input
                  type="text"
                  placeholder="MM"
                  value={expiryMonth}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "").slice(0, 2)
                    if (val === "" || (Number(val) >= 1 && Number(val) <= 12)) {
                      setExpiryMonth(val)
                    }
                  }}
                  maxLength="2"
                  className="bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4 text-center font-semibold"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Year</label>
                <Input
                  type="text"
                  placeholder="YY"
                  value={expiryYear}
                  onChange={(e) => setExpiryYear(e.target.value.replace(/\D/g, "").slice(0, 2))}
                  maxLength="2"
                  className="bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4 text-center font-semibold"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">CVV</label>
                <Input
                  type="text"
                  placeholder="123"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                  maxLength="3"
                  className="bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4 text-center font-semibold"
                />
              </div>
            </div>

            {/* Add Button */}
            <Button
              onClick={handleAddCard}
              disabled={!isValid}
              className="w-full h-12 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Save Card
            </Button>
          </div>
        </Card>

        {/* Live Preview */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-teal-500" />
              Card Preview
            </h3>

            {/* Card Visual - Vibrant & Cute */}
            <div
              className={`${getCardGradient(cardNumber)} rounded-3xl p-8 text-white shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-3xl relative overflow-hidden`}
            >
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12 blur-2xl" />

              <div className="relative space-y-8">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="text-xs opacity-75 mb-2 font-semibold tracking-wider">CARD NUMBER</p>
                    <p className="text-2xl font-mono tracking-widest font-bold">
                      {cardNumber || "•••• •••• •••• ••••"}
                    </p>
                  </div>
                  <div className="text-4xl">💳</div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs opacity-75 font-semibold tracking-wider">CARD HOLDER</p>
                    <p className="text-xl font-semibold tracking-wide">{cardHolder.toUpperCase() || "YOUR NAME"}</p>
                  </div>

                  <div className="flex justify-between items-end pt-4 border-t border-white/30">
                    <div>
                      <p className="text-xs opacity-75 font-semibold tracking-wider">EXPIRES</p>
                      <p className="text-lg font-mono font-bold">
                        {expiryMonth || "MM"}/{expiryYear || "YY"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs opacity-75 font-semibold tracking-wider">CVV</p>
                      <p className="text-lg font-mono font-bold">{cvv ? "•••" : "•••"}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs opacity-75 font-semibold tracking-wider">TYPE</p>
                      <p className="text-sm font-bold">{getCardType(cardNumber).toUpperCase()}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Validation Status */}
          <div className="glass dark:glass-dark p-6 rounded-2xl space-y-3">
            <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Validation Status</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/20 transition-colors">
                {!luhnError && cardNumber.replace(/\s/g, "").length >= 13 ? (
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
                <span className="text-sm text-gray-600 dark:text-gray-400">Card number valid (LUHN)</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/20 transition-colors">
                {cardHolder.trim() !== "" ? (
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
                <span className="text-sm text-gray-600 dark:text-gray-400">Card holder name</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/20 transition-colors">
                {expiryMonth && expiryYear ? (
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
                <span className="text-sm text-gray-600 dark:text-gray-400">Expiry date</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/20 transition-colors">
                {cvv.length === 3 ? (
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
                <span className="text-sm text-gray-600 dark:text-gray-400">CVV (3 digits)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

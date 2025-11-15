"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { X, Download, Copy, Check } from "@/components/icons"

interface QRCodeModalProps {
  card: {
    id: string
    number: string
    holder: string
    expiry: string
    type: string
  }
  onClose: () => void
}

// Simple QR Code generator using a data URL
function generateQRCode(text: string): string {
  const encodedText = encodeURIComponent(text)
  return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodedText}`
}

export default function QRCodeModal({ card, onClose }: QRCodeModalProps) {
  const [isDownloading, setIsDownloading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [qrCodeUrl, setQrCodeUrl] = useState("")

  useEffect(() => {
    // Generate QR code with card information
    const cardInfo = `CardGuard|${card.number}|${card.holder}|${card.expiry}|${card.type}`
    setQrCodeUrl(generateQRCode(cardInfo))
  }, [card])

  const handleDownloadPDF = async () => {
    setIsDownloading(true)
    // Simulate PDF generation
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Create a PDF-like download with card details
    const cardData = `
╔════════════════════════════════════════╗
║         CARDGUARD - CARD INFO          ║
╚════════════════════════════════════════╝

Card Number:  ${card.number}
Card Holder:  ${card.holder}
Expiry Date:  ${card.expiry}
Card Type:    ${card.type.toUpperCase()}

Generated:    ${new Date().toLocaleString()}

This card information was shared via QR code.
For security, please keep this file safe.

════════════════════════════════════════
    `

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(cardData))
    element.setAttribute("download", `CardGuard-${card.number.slice(-4)}-${new Date().getTime()}.txt`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)

    setIsDownloading(false)
  }

  const handleCopyCardInfo = () => {
    const cardInfo = `${card.number} | ${card.holder} | ${card.expiry}`
    navigator.clipboard.writeText(cardInfo)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <Card className="glass dark:glass-dark p-8 max-w-md w-full animate-scale-in relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6">
          {/* Title */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Share Card</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Scan this QR code to download card details as PDF
            </p>
          </div>

          {/* QR Code */}
          <div className="bg-white rounded-2xl p-6 flex items-center justify-center shadow-lg">
            {qrCodeUrl && (
              <img
                src={qrCodeUrl || "/placeholder.svg"}
                alt="Card QR Code"
                className="w-64 h-64 rounded-xl"
                onError={() => {
                  // Fallback if QR code fails to load
                  console.error("Failed to load QR code")
                }}
              />
            )}
          </div>

          {/* Card Info */}
          <div className="bg-white/30 dark:bg-black/30 rounded-2xl p-4 space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Card</span>
              <span className="font-mono font-semibold text-gray-900 dark:text-white">{card.number}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Holder</span>
              <span className="font-semibold text-gray-900 dark:text-white">{card.holder}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Expires</span>
              <span className="font-semibold text-gray-900 dark:text-white">{card.expiry}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Type</span>
              <span className="font-semibold text-gray-900 dark:text-white uppercase">{card.type}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <Button
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="w-full h-12 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-200"
            >
              <Download className="w-4 h-4" />
              {isDownloading ? "Generating..." : "Download as PDF"}
            </Button>

            <Button
              onClick={handleCopyCardInfo}
              variant="outline"
              className="w-full h-12 rounded-xl bg-transparent flex items-center justify-center gap-2 transition-all duration-200"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Card Info
                </>
              )}
            </Button>

            <Button onClick={onClose} variant="outline" className="w-full h-12 rounded-xl bg-transparent">
              Close
            </Button>
          </div>

          {/* Security Note */}
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-3 text-xs text-amber-800 dark:text-amber-200">
            Keep your card information secure. Only share QR codes with trusted recipients.
          </div>
        </div>
      </Card>
    </div>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Share2, Trash2 } from "@/components/icons"
import QRCodeModal from "@/components/cards/qr-code-modal"
import { useCards, type CardData } from "@/components/cards/cards-context"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import CardTemplateEditor from "@/components/cards/card-template-editor"

interface MyCardsProps {
  onBack: () => void
}

export default function MyCards({ onBack }: MyCardsProps) {
  const { cards, deleteCard } = useCards()
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null)
  const [showQRModal, setShowQRModal] = useState(false)
  const [editingCard, setEditingCard] = useState<CardData | null>(null)

  const handleEditCard = (card: CardData) => {
    setEditingCard(card)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this card?")) {
      deleteCard(id)
    }
  }

  const handleShare = (card: CardData) => {
    setSelectedCard(card)
    setShowQRModal(true)
  }

  if (editingCard) {
    return <CardTemplateEditor card={editingCard} onBack={() => setEditingCard(null)} />
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Button onClick={onBack} variant="outline" size="icon" className="rounded-lg bg-transparent">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">My Cards</h2>
          <p className="text-gray-600 dark:text-gray-400">Manage and share your payment cards</p>
        </div>
      </div>

      {cards.length > 0 ? (
        <div className="space-y-6">
          {cards.map((card, index) => (
            <Card
              key={card.id||card._id}
              className={`${card.gradient} rounded-3xl p-8 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 transform animate-slide-in-up`}
              style={{
                animationDelay: `${index * 100}ms`,
                background:
                  card.cardColor && card.backgroundColor
                    ? `linear-gradient(135deg, ${card.cardColor} 0%, ${card.backgroundColor} 100%)`
                    : undefined,
              }}
            >
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16 blur-3xl" />

              <div className="relative space-y-6">
                {/* Card Display */}
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p
                      className="text-xs opacity-75 font-semibold tracking-wider mb-2"
                      style={{ color: card.textColors?.labels || "rgba(255,255,255,0.75)" }}
                    >
                      CARD NUMBER
                    </p>
                    <p
                      className="text-2xl font-mono font-bold tracking-widest"
                      style={{ color: card.textColors?.cardNumber || "#FFFFFF" }}
                    >
                      {card.number}
                    </p>
                  </div>
                  {card.logoImage ? (
                    <img src={card.logoImage || "/placeholder.svg"} alt="Logo" className="w-12 h-12 object-contain" />
                  ) : (
                    <div className="text-4xl">{card.logo || "💳"}</div>
                  )}
                </div>

                {card.companyName && (
                  <div>
                    <p
                      className="text-xs opacity-75 font-semibold tracking-wider"
                      style={{ color: card.textColors?.labels || "rgba(255,255,255,0.75)" }}
                    >
                      COMPANY
                    </p>
                    <p className="text-lg font-bold" style={{ color: card.textColors?.company || "#FFFFFF" }}>
                      {card.companyName}
                    </p>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <p
                      className="text-xs opacity-75 font-semibold tracking-wider"
                      style={{ color: card.textColors?.labels || "rgba(255,255,255,0.75)" }}
                    >
                      CARD HOLDER
                    </p>
                    <p
                      className="text-xl font-semibold tracking-wide"
                      style={{ color: card.textColors?.cardHolder || "#FFFFFF" }}
                    >
                      {card.holder.toUpperCase()}
                    </p>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p
                        className="text-xs opacity-75 font-semibold tracking-wider"
                        style={{ color: card.textColors?.labels || "rgba(255,255,255,0.75)" }}
                      >
                        EXPIRES
                      </p>
                      <p
                        className="text-lg font-mono font-bold"
                        style={{ color: card.textColors?.expiry || "#FFFFFF" }}
                      >
                        {card.expiry}
                      </p>
                    </div>
                    <div className="text-right">
                      <p
                        className="text-xs opacity-75 font-semibold tracking-wider"
                        style={{ color: card.textColors?.labels || "rgba(255,255,255,0.75)" }}
                      >
                        TYPE
                      </p>
                      <p
                        className="text-sm font-bold uppercase"
                        style={{ color: card.textColors?.cardNumber || "#FFFFFF" }}
                      >
                        {card.type}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-6 border-t border-white/30">
                  <Button
                    onClick={() => handleEditCard(card)}
                    className="flex-1 bg-white/20 hover:bg-white/40 text-white rounded-xl flex items-center justify-center gap-2 font-semibold transition-all duration-200 h-12"
                  >
                    ✏️ Edit
                  </Button>
                  <Button
                    onClick={() => handleShare(card)}
                    className="flex-1 bg-white/20 hover:bg-white/40 text-white rounded-xl flex items-center justify-center gap-2 font-semibold transition-all duration-200 h-12"
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </Button>
                  <Button
                    onClick={() => handleDelete(card.id || card._id!)}
                    className="flex-1 bg-red-500/30 hover:bg-red-500/50 text-white rounded-xl flex items-center justify-center gap-2 font-semibold transition-all duration-200 h-12"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="glass dark:glass-dark p-12 rounded-2xl text-center">
          <div className="text-5xl mb-4">💳</div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No Cards Yet</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Add your first card to get started</p>
          <Button
            onClick={onBack}
            className="bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white rounded-xl"
          >
            Back to Dashboard
          </Button>
        </Card>
      )}

      {/* QR Modal */}
      {showQRModal && selectedCard && <QRCodeModal card={selectedCard} onClose={() => setShowQRModal(false)} />}
    </div>
  )
}

"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface CardData {
  _id?: string   // IMPORTANT — MongoDB uses _id
  id: string     // UI uses this
  number: string
  holder: string
  expiry: string
  type: "visa" | "mastercard" | "amex" | "discover"
  gradient: string
  addedDate: number
  templateId?: string
  companyName?: string
  cardColor?: string
  backgroundColor?: string
  logo?: string
  logoImage?: string
  backgroundImage?: string
  textColors?: {
    cardNumber?: string
    company?: string
    cardHolder?: string
    expiry?: string
    labels?: string
  }
}
interface CardsContextType {
  cards: CardData[]
  addCard: (card: Omit<CardData, "id" | "addedDate">) => void
  deleteCard: (id: string) => void
  updateCard: (id: string, updates: Partial<CardData>) => void
}

const CardsContext = createContext<CardsContextType | undefined>(undefined)

export function CardsProvider({ children }: { children: ReactNode }) {
  const [cards, setCards] = useState<CardData[]>([])

  // ⬇⬇⬇ FETCH CARDS FROM MONGODB ATLAS ⬇⬇⬇
  useEffect(() => {
    const fetchCards = async () => {
      try {
        const res = await fetch("https://beproj-backend0.onrender.com/api/cards")
        const data = await res.json()

        if (data.success) {
          const mongoCards = data.cards.map((c: any) => ({
            ...c,
            id: c._id || c.id, // unify ID format for frontend
          }));

          setCards(mongoCards)
        }
      } catch (err) {
        console.error("Failed to fetch cards:", err)
      }
    }

    fetchCards()
  }, [])

  // ⬇ ADD CARD TO DATABASE ⬇
  const addCard = async (card: Omit<CardData, "id" | "addedDate">) => {
    try {
      const res = await fetch("https://beproj-backend0.onrender.com/api/cards/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(card),
      })

      const data = await res.json()

      if (data.success) {
        setCards(prev => [...prev, { ...data.card, id: data.card._id }])
      }
    } catch (err) {
      console.error("Error adding card:", err)
    }
  }

  // ⬇ DELETE CARD FROM DATABASE + FRONTEND ⬇
  const deleteCard = async (id: string) => {
    try {
      await fetch(`https://beproj-backend0.onrender.com/api/cards/delete/${id}`, { method: "DELETE" })

      setCards(prev => prev.filter(card => card.id !== id))
    } catch (err) {
      console.error("Error deleting card:", err)
    }
  }

  const updateCard = (id: string, updates: Partial<CardData>) => {
    setCards(cards.map((card) => (card.id === id ? { ...card, ...updates } : card)))
  }

  return (
    <CardsContext.Provider value={{ cards, addCard, deleteCard, updateCard }}>
      {children}
    </CardsContext.Provider>
  )
}

export function useCards() {
  const context = useContext(CardsContext)
  if (!context) throw new Error("useCards must be used within CardsProvider")
  return context
}

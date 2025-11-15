"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ArrowLeft } from "@/components/icons"
import { PREDEFINED_TEMPLATES } from "@/lib/card-templates"
import { useCards, type CardData } from "@/components/cards/cards-context"

interface CardTemplateEditorProps {
  card: CardData
  onBack: () => void
}

export default function CardTemplateEditor({ card, onBack }: CardTemplateEditorProps) {
  const { updateCard } = useCards()
  const [selectedTemplate, setSelectedTemplate] = useState(card.templateId || "")
  const [companyName, setCompanyName] = useState(card.companyName || "")
  const [cardColor, setCardColor] = useState(card.cardColor || "#1A1F71")
  const [backgroundColor, setBackgroundColor] = useState(card.backgroundColor || "#FFFFFF")
  const [logo, setLogo] = useState(card.logo || "💳")
  const [logoImage, setLogoImage] = useState<string | undefined>(card.logoImage)
  const [backgroundImage, setBackgroundImage] = useState<string | undefined>(card.backgroundImage)
  const [selectedTextElement, setSelectedTextElement] = useState<keyof CardData["textColors"]>("cardNumber")
  const [textColors, setTextColors] = useState<CardData["textColors"]>(
    card.textColors || {
      cardNumber: "#FFFFFF",
      company: "#FFFFFF",
      cardHolder: "#FFFFFF",
      expiry: "#FFFFFF",
      labels: "#FFFFFF",
    },
  )
  const [isSaved, setIsSaved] = useState(false)

  const handleTemplateSelect = (templateId: string) => {
    const template = PREDEFINED_TEMPLATES.find((t) => t.id === templateId)
    if (template) {
      setSelectedTemplate(templateId)
      setCompanyName(template.company)
      setCardColor(template.colors.primary)
      setBackgroundColor(template.colors.secondary)
      setLogo(template.logo)
      setLogoImage(template.logoImage)
      setBackgroundImage(undefined)
    }
  }

  const handleLogoImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const base64 = event.target?.result as string
        setLogoImage(base64)
        setLogo("")
      }
      reader.readAsDataURL(file)
    }
  }

  const handleBackgroundImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const base64 = event.target?.result as string
        setBackgroundImage(base64)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleTextColorChange = (color: string) => {
    setTextColors({
      ...textColors,
      [selectedTextElement]: color,
    })
  }

  const handleSave = () => {
    updateCard(card.id || card._id!, {
      templateId: selectedTemplate,
      companyName,
      cardColor,
      backgroundColor,
      logo,
      logoImage,
      backgroundImage,
      textColors,
    })
    setIsSaved(true)
    setTimeout(() => {
      onBack()
    }, 1500)
  }

  if (isSaved) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="glass dark:glass-dark p-8 animate-scale-in text-center">
          <div className="space-y-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center mx-auto animate-pulse-glow">
              <span className="text-3xl">✓</span>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Template Updated!</h3>
              <p className="text-gray-600 dark:text-gray-400">Your card design has been customized successfully</p>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button onClick={onBack} variant="outline" size="icon" className="rounded-lg bg-transparent">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Customize Card Template</h2>
          <p className="text-gray-600 dark:text-gray-400">Choose a template or create your own design</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Templates */}
        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Predefined Templates</h3>
          <div className="grid grid-cols-2 gap-4 mb-8">
            {PREDEFINED_TEMPLATES.map((template) => (
              <button
                key={template.id}
                onClick={() => handleTemplateSelect(template.id)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedTemplate === template.id
                    ? "border-teal-500 bg-teal-50 dark:bg-teal-950/30"
                    : "border-gray-200 dark:border-gray-700 hover:border-teal-300"
                }`}
              >
                {template.logoImage ? (
                  <img
                    src={template.logoImage || "/placeholder.svg"}
                    alt={template.name}
                    className="w-12 h-12 mb-2 object-contain"
                  />
                ) : (
                  <div className="text-3xl mb-2">{template.logo}</div>
                )}
                <p className="font-semibold text-gray-900 dark:text-white text-sm">{template.name}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">{template.company}</p>
              </button>
            ))}
          </div>

          {/* Custom Design */}
          <Card className="glass dark:glass-dark p-6 space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Custom Design</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  Company Name
                </label>
                <Input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Enter company name"
                  className="bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  Upload Logo Image
                </label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoImageUpload}
                  className="bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4"
                />
                {logoImage && <p className="text-xs text-green-600 dark:text-green-400 mt-1">Logo uploaded ✓</p>}
              </div>

              <div className="col-span-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  Upload Background Image
                </label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleBackgroundImageUpload}
                  className="bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4"
                />
                {backgroundImage && (
                  <p className="text-xs text-green-600 dark:text-green-400 mt-1">Background uploaded ✓</p>
                )}
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  Primary Color
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={cardColor}
                    onChange={(e) => setCardColor(e.target.value)}
                    className="w-12 h-12 rounded-lg cursor-pointer"
                  />
                  <Input
                    type="text"
                    value={cardColor}
                    onChange={(e) => setCardColor(e.target.value)}
                    className="flex-1 bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4 font-mono text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  Secondary Color
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="w-12 h-12 rounded-lg cursor-pointer"
                  />
                  <Input
                    type="text"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="flex-1 bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4 font-mono text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Text Color Customization</h4>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 block">
                    Select Text Element to Customize
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { key: "cardNumber", label: "Card Number" },
                      { key: "company", label: "Company Name" },
                      { key: "cardHolder", label: "Card Holder" },
                      { key: "expiry", label: "Expiry Date" },
                      { key: "labels", label: "Labels" },
                    ].map((element) => (
                      <button
                        key={element.key}
                        onClick={() => setSelectedTextElement(element.key as keyof CardData["textColors"])}
                        className={`p-3 rounded-lg border-2 transition-all text-sm font-semibold ${
                          selectedTextElement === element.key
                            ? "border-teal-500 bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-300"
                            : "border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-teal-300"
                        }`}
                      >
                        {element.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                    Color for {selectedTextElement}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={textColors[selectedTextElement] || "#FFFFFF"}
                      onChange={(e) => handleTextColorChange(e.target.value)}
                      className="w-12 h-12 rounded-lg cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={textColors[selectedTextElement] || "#FFFFFF"}
                      onChange={(e) => handleTextColorChange(e.target.value)}
                      className="flex-1 bg-white/50 dark:bg-black/30 border-white/20 dark:border-white/10 rounded-xl h-12 px-4 font-mono text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={handleSave}
              className="w-full h-12 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all duration-300"
            >
              Save Template
            </Button>
          </Card>
        </div>

        {/* Preview */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Preview</h3>
          <div
            className="rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden h-64 flex flex-col justify-between"
            style={{
              background: backgroundImage
                ? `url(${backgroundImage}) center/cover`
                : `linear-gradient(135deg, ${cardColor} 0%, ${backgroundColor} 100%)`,
            }}
          >
            {/* Decorative elements */}
            {!backgroundImage && (
              <>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12 blur-2xl" />
              </>
            )}

            <div className="relative space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="text-xs opacity-75 font-semibold tracking-wider" style={{ color: textColors.labels }}>
                    CARD NUMBER
                  </p>
                  <p className="text-lg font-mono tracking-widest font-bold" style={{ color: textColors.cardNumber }}>
                    {card.number}
                  </p>
                </div>
                {logoImage ? (
                  <img src={logoImage || "/placeholder.svg"} alt="Logo" className="w-12 h-12 object-contain" />
                ) : (
                  <div className="text-3xl">{logo}</div>
                )}
              </div>

              <div>
                <p className="text-xs opacity-75 font-semibold tracking-wider" style={{ color: textColors.labels }}>
                  COMPANY
                </p>
                <p className="text-sm font-bold" style={{ color: textColors.company }}>
                  {companyName || "YOUR BANK"}
                </p>
              </div>
            </div>

            <div className="relative">
              <p className="text-xs opacity-75 font-semibold tracking-wider" style={{ color: textColors.labels }}>
                CARD HOLDER
              </p>
              <p className="text-sm font-semibold" style={{ color: textColors.cardHolder }}>
                {card.holder.toUpperCase()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

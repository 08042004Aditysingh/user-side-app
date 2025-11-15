export interface CardTemplate {
  id: string
  name: string
  company: string
  colors: {
    primary: string
    secondary: string
    accent: string
  }
  logo: string
  logoImage?: string // Real company logo as data URL
  backgroundPattern: string
  gradient: string
}

export const PREDEFINED_TEMPLATES: CardTemplate[] = [
  {
    id: "visa",
    name: "Visa Classic",
    company: "Visa",
    colors: {
      primary: "#1A1F71",
      secondary: "#1434CB",
      accent: "#FFFFFF",
    },
    logo: "💳",
    logoImage:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect fill='%231A1F71' width='48' height='48'/%3E%3Ctext x='24' y='28' font-size='20' font-weight='bold' fill='white' text-anchor='middle'%3EVISA%3C/text%3E%3C/svg%3E",
    backgroundPattern: "diagonal",
    gradient: "bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800",
  },
  {
    id: "mastercard",
    name: "Mastercard Premium",
    company: "Mastercard",
    colors: {
      primary: "#EB001B",
      secondary: "#F79E1B",
      accent: "#FFFFFF",
    },
    logo: "💳",
    logoImage:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect fill='%23EB001B' width='48' height='48'/%3E%3Ccircle cx='16' cy='24' r='8' fill='%23F79E1B' opacity='0.8'/%3E%3Ccircle cx='32' cy='24' r='8' fill='%23EB001B' opacity='0.8'/%3E%3C/svg%3E",
    backgroundPattern: "circles",
    gradient: "bg-gradient-to-br from-red-500 via-orange-400 to-yellow-500",
  },
  {
    id: "amex",
    name: "American Express",
    company: "American Express",
    colors: {
      primary: "#006FCF",
      secondary: "#00A3E0",
      accent: "#FFFFFF",
    },
    logo: "🏧",
    logoImage:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect fill='%23006FCF' width='48' height='48'/%3E%3Ctext x='24' y='28' font-size='18' font-weight='bold' fill='white' text-anchor='middle'%3EAMEX%3C/text%3E%3C/svg%3E",
    backgroundPattern: "dots",
    gradient: "bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-400",
  },
  {
    id: "discover",
    name: "Discover Card",
    company: "Discover",
    colors: {
      primary: "#FF6000",
      secondary: "#FFB81C",
      accent: "#FFFFFF",
    },
    logo: "🎯",
    logoImage:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect fill='%23FF6000' width='48' height='48'/%3E%3Ccircle cx='24' cy='24' r='12' fill='%23FFB81C'/%3E%3C/svg%3E",
    backgroundPattern: "waves",
    gradient: "bg-gradient-to-br from-orange-500 via-amber-400 to-yellow-500",
  },
  {
    id: "luxury",
    name: "Luxury Black",
    company: "Premium",
    colors: {
      primary: "#000000",
      secondary: "#FFD700",
      accent: "#FFFFFF",
    },
    logo: "👑",
    logoImage:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect fill='%23000000' width='48' height='48'/%3E%3Ctext x='24' y='28' font-size='20' font-weight='bold' fill='%23FFD700' text-anchor='middle'%3E%E2%9C%A8%3C/text%3E%3C/svg%3E",
    backgroundPattern: "luxury",
    gradient: "bg-gradient-to-br from-gray-900 via-black to-gray-800",
  },
  {
    id: "tech",
    name: "Tech Blue",
    company: "Digital",
    colors: {
      primary: "#00D9FF",
      secondary: "#0099FF",
      accent: "#FFFFFF",
    },
    logo: "⚡",
    logoImage:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect fill='%2300D9FF' width='48' height='48'/%3E%3Cpolygon points='24,12 28,24 20,24 24,36 16,20 24,20' fill='%230099FF'/%3E%3C/svg%3E",
    backgroundPattern: "tech",
    gradient: "bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600",
  },
  {
    id: "nature",
    name: "Nature Green",
    company: "Eco",
    colors: {
      primary: "#10B981",
      secondary: "#34D399",
      accent: "#FFFFFF",
    },
    logo: "🌿",
    logoImage:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect fill='%2310B981' width='48' height='48'/%3E%3Cpath d='M24 12 Q20 18 24 24 Q28 18 24 12' fill='%2334D399'/%3E%3Cpath d='M24 20 Q18 24 24 30 Q30 24 24 20' fill='%2334D399'/%3E%3C/svg%3E",
    backgroundPattern: "organic",
    gradient: "bg-gradient-to-br from-emerald-500 via-teal-400 to-green-500",
  },
  {
    id: "sunset",
    name: "Sunset Vibes",
    company: "Creative",
    colors: {
      primary: "#F97316",
      secondary: "#EC4899",
      accent: "#FFFFFF",
    },
    logo: "🌅",
    logoImage:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect fill='%23F97316' width='48' height='48'/%3E%3Ccircle cx='24' cy='28' r='8' fill='%23EC4899' opacity='0.6'/%3E%3C/svg%3E",
    backgroundPattern: "gradient",
    gradient: "bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600",
  },
]

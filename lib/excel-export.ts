export interface PaymentRecord {
  transactionId: string
  timestamp: string
  amount: string
  recipientName: string
  recipientEmail: string
  cardNumber: string
  cardExpiry: string
}

export function generateExcelCSV(payments: PaymentRecord[]): string {
  // Create CSV header
  const headers = [
    "Transaction ID",
    "Timestamp",
    "Amount",
    "Recipient Name",
    "Recipient Email",
    "Card Number",
    "Card Expiry",
  ]

  // Create CSV rows
  const rows = payments.map((payment) => [
    payment.transactionId,
    payment.timestamp,
    payment.amount,
    payment.recipientName,
    payment.recipientEmail,
    payment.cardNumber,
    payment.cardExpiry,
  ])

  // Combine headers and rows
  const csvContent = [headers.join(","), ...rows.map((row) => row.map((cell) => `"${cell}"`).join(","))].join("\n")

  return csvContent
}

export function downloadExcelFile(payments: PaymentRecord[]): void {
  const csvContent = generateExcelCSV(payments)
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")
  const url = URL.createObjectURL(blob)

  link.setAttribute("href", url)
  link.setAttribute("download", `payment-records-${new Date().toISOString().split("T")[0]}.csv`)
  link.style.visibility = "hidden"

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export function savePaymentToLocalStorage(payment: PaymentRecord): void {
  const existingPayments = JSON.parse(localStorage.getItem("cardguard_payments") || "[]")
  existingPayments.push(payment)
  localStorage.setItem("cardguard_payments", JSON.stringify(existingPayments))
}

export function getPaymentsFromLocalStorage(): PaymentRecord[] {
  return JSON.parse(localStorage.getItem("cardguard_payments") || "[]")
}

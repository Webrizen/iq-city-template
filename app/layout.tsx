import type React from "react"
import type { Metadata } from "next"
import { Bricolage_Grotesque } from "next/font/google"
import "./globals.css"

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "IQ City Medical College - Premier Medical Education",
  description:
    "Join India's premier medical institution. Secure your admission through our management quota program and embark on a journey of excellence in healthcare.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={bricolageGrotesque.className}>{children}</body>
    </html>
  )
}

import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Toaster } from "sonner"
import LayoutWrapper from "@/components/layout-wrapper"

export const metadata: Metadata = {
  title: "ESM - Промышленное оборудование",
  description: "ESM - поставка и производство промышленного оборудования в Казахстане",
  generator: "ESM Team",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body>
        <LayoutWrapper>{children}</LayoutWrapper>
        <Toaster position="top-right" />
      </body>
    </html>
  )
}

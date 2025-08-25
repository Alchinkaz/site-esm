"use client"

import type React from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"
import { Toaster } from "sonner"
import { usePathname } from "next/navigation"

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const pathname = usePathname()
  const isAdminPage = pathname.startsWith("/admin")

  return (
    <html lang="en">
      <body>
        {!isAdminPage && <Header />}
        <main className={isAdminPage ? "min-h-screen" : ""}>{children}</main>
        {!isAdminPage && <Footer />}
        <Toaster position="top-right" />
        {!isAdminPage && <ScrollToTop />}
      </body>
    </html>
  )
}

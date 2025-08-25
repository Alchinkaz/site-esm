"use client" // Mark as a client component

import { Phone } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useRouter, usePathname } from "next/navigation" // Import useRouter and usePathname
import Image from "next/image"
import { useState, useEffect } from "react"
import { supabaseService, type ContactsData } from "@/lib/supabase-service"

export default function Footer() {
  const router = useRouter()
  const pathname = usePathname()
  const [contactsData, setContactsData] = useState<ContactsData | null>(null)

  useEffect(() => {
    const loadContactsData = async () => {
      try {
        const data = await supabaseService.getContacts()
        setContactsData(data)
      } catch (error) {
        console.error("Error loading contacts data:", error)
      }
    }

    loadContactsData()
  }, [])

  const handleLogoClick = () => {
    if (pathname === "/") {
      // If already on the home page, scroll to the top
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      })
    } else {
      // Otherwise, navigate to the home page
      router.push("/")
    }
  }

  const handleYandexMapsClick = () => {
    window.open(
      "https://yandex.kz/maps/org/energy_systems/41731855763/?ll=51.158103%2C43.678530&utm_campaign=desktop&utm_medium=search&utm_source=maps&z=16",
      "_blank",
      "noopener noreferrer",
    )
  }

  const handleWhatsAppClick = () => {
    if (contactsData?.whatsappUrl) {
      window.open(contactsData.whatsappUrl, "_blank", "noopener noreferrer")
    } else {
      // Fallback URL если данные не загружены
      window.open("https://wa.me/77081708702", "_blank", "noopener noreferrer")
    }
  }

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-4 gap-8 items-start">
          <div className="flex justify-start">
            {/* Make the logo area clickable */}
            <div className="flex items-start cursor-pointer" onClick={handleLogoClick}>
              <div className="w-48 h-40 flex items-start justify-center -mt-12">
                <Image
                  src="https://kcnmii.github.io/db-esm/assets/esm-logo.svg"
                  alt="ESM Logo"
                  width={192}
                  height={160}
                  className="w-full h-full object-contain filter brightness-0 invert"
                />
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Навигация</h4>
            <div className="grid grid-cols-2 gap-x-8">
              {/* Split into two columns */}
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="/about">О компании</Link>
                </li>
                <li>
                  <Link href="/news">Блог</Link>
                </li>
                <li>
                  <Link href="/services">Услуги</Link>
                </li>
              </ul>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="/shop">Магазин</Link>
                </li>
                <li>
                  <Link href="/projects">Проекты</Link>
                </li>
                <li>
                  <Link href="/contacts">Контакты</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="md:ml-8">
            {/* Adjusted margin to push it slightly right */}
            <h4 className="font-semibold mb-4">Контакты</h4>
            <div className="space-y-3 text-sm text-gray-400 mb-6">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <a href="tel:+77081708702" className="hover:underline">
                  +7 (708) 111-99-04
                </a>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <a href="tel:+77088886384" className="hover:underline">
                  +7 (708) 111-99-04
                </a>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <a href="tel:+77058760002" className="hover:underline">
                  +7 (708) 111-99-04
                </a>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Адрес</h4>
            <div className="space-y-1 text-sm text-gray-400 mb-4">
              <p>Республика Казахстан, г. Актау, 19 микрорайон, зд. 20</p>
            </div>
            <Button
              className="bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-all"
              onClick={handleYandexMapsClick}
            >
              Смотреть в Яндекс Картах
            </Button>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-left text-sm text-gray-400">
          <p>© 2025 ТОО «ESM»</p>
        </div>
      </div>
    </footer>
  )
}

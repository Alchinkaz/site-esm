"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Phone, Mail, Clock, MapPin } from "lucide-react"
import Link from "next/link"
import Head from "next/head"
import { supabaseService, type ContactsData } from "@/lib/supabase-service"

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
  </svg>
)

export default function ContactsPage() {
  const [contactsData, setContactsData] = useState<ContactsData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadContactsData = async () => {
      try {
        const data = await supabaseService.getContacts()
        setContactsData(data)
      } catch (error) {
        console.error("Error loading contacts data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadContactsData()
  }, [])

  // Функция для открытия WhatsApp chat
  const openWhatsAppChat = () => {
    if (contactsData?.whatsappUrl) {
      window.open(contactsData.whatsappUrl, "_blank")
    }
  }

  // Функция для прямого звонка
  const openCall = () => {
    if (contactsData?.phone) {
      window.open(`tel:${contactsData.phone.replace(/\s/g, "")}`, "_self")
    }
  }

  // Функция для открытия карт
  const openMaps = () => {
    window.open(
      "https://yandex.kz/maps/org/energy_systems/41731855763/?ll=51.158103%2C43.678530&utm_campaign=desktop&utm_medium=search&utm_source=maps&z=16",
      "_blank",
    )
  }

  // Функция для открытия почтового клиента
  const openEmail = (email: string) => {
    window.location.href = `mailto:${email}`
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Загрузка контактной информации...</p>
        </div>
      </div>
    )
  }

  if (!contactsData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Ошибка загрузки контактной информации</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ContactPage",
              name: "Контакты Right Select",
              description: "Контактная информация ТОО Right Select - автоматизация производства",
              url: "https://rightselect.kz/contacts",
              mainEntity: {
                "@type": "Organization",
                name: "ТОО Right Select",
                telephone: contactsData.phone?.replace(/\s/g, ""),
                email: contactsData.email,
                address: {
                  "@type": "PostalAddress",
                  addressCountry: "KZ",
                  addressRegion: "Республика Казахстан",
                },
                openingHours: ["Mo-Fr 09:00-18:00", "Sa 09:00-14:00"],
              },
              breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Главная",
                    item: "https://rightselect.kz",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Контакты",
                    item: "https://rightselect.kz/contacts",
                  },
                ],
              },
            }),
          }}
        />
      </Head>

      <div className="min-h-screen bg-white">
        {/* Spacer для компенсации fixed навбара */}
        <div className="h-20"></div>

        {/* Hero Section */}
        <section
          className="relative bg-gradient-to-br from-[#111826] via-gray-900 to-gray-800 text-white py-24"
          style={
            contactsData.hero?.backgroundImage
              ? {
                  backgroundImage: `url(${contactsData.hero.backgroundImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }
              : {}
          }
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#111826]/90 to-transparent"></div>
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="max-w-4xl">
              {/* Breadcrumb */}
              <nav aria-label="Навигационная цепочка" className="mb-6 text-sm">
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  Главная
                </Link>
                <span className="text-gray-300 mx-2">/</span>
                <span className="text-white" aria-current="page">
                  Контакты
                </span>
              </nav>
              <h1 className="text-5xl font-bold mb-6">{contactsData.hero?.title || "Контакты"}</h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                {contactsData.hero?.subtitle ||
                  "Свяжитесь с нами для получения консультации по автоматизации производства"}
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16" aria-labelledby="contact-info">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-5 gap-8">
              {/* Левая колонка с карточками */}
              <div className="lg:col-span-2 space-y-6">
                {/* Телефон */}
                <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <Phone className="h-5 w-5 text-[#111827]" aria-hidden="true" />
                      </div>
                      <h2 className="text-xl font-semibold text-gray-900">Телефон</h2>
                    </div>
                    <a
                      href={`tel:${contactsData.phone?.replace(/\s/g, "")}`}
                      className="text-[#121a28] hover:text-blue-800 transition-colors cursor-pointer font-medium text-base mb-2 block"
                      aria-label={`Позвонить по номеру ${contactsData.phone}`}
                    >
                      {contactsData.phone}
                    </a>
                    <p className="text-gray-600 text-sm mb-4">Рабочий телефон</p>
                    <div className="flex flex-col gap-2">
                      <Button
                        onClick={openCall}
                        className="bg-[#111827] hover:bg-gray-800 text-white"
                        size="sm"
                        aria-label="Позвонить в Right Select"
                      >
                        <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                        Позвонить
                      </Button>
                      {contactsData.whatsappUrl && (
                        <Button
                          onClick={openWhatsAppChat}
                          className="border-[#111827] text-[#111827] hover:bg-gray-50 bg-transparent"
                          variant="outline"
                          size="sm"
                          aria-label="Написать в WhatsApp"
                        >
                          <WhatsAppIcon className="mr-2 h-4 w-4" />
                          WhatsApp
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>

                {/* Email */}
                <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <Mail className="h-5 w-5 text-[#111827]" aria-hidden="true" />
                      </div>
                      <h2 className="text-xl font-semibold text-gray-900">Email</h2>
                    </div>
                    <div className="space-y-3 mb-4">
                      <div>
                        <button
                          onClick={() => openEmail(contactsData.email)}
                          className="text-[#121a28] hover:text-blue-800 transition-colors cursor-pointer font-medium text-base block"
                          aria-label={`Написать на email ${contactsData.email}`}
                        >
                          {contactsData.email}
                        </button>
                        <p className="text-gray-600 text-sm">Рабочая почта</p>
                      </div>
                    </div>
                    <Button
                      onClick={() => openEmail(contactsData.email)}
                      variant="outline"
                      size="sm"
                      className="border-[#111827] text-[#111827] hover:bg-gray-50 w-full bg-transparent"
                      aria-label="Написать письмо в Right Select"
                    >
                      <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                      Написать
                    </Button>
                  </div>
                </Card>

                {/* Режим работы */}
                <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <Clock className="h-5 w-5 text-[#111827]" aria-hidden="true" />
                      </div>
                      <h2 className="text-xl font-semibold text-gray-900">Режим работы</h2>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-gray-700 font-medium">Пн - Пт:</span>
                        <span className="font-semibold text-gray-900">
                          {contactsData.workingHours?.weekdays || "09:00 - 18:00"}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-gray-700 font-medium">Суббота:</span>
                        <span className="font-semibold text-gray-900">
                          {contactsData.workingHours?.saturday || "09:00 - 14:00"}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-gray-700 font-medium">Воскресенье:</span>
                        <span className="text-gray-600">{contactsData.workingHours?.sunday || "Выходной"}</span>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Адрес */}
                <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-[#111827]" aria-hidden="true" />
                      </div>
                      <h2 className="text-xl font-semibold text-gray-900">Адрес</h2>
                    </div>
                    <address className="text-gray-700 leading-relaxed mb-4 not-italic">{contactsData.address}</address>
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-[#111827] border-[#111827] text-white hover:bg-gray-800 hover:border-gray-800 hover:text-white w-full"
                      onClick={openMaps}
                      aria-label="Посмотреть адрес Right Select на карте"
                    >
                      Открыть в Яндекс Картах
                    </Button>
                  </div>
                </Card>
              </div>

              {/* Правая колонка с картой */}
              <div className="lg:col-span-3">
                <div className="lg:sticky lg:top-8">
                  <div className="w-full aspect-video bg-gray-200 rounded-lg border border-gray-300 overflow-hidden relative">
                    {contactsData.mapIframe ? (
                      <div
                        dangerouslySetInnerHTML={{ __html: contactsData.mapIframe }}
                        className="w-full h-full [&>div]:w-full [&>div]:h-full [&_iframe]:w-full [&_iframe]:h-full [&_iframe]:border-0 [&_iframe]:rounded-lg"
                      />
                    ) : (
                      <div style={{ position: "relative", overflow: "hidden", width: "100%", height: "100%" }}>
                        <a
                          href="https://yandex.kz/maps/org/right_select/141406226452/?utm_medium=mapframe&utm_source=maps"
                          style={{ color: "#eee", fontSize: "12px", position: "absolute", top: "0px", zIndex: 10 }}
                        >
                          Right Select
                        </a>
                        <a
                          href="https://yandex.kz/maps/162/almaty/category/engineering/184107459/?utm_medium=mapframe&utm_source=maps"
                          style={{ color: "#eee", fontSize: "12px", position: "absolute", top: "14px", zIndex: 10 }}
                        >
                          Инжиниринг в Алматы
                        </a>
                        <iframe
                          src="https://yandex.kz/map-widget/v1/org/right_select/141406226452/?from=mapframe&ll=76.847657%2C43.243178&source=mapframe&utm_source=mapframe&z=16"
                          width="100%"
                          height="100%"
                          frameBorder="0"
                          allowFullScreen={true}
                          style={{ position: "relative" }}
                          title="Карта местоположения Right Select"
                          className="rounded-lg"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

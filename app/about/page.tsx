"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { supabaseService, type AboutData } from "@/lib/supabase-service"

export default function AboutPage() {
  const [aboutData, setAboutData] = useState<AboutData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadAboutData = async () => {
      try {
        const data = await supabaseService.getAbout()
        console.log("About data loaded:", data)
        setAboutData(data)
      } catch (error) {
        console.error("Error loading about data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadAboutData()
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="h-20"></div>
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Загрузка...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!aboutData) {
    return (
      <div className="min-h-screen bg-white">
        <div className="h-20"></div>
        <div className="flex items-center justify-center py-24">
          <p className="text-gray-600">Ошибка загрузки данных</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Spacer для компенсации fixed навбара */}
      <div className="h-20"></div>

      {/* Hero Section */}
      <section
        className="relative bg-gradient-to-br from-[#111826] via-gray-900 to-gray-800 text-white py-24"
        style={
          aboutData.hero?.backgroundImage
            ? {
                backgroundImage: `url(${aboutData.hero?.backgroundImage})`,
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
            <div className="mb-6 text-sm">
              <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                Главная
              </Link>
              <span className="text-gray-300 mx-2">/</span>
              <span className="text-white">Компания</span>
            </div>
            <h1 className="text-5xl font-bold mb-6">{aboutData.hero?.title || "О компании"}</h1>
            <p className="text-xl text-gray-200 leading-relaxed">{aboutData.hero?.subtitle || ""}</p>
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="w-full">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">{aboutData.companyInfo?.title || "О компании"}</h2>
            {aboutData.companyInfo?.text1 && (
              <p className="text-gray-600 mb-6 leading-relaxed">{aboutData.companyInfo.text1}</p>
            )}
            {aboutData.companyInfo?.text2 && (
              <p className="text-gray-600 mb-6 leading-relaxed">{aboutData.companyInfo.text2}</p>
            )}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      {aboutData.statistics && (
        <section className="py-12 bg-[#111826]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
              {/* First stat */}
              {aboutData.statistics.stat1 && (
                <div className="text-center md:px-8 relative">
                  <div className="py-8 md:py-0">
                    <div className="text-6xl font-bold text-white mb-4">{aboutData.statistics.stat1.value}</div>
                    <div className="text-white text-base leading-relaxed">{aboutData.statistics.stat1.text}</div>
                  </div>
                  {/* Vertical border for desktop */}
                  <div className="hidden md:block absolute right-0 top-0 bottom-0 w-px bg-white/20"></div>
                </div>
              )}

              {/* Horizontal separator for mobile - positioned between first and second */}
              <div className="md:hidden w-full h-px bg-white/20"></div>

              {/* Second stat */}
              {aboutData.statistics.stat2 && (
                <div className="text-center md:px-8 relative">
                  <div className="py-8 md:py-0">
                    <div className="text-6xl font-bold text-white mb-4">{aboutData.statistics.stat2.value}</div>
                    <div className="text-white text-base leading-relaxed">{aboutData.statistics.stat2.text}</div>
                  </div>
                  {/* Vertical border for desktop */}
                  <div className="hidden md:block absolute right-0 top-0 bottom-0 w-px bg-white/20"></div>
                </div>
              )}

              {/* Horizontal separator for mobile - positioned between second and third */}
              <div className="md:hidden w-full h-px bg-white/20"></div>

              {/* Third stat */}
              {aboutData.statistics.stat3 && (
                <div className="text-center md:px-8">
                  <div className="py-8 md:py-0">
                    <div className="text-6xl font-bold text-white mb-4">{aboutData.statistics.stat3.value}</div>
                    <div className="text-white text-base leading-relaxed">{aboutData.statistics.stat3.text}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Industry Solutions and Professional Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="space-y-12">
            {aboutData.industrySolutions && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  {aboutData.industrySolutions.title || "Отраслевые решения"}
                </h2>
                {aboutData.industrySolutions.text1 && (
                  <p className="text-gray-600 mb-6 leading-relaxed">{aboutData.industrySolutions.text1}</p>
                )}
                {aboutData.industrySolutions.text2 && (
                  <p className="text-gray-600 leading-relaxed">{aboutData.industrySolutions.text2}</p>
                )}
              </div>
            )}
            {aboutData.professionalTeam && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  {aboutData.professionalTeam.title || "Профессиональная команда"}
                </h2>
                {aboutData.professionalTeam.text1 && (
                  <p className="text-gray-600 mb-6 leading-relaxed">{aboutData.professionalTeam.text1}</p>
                )}
                {aboutData.professionalTeam.text2 && (
                  <p className="text-gray-600 leading-relaxed">{aboutData.professionalTeam.text2}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { supabaseService, type NewsArticle, type BlogData } from "@/lib/supabase-service"

export default function NewsPage() {
  const [news, setNews] = useState<NewsArticle[]>([])
  const [blogData, setBlogData] = useState<BlogData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
    try {
        const newsData = await supabaseService.getNews()
        const blogInfo = await supabaseService.getBlog()

      // Фильтруем только опубликованные новости и сортируем по дате
      const publishedNews = newsData
          .filter((article: NewsArticle) => article.published)
          .sort((a: NewsArticle, b: NewsArticle) => {
          // Функция для парсинга даты из строки формата "dd MMMM yyyy"
          const parseDate = (dateString: string): Date => {
            const months = [
              "января",
              "февраля",
              "марта",
              "апреля",
              "мая",
              "июня",
              "июля",
              "августа",
              "сентября",
              "октября",
              "ноября",
              "декабря",
            ]

            const parts = dateString.split(" ")
            if (parts.length === 3) {
              const day = Number.parseInt(parts[0])
              const monthIndex = months.indexOf(parts[1].toLowerCase())
              const year = Number.parseInt(parts[2])

              if (monthIndex !== -1 && !isNaN(day) && !isNaN(year)) {
                return new Date(year, monthIndex, day)
              }
            }

            // Если не получилось распарсить, возвращаем текущую дату
            return new Date()
          }

          const dateA = parseDate(a.date)
          const dateB = parseDate(b.date)
          return dateB.getTime() - dateA.getTime() // Сортировка по убыванию (новые сначала)
        })

      setNews(publishedNews)
      setBlogData(blogInfo)
    } catch (error) {
      console.error("Error loading news:", error)
    } finally {
      setIsLoading(false)
    }
    }

    loadData()
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="h-20"></div>
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Загрузка новостей...</p>
          </div>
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
          blogData?.hero?.backgroundImage
            ? {
                backgroundImage: `url(${blogData.hero.backgroundImage})`,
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
              <span className="text-white">Блог</span>
            </div>
            <h1 className="text-5xl font-bold mb-6">{blogData?.hero?.title || "Блог"}</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              {blogData?.hero?.subtitle || "Последние новости и события компании Right Select"}
            </p>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          {news.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">Новости пока не добавлены</p>
            </div>
          ) : (
            <>
              {/* Мобильная версия - сетка 1 колонка */}
              <div className="grid grid-cols-1 gap-6 md:hidden">
                {news.map((item) => (
                  <Card
                    key={item.id}
                    className="hover:shadow-lg transition-all duration-300 border border-gray-300 h-full flex flex-col"
                  >
                    <CardHeader>
                      <div className="w-full aspect-video mb-4 rounded-lg border border-gray-300 overflow-hidden">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.title}
                          width={400}
                          height={200}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardTitle className="text-lg leading-tight">
                        <Link href={`/news/${item.id}`} className="hover:text-gray-700 transition-colors">
                          {item.title}
                        </Link>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-grow">
                      <CardDescription className="text-gray-600 leading-relaxed flex-grow mb-4 line-clamp-3">
                        {item.description}
                      </CardDescription>
                      <div className="flex items-center text-sm text-gray-500 mb-6">
                        <Calendar className="w-4 h-4 mr-2" />
                        {item.date}
                      </div>
                      <Link href={`/news/${item.id}`}>
                        <Button className="bg-[#111827] text-white hover:bg-[#111827]/90 w-full">Читать статью</Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Планшетная версия - сетка 2 колонки */}
              <div className="hidden md:grid xl:hidden grid-cols-2 gap-6">
                {news.map((item) => (
                  <Card
                    key={item.id}
                    className="hover:shadow-lg transition-all duration-300 border border-gray-300 h-full flex flex-col"
                  >
                    <CardHeader>
                      <div className="w-full aspect-video mb-4 rounded-lg border border-gray-300 overflow-hidden">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.title}
                          width={400}
                          height={200}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardTitle className="text-lg leading-tight">
                        <Link href={`/news/${item.id}`} className="hover:text-gray-700 transition-colors">
                          {item.title}
                        </Link>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-grow">
                      <CardDescription className="text-gray-600 leading-relaxed flex-grow mb-4 line-clamp-3">
                        {item.description}
                      </CardDescription>
                      <div className="flex items-center text-sm text-gray-500 mb-6">
                        <Calendar className="w-4 h-4 mr-2" />
                        {item.date}
                      </div>
                      <Link href={`/news/${item.id}`}>
                        <Button className="bg-[#111827] text-white hover:bg-[#111827]/90 w-full">Читать статью</Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Десктопная версия - сетка 3 колонки */}
              <div className="hidden xl:grid grid-cols-3 gap-6">
                {news.map((item) => (
                  <Card
                    key={item.id}
                    className="hover:shadow-lg transition-all duration-300 border border-gray-300 h-full flex flex-col"
                  >
                    <CardHeader>
                      <div className="w-full aspect-video mb-4 rounded-lg border border-gray-300 overflow-hidden">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.title}
                          width={400}
                          height={200}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardTitle className="text-lg leading-tight">
                        <Link href={`/news/${item.id}`} className="hover:text-gray-700 transition-colors">
                          {item.title}
                        </Link>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-grow">
                      <CardDescription className="text-gray-600 leading-relaxed flex-grow mb-4 line-clamp-3">
                        {item.description}
                      </CardDescription>
                      <div className="flex items-center text-sm text-gray-500 mb-6">
                        <Calendar className="w-4 h-4 mr-2" />
                        {item.date}
                      </div>
                      <Link href={`/news/${item.id}`}>
                        <Button className="bg-[#111827] text-white hover:bg-[#111827]/90 w-full">Читать статью</Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}

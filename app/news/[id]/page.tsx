"use client"

import { Calendar } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { supabaseService, type NewsArticle } from "@/lib/supabase-service"

export default function NewsDetailPage({ params }: { params: { id: string } }) {
  const [news, setNews] = useState<NewsArticle | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const loadNews = async () => {
      try {
        console.log("=== LOADING NEWS DETAIL ===")
        console.log("News ID:", params.id)

        const newsData = await supabaseService.getNews()
        console.log("All news data:", newsData)

        const article = newsData.find((item: NewsArticle) => item.id === params.id && item.published)
        console.log("Found article:", article)

        if (article) {
          setNews(article)
        } else {
          console.log("Article not found or not published")
          setNotFound(true)
        }
      } catch (error) {
        console.error("Error loading news article:", error)
        setNotFound(true)
      } finally {
        setIsLoading(false)
      }
    }

    loadNews()
  }, [params.id])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="h-20"></div>
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Загрузка новости...</p>
          </div>
        </div>
      </div>
    )
  }

  if (notFound || !news) {
    return (
      <div className="min-h-screen bg-white">
        <div className="h-20"></div>
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Новость не найдена</h1>
            <p className="text-gray-600">К сожалению, запрошенная новость не существует или не опубликована.</p>
            <Link
              href="/news"
              className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Вернуться к списку новостей
            </Link>
          </div>
        </div>
      </div>
    )
  }

  console.log("=== RENDERING NEWS DETAIL ===")
  console.log("News data:", news)
  console.log("Content sections:", news.contentSections)

  return (
    <div className="min-h-screen bg-white">
      {/* Spacer для компенсации fixed навбара */}
      <div className="h-20"></div>

      {/* Header */}
      <section
        className="relative bg-gradient-to-br from-[#111826] via-gray-900 to-gray-800 text-white py-24"
        style={
          news.heroImage
            ? {
                backgroundImage: `linear-gradient(rgba(17, 24, 38, 0.8), rgba(17, 24, 38, 0.8)), url(${news.heroImage})`,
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
              <Link href="/news" className="text-gray-300 hover:text-white transition-colors">
                Блог
              </Link>
              <span className="text-gray-300 mx-2">/</span>
              <span className="text-white">{news.title}</span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-6">{news.title}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center text-sm text-gray-200">
                <Calendar className="w-4 h-4 mr-2" />
                {news.date}
              </div>
              {news.author && <div className="text-sm text-gray-200">Автор: {news.author}</div>}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Main Content Image */}
          {news.contentImage && (
            <div className="w-full mb-12">
              <Image
                src={news.contentImage || "/placeholder.svg"}
                alt={news.title}
                width={800}
                height={450}
                className="w-full h-auto rounded-lg border border-gray-300 aspect-video object-cover"
              />
            </div>
          )}

          {/* Content Sections */}
          <div className="space-y-8">
            {/* Основной контент, если нет секций */}
            {(!news.contentSections || news.contentSections.length === 0) && news.content && (
              <div className="prose prose-lg max-w-none">
                <div className="text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: news.content }} />
              </div>
            )}

            {/* Секции контента */}
            {news.contentSections &&
              news.contentSections.length > 0 &&
              news.contentSections.map((section, index) => (
                <div key={index} className="prose prose-lg max-w-none">
                  {section.title && <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>}
                  {section.text && (
                    <div className="text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: section.text }} />
                  )}
                </div>
              ))}
          </div>
        </div>
      </section>
    </div>
  )
}

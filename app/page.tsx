"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { MapPin, Calendar } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { supabaseService, type HomepageData, type NewsArticle, type Project } from "@/lib/supabase-service"

export default function HomePage() {
  const [homepageData, setHomepageData] = useState<HomepageData | null>(null)
  const [newsItems, setNewsItems] = useState<NewsArticle[]>([])
  const [projectItems, setProjectItems] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        console.log("=== LOADING HOMEPAGE DATA ===")
        setIsLoading(true)

        // Загружаем данные главной страницы из Supabase
        const data = await supabaseService.getHomepage()
        console.log("Homepage data loaded:", data)
        setHomepageData(data)

        // Загружаем новости для главной страницы из Supabase
        const homepageNews = await supabaseService.getHomepageNews()
        console.log("Homepage news loaded:", homepageNews)
        setNewsItems(homepageNews)

        // Загружаем проекты для главной страницы из Supabase
        const homepageProjects = await supabaseService.getHomepageProjects()
        console.log("Homepage projects loaded:", homepageProjects)
        setProjectItems(homepageProjects)

        console.log("=== END LOADING HOMEPAGE DATA ===")
      } catch (error) {
        console.error("Error loading homepage data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [])

  const forceRefresh = async () => {
    console.log("=== FORCE REFRESH HOMEPAGE DATA ===")
    setIsLoading(true)

    try {
      // Загружаем данные главной страницы из Supabase
      const data = await supabaseService.getHomepage()
      console.log("Force refresh - Homepage data loaded:", data)
      setHomepageData(data)

      // Загружаем новости для главной страницы из Supabase
      const homepageNews = await supabaseService.getHomepageNews()
      console.log("Force refresh - Homepage news loaded:", homepageNews)
      setNewsItems(homepageNews)

      // Загружаем проекты для главной страницы из Supabase
      const homepageProjects = await supabaseService.getHomepageProjects()
      console.log("Force refresh - Homepage projects loaded:", homepageProjects)
      setProjectItems(homepageProjects)
    } catch (error) {
      console.error("Error force refreshing homepage data:", error)
    } finally {
      setIsLoading(false)
    }

    console.log("=== END FORCE REFRESH ===")
  }

  // Если данные еще не загружены, показываем загрузку
  if (isLoading || !homepageData) {
    return (
      <div className="min-h-screen bg-white">
        <div className="h-20"></div>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Загрузка...</p>
          </div>
        </div>
      </div>
    )
  }

  // Добавьте это после проверки isLoading, перед return основного контента
  if (process.env.NODE_ENV === "development") {
    return (
      <div className="min-h-screen bg-white">
        <div className="h-20"></div>
        <div className="container mx-auto px-4 py-8">
          <div className="mb-4 p-4 bg-yellow-100 border border-yellow-400 rounded">
            <h3 className="font-bold mb-2">Debug Panel (Development Only)</h3>
            <button onClick={forceRefresh} className="bg-blue-500 text-white px-4 py-2 rounded mr-2">
              Force Refresh Data
            </button>
            <button
              onClick={() => console.log("Current homepage data:", homepageData)}
              className="bg-green-500 text-white px-4 py-2 rounded"
            >
              Log Current Data
            </button>
          </div>
          {/* Остальной контент страницы */}
          {/* ... */}
        </div>
      </div>
    )
  }

  console.log("Rendering homepage with data:", homepageData)

  return (
    <div className="min-h-screen bg-white">
      {/* Spacer для компенсации fixed навбара */}
      <div className="h-20"></div>

      {/* Hero Section */}
      <section className="relative text-white min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        {homepageData.hero.backgroundImage ? (
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${homepageData.hero.backgroundImage})` }}
          >
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-[#111826] via-gray-900 to-gray-800"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#111826]/90 to-transparent"></div>
          </>
        )}

        <div className="relative container mx-auto px-4 max-w-7xl w-full z-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {homepageData.hero.title}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed max-w-3xl mx-auto">
              {homepageData.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Link href="/services" className="flex-1">
                <Button
                  size="lg"
                  className="bg-white text-[#111826] hover:bg-gray-100 border border-gray-300 w-full text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
                >
                  Оставить заявку
                </Button>
              </Link>
              <Link href="/shop" className="flex-1">
                <Button
                  size="lg"
                  className="bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-all w-full text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
                >
                  Смотреть каталог
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20" aria-labelledby="about-heading">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid xl:grid-cols-2 gap-12 items-center">
            <div className="order-2 xl:order-1">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">{homepageData.about.title}</h2>
              <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                <p>{homepageData.about.text1}</p>
                <p>{homepageData.about.text2}</p>
              </div>
            </div>

            <div className="order-1 xl:order-2">
              <div className="relative w-full rounded-lg overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <Image
                  src={homepageData.about.image || "/placeholder.svg?height=270&width=480"}
                  alt="Производственные мощности ТОО Right Select"
                  fill
                  className="object-cover rounded-lg"
                  quality={85}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      {homepageData.advantages && homepageData.advantages.length > 0 && (
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="bg-gray-100 rounded-lg overflow-hidden">
              <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
                  {homepageData.advantages.slice(0, 3).map((advantage, index) => (
                    <div key={advantage.id} className="text-left relative">
                      <div className="px-4 py-6">
                        <h3 className="text-3xl font-semibold text-gray-900 mb-2">{advantage.title}</h3>
                        <p className="text-gray-600">{advantage.description}</p>
                      </div>
                      {/* Vertical border for desktop */}
                      {index < 2 && (
                        <div className="hidden md:block absolute right-0 top-0 bottom-0 w-px bg-gray-300"></div>
                      )}
                      {/* Horizontal separator for mobile */}
                      {index < 2 && <div className="md:hidden w-full h-px bg-gray-300"></div>}
                    </div>
                  ))}
                </div>
              </div>
              {/* Blue stripe at the bottom */}
              <div className="h-2 bg-[#111827]"></div>
            </div>
          </div>
        </section>
      )}

      {/* Clients Section */}
      <section className="py-12 lg:py-20 overflow-hidden bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="mb-8 lg:mb-12">
            <span className="text-lg text-gray-600 text-left">Наши клиенты и партнеры</span>
          </div>
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll whitespace-nowrap">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center flex-shrink-0">
                  {(homepageData.clients || []).map((client) => (
                    <div
                      key={`${client.id}-${i}`}
                      className="flex-shrink-0 px-6 sm:px-8 lg:px-12 flex items-center justify-center"
                      style={{ height: "100px", minWidth: "200px" }}
                    >
                      {client.logoUrl && client.logoUrl.trim() !== "" ? (
                        <img
                          src={client.logoUrl || "/placeholder.svg"}
                          alt={client.name}
                          className="max-h-full max-w-full object-contain opacity-70 hover:opacity-100 transition-opacity filter grayscale hover:grayscale-0"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.style.display = "none"
                            target.nextElementSibling?.classList.remove("hidden")
                          }}
                        />
                      ) : null}
                      <div
                        className={`${client.logoUrl && client.logoUrl.trim() !== "" ? "hidden" : ""} w-32 h-16 bg-gray-200 rounded`}
                      ></div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NEW CTA Section (Original text restored) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="relative w-full overflow-hidden h-[300px] bg-gray-200 rounded-lg">
            {/* Background Image */}
            {homepageData.ctaShop?.backgroundImage ? (
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${homepageData.ctaShop.backgroundImage})` }}
              />
            ) : null}
            <div className="absolute inset-0 bg-[#111826]/80"></div>
            <div className="absolute inset-0 flex items-center px-12">
              <div className="max-w-2xl text-left">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">
                  {homepageData.ctaShop?.title || "Нужно оборудование для АСКУЭ и SCADA систем?"}
                </h2>
                <p className="text-gray-300 mb-6 sm:mb-8 text-base sm:text-lg leading-relaxed">
                  {homepageData.ctaShop?.subtitle ||
                    "Вы сможете приобрести его в нашем магазине по цене ниже рыночной!"}
                </p>
                <Link href="/shop">
                  <Button
                    size="lg"
                    className="bg-white text-[#111826] hover:bg-gray-100 border border-gray-300 text-sm sm:text-base"
                  >
                    {homepageData.ctaShop?.buttonText || "Подобрать оборудование"}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 bg-white" aria-labelledby="projects-heading">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 id="projects-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Реализованные проекты
              </h2>
              <p className="text-gray-600 mt-2">Портфолио успешно завершенных проектов автоматизации</p>
            </div>
            <Link href="/projects">
              <Button
                variant="outline"
                className="border-gray-300 text-gray-900 hover:bg-gray-50 bg-transparent hidden sm:flex px-8"
              >
                Все проекты
              </Button>
            </Link>
          </div>

          {/* Мобильная версия - карусель */}
          <div className="block md:hidden mb-8">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
              aria-label="Карусель проектов"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {projectItems.map((item) => (
                  <CarouselItem key={item.id} className="pl-2 md:pl-4 basis-full">
                    <Card className="hover:shadow-lg transition-all duration-300 border border-gray-300 h-full flex flex-col">
                      <CardHeader>
                        <div className="w-full aspect-video mb-4 rounded-lg border border-gray-300 overflow-hidden">
                          <Image
                            src={item.image || "/placeholder.svg?height=250&width=400"}
                            alt={item.title}
                            width={400}
                            height={250}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <CardTitle className="text-lg leading-tight">
                          <Link href={`/projects/${item.id}`} className="hover:text-gray-700 transition-colors">
                            {item.title}
                          </Link>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex flex-col flex-grow">
                        <CardDescription className="mb-4 text-gray-600 leading-relaxed flex-grow line-clamp-3">
                          {item.description}
                        </CardDescription>
                        <div className="flex items-center text-sm text-gray-900 mb-6">
                          <MapPin className="w-4 h-4 mr-2" />
                          {item.location}
                        </div>
                        <Link href={`/projects/${item.id}`}>
                          <Button className="bg-[#111827] text-white hover:bg-[#111827]/90 w-full">
                            Смотреть проект
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex" aria-label="Предыдущий проект" />
              <CarouselNext className="hidden sm:flex" aria-label="Следующий проект" />
            </Carousel>
          </div>

          {/* Планшетная версия - сетка 2 колонки */}
          <div className="hidden md:grid xl:hidden grid-cols-2 gap-6 mb-8">
            {projectItems.map((item) => (
              <Card
                key={item.id}
                className="hover:shadow-lg transition-all duration-300 border border-gray-300 h-full flex flex-col"
              >
                <CardHeader>
                  <div className="w-full aspect-video mb-4 rounded-lg border border-gray-300 overflow-hidden">
                    <Image
                      src={item.image || "/placeholder.svg?height=250&width=400"}
                      alt={item.title}
                      width={400}
                      height={250}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    <Link href={`/projects/${item.id}`} className="hover:text-gray-700 transition-colors">
                      {item.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow">
                  <CardDescription className="mb-4 text-gray-600 leading-relaxed flex-grow line-clamp-3">
                    {item.description}
                  </CardDescription>
                  <div className="flex items-center text-sm text-gray-900 mb-6">
                    <MapPin className="w-4 h-4 mr-2" />
                    {item.location}
                  </div>
                  <Link href={`/projects/${item.id}`}>
                    <Button className="bg-[#111827] text-white hover:bg-[#111827]/90 w-full">Смотреть проект</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Десктопная версия - сетка 3 колонки */}
          <div className="hidden xl:grid grid-cols-3 gap-6 mb-8">
            {projectItems.map((item) => (
              <Card
                key={item.id}
                className="hover:shadow-lg transition-all duration-300 border border-gray-300 h-full flex flex-col"
              >
                <CardHeader>
                  <div className="w-full aspect-video mb-4 rounded-lg border border-gray-300 overflow-hidden">
                    <Image
                      src={item.image || "/placeholder.svg?height=250&width=400"}
                      alt={item.title}
                      width={400}
                      height={250}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    <Link href={`/projects/${item.id}`} className="hover:text-gray-700 transition-colors">
                      {item.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow">
                  <CardDescription className="mb-4 text-gray-600 leading-relaxed flex-grow line-clamp-3">
                    {item.description}
                  </CardDescription>
                  <div className="flex items-center text-sm text-gray-900 mb-6">
                    <MapPin className="w-4 h-4 mr-2" />
                    {item.location}
                  </div>
                  <Link href={`/projects/${item.id}`}>
                    <Button className="bg-[#111827] text-white hover:bg-[#111827]/90 w-full">Смотреть проект</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Мобильная кнопка "Все проекты" */}
          <div className="block sm:hidden text-center">
            <Link href="/projects">
              <Button variant="outline" className="border-gray-300 text-gray-900 hover:bg-gray-50 bg-transparent px-8">
                Все проекты
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20" aria-labelledby="news-heading">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 id="news-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Последние новости
              </h2>
              <p className="text-gray-600 mt-2">Актуальная информация о наших проектах и достижениях</p>
            </div>
            <Link href="/news">
              <Button
                variant="outline"
                className="border-gray-300 text-gray-900 hover:bg-gray-50 bg-transparent hidden sm:flex px-8"
              >
                Все новости
              </Button>
            </Link>
          </div>

          {newsItems.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">Новости пока не добавлены</p>
            </div>
          ) : (
            <>
              {/* Мобильная версия - карусель */}
              <div className="block md:hidden mb-8">
                <Carousel
                  opts={{
                    align: "start",
                    loop: true,
                  }}
                  className="w-full"
                  aria-label="Карусель новостей"
                >
                  <CarouselContent className="-ml-2 md:-ml-4">
                    {newsItems.map((item) => (
                      <CarouselItem key={item.id} className="pl-2 md:pl-4 basis-full">
                        <Card className="hover:shadow-lg transition-all duration-300 border border-gray-300 h-full flex flex-col">
                          <CardHeader>
                            <div className="w-full aspect-video mb-4 rounded-lg border border-gray-300 overflow-hidden">
                              <Image
                                src={item.image || "/placeholder.svg?height=200&width=400"}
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
                              <Button className="bg-[#111827] text-white hover:bg-[#111827]/90 w-full">
                                Читать статью
                              </Button>
                            </Link>
                          </CardContent>
                        </Card>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden sm:flex" aria-label="Предыдущая новость" />
                  <CarouselNext className="hidden sm:flex" aria-label="Следующая новость" />
                </Carousel>
              </div>

              {/* Планшетная версия - сетка 2 колонки */}
              <div className="hidden md:grid xl:hidden grid-cols-2 gap-6 mb-8">
                {newsItems.map((item) => (
                  <Card
                    key={item.id}
                    className="hover:shadow-lg transition-all duration-300 border border-gray-300 h-full flex flex-col"
                  >
                    <CardHeader>
                      <div className="w-full aspect-video mb-4 rounded-lg border border-gray-300 overflow-hidden">
                        <Image
                          src={item.image || "/placeholder.svg?height=200&width=400"}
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
              <div className="hidden xl:grid grid-cols-3 gap-6 mb-8">
                {newsItems.map((item) => (
                  <Card
                    key={item.id}
                    className="hover:shadow-lg transition-all duration-300 border border-gray-300 h-full flex flex-col"
                  >
                    <CardHeader>
                      <div className="w-full aspect-video mb-4 rounded-lg border border-gray-300 overflow-hidden">
                        <Image
                          src={item.image || "/placeholder.svg?height=200&width=400"}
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

          {/* Мобильная кнопка "Все новости" */}
          <div className="block sm:hidden text-center">
            <Link href="/news">
              <Button variant="outline" className="border-gray-300 text-gray-900 hover:bg-gray-50 bg-transparent px-8">
                Все новости
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col xl:flex-row gap-12 xl:gap-16">
            {/* Контактная информация: на десктопе слева, на планшете в ряд сверху */}
            <div className="xl:w-1/2">
              <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-1 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Телефон:</h3>
                  <div className="space-y-2 text-gray-600">
                    {homepageData.contacts?.phone1 && (
                      <p>
                        <a href={`tel:${homepageData.contacts.phone1.replace(/\s/g, "")}`} className="hover:underline">
                          {homepageData.contacts.phone1}
                        </a>
                      </p>
                    )}
                    {homepageData.contacts?.phone2 && (
                      <p>
                        <a href={`tel:${homepageData.contacts.phone2.replace(/\s/g, "")}`} className="hover:underline">
                          {homepageData.contacts.phone2}
                        </a>
                      </p>
                    )}
                    {homepageData.contacts?.phone3 && (
                      <p>
                        <a href={`tel:${homepageData.contacts.phone3.replace(/\s/g, "")}`} className="hover:underline">
                          {homepageData.contacts.phone3}
                        </a>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Почта:</h3>
                  <div className="space-y-2 text-gray-600">
                    <p>
                      <a
                        href={`mailto:${homepageData.contacts?.email || "info@right-select.kz"}`}
                        className="hover:underline"
                      >
                        {homepageData.contacts?.email || "info@right-select.kz"}
                      </a>
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Адрес:</h3>
                  <div className="space-y-1 text-gray-600">
                    <p>
                      <a
                        href="https://yandex.kz/maps/-/CHHqVMi-"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {homepageData.contacts?.address || "г. Алматы, ул. Толеби, зд. 302 Б, 3 этаж, 9 кабинет"}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Карта: на десктопе справа, на планшете внизу */}
            <div className="xl:w-1/2">
              <div className="rounded-lg border border-gray-300 overflow-hidden" style={{ aspectRatio: "16/9" }}>
                {homepageData.contacts?.mapIframe ? (
                  <div
                    dangerouslySetInnerHTML={{ __html: homepageData.contacts.mapIframe }}
                    className="w-full h-full [&>div]:w-full [&>div]:h-full [&_iframe]:w-full [&_iframe]:h-full [&_iframe]:border-0"
                    style={{ width: "100%", height: "100%" }}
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
                      src="https://yandex.kz/map-widget/v1/org/right_select/141406226452/?ll=76.847657%2C43.242739&utm_source=share&z=16"
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      allowFullScreen={true}
                      style={{ position: "relative" }}
                      title="Карта местоположения Right Select"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Duplicated CTA Section (Modified text retained) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="relative w-full overflow-hidden h-[300px] bg-gray-200 rounded-lg">
            {/* Background Image */}
            {homepageData.cta?.backgroundImage ? (
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${homepageData.cta.backgroundImage})` }}
              />
            ) : null}
            <div className="absolute inset-0 bg-[#111826]/80"></div>
            <div className="absolute inset-0 flex items-center px-12">
              <div className="max-w-2xl text-left">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">
                  {homepageData.cta?.title || "Нужна консультация по выбору услуг?"}
                </h2>
                <p className="text-gray-300 mb-6 sm:mb-8 text-base sm:text-lg leading-relaxed">
                  {homepageData.cta?.subtitle ||
                    "Наши специалисты помогут определить оптимальное решение для вашего проекта"}
                </p>
                <Link href="/services">
                  <Button
                    size="lg"
                    className="bg-white text-[#111826] hover:bg-gray-100 border border-gray-300 text-sm sm:text-base"
                  >
                    {homepageData.cta?.buttonText || "Получить консультацию"}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { supabaseService, type Project, type ProjectsData } from "@/lib/supabase-service"

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [projectsData, setProjectsData] = useState<ProjectsData | null>(null)

  useEffect(() => {
    const loadData = async () => {
      // Загружаем все проекты из Supabase
      const allProjects = await supabaseService.getProjects()
    // Показываем только опубликованные проекты
      const publishedProjects = allProjects.filter((project: Project) => project.published)
    setProjects(publishedProjects)

    // Загружаем данные страницы проектов
      const pageData = await supabaseService.getProjectsPage()
    setProjectsData(pageData)
    }

    loadData()
  }, [])

  if (!projectsData) {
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

  return (
    <div className="min-h-screen bg-white">
      {/* Spacer для компенсации fixed навбара */}
      <div className="h-20"></div>

      {/* Hero Section */}
      <section className="relative text-white py-24">
        {/* Background */}
        {projectsData.hero.backgroundImage ? (
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${projectsData.hero.backgroundImage})` }}
          >
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-[#111826] via-gray-900 to-gray-800"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#111826]/90 to-transparent"></div>
          </>
        )}

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="max-w-4xl">
            {/* Breadcrumb */}
            <div className="mb-6 text-sm">
              <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                Главная
              </Link>
              <span className="text-gray-300 mx-2">/</span>
              <span className="text-white">Проекты</span>
            </div>
            <h1 className="text-5xl font-bold mb-6">{projectsData.hero.title}</h1>
            <p className="text-xl text-gray-200 leading-relaxed">{projectsData.hero.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          {projects.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">Проекты пока не добавлены</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
              {projects.map((project) => (
                <Card
                  key={project.id}
                  className="hover:shadow-lg transition-all duration-300 border border-gray-300 h-full flex flex-col"
                >
                  <CardHeader>
                    <div className="relative w-full aspect-video mb-4 rounded-lg border border-gray-300 overflow-hidden">
                      <Image
                        src={project.image || "/placeholder.svg?height=250&width=400"}
                        alt={project.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                    <CardTitle className="text-lg leading-tight line-clamp-2">
                      <Link href={`/projects/${project.id}`} className="hover:text-gray-700 transition-colors">
                        {project.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-grow">
                    <CardDescription className="mb-4 text-gray-600 leading-relaxed line-clamp-3 flex-grow">
                      {project.description}
                    </CardDescription>
                    <div className="flex items-center text-sm text-gray-900 mb-6">
                      <MapPin className="w-4 h-4 mr-2" />
                      {project.location}
                    </div>
                    <Link href={`/projects/${project.id}`}>
                      <Button className="bg-[#111827] text-white hover:bg-[#111827]/90 w-full">Смотреть проект</Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

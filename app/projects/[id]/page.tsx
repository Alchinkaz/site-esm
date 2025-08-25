"use client"

import { MapPin, Calendar } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import { supabaseService, type Project } from "@/lib/supabase-service"

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<Project | null>(null)
  const [relatedProjects, setRelatedProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const loadProject = async () => {
      try {
        const allProjects = await supabaseService.getProjects()
        const currentProject = allProjects.find((p: Project) => p.id === params.id && p.published)

        if (currentProject) {
          setProject(currentProject)
          // Загружаем связанные проекты (исключая текущий)
          const related = allProjects.filter((p: Project) => p.id !== params.id && p.published).slice(0, 3)
          setRelatedProjects(related)
        } else {
          setNotFound(true)
        }
      } catch (error) {
        console.error("Error loading project:", error)
        setNotFound(true)
      } finally {
        setIsLoading(false)
      }
    }

    loadProject()
  }, [params.id])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="h-20"></div>
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Загрузка проекта...</p>
          </div>
        </div>
      </div>
    )
  }

  if (notFound || !project) {
    return (
      <div className="min-h-screen bg-white">
        <div className="h-20"></div>
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Проект не найден</h1>
            <p className="text-gray-600">К сожалению, запрошенный проект не существует или не опубликован.</p>
            <Link
              href="/projects"
              className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Вернуться к списку проектов
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Spacer для компенсации fixed навбара */}
      <div className="h-20"></div>

      {/* Header */}
      <section
        className="relative bg-gradient-to-br from-[#111826] via-gray-900 to-gray-800 text-white py-24"
        style={
          project.heroImage
            ? {
                backgroundImage: `linear-gradient(rgba(17, 24, 38, 0.8), rgba(17, 24, 38, 0.8)), url(${project.heroImage})`,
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
              <Link href="/projects" className="text-gray-300 hover:text-white transition-colors">
                Проекты
              </Link>
              <span className="text-gray-300 mx-2">/</span>
              <span className="text-white">{project.title}</span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-6">{project.title}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center text-sm text-gray-200">
                <MapPin className="w-4 h-4 mr-2" />
                {project.location}
              </div>
              <div className="flex items-center text-sm text-gray-200">
                <Calendar className="w-4 h-4 mr-2" />
                {project.date}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Main Content Image */}
          {project.contentImage && (
            <div className="w-full mb-12">
              <Image
                src={project.contentImage || "/placeholder.svg"}
                alt={project.title}
                width={800}
                height={450}
                className="w-full h-auto rounded-lg border border-gray-300 aspect-video object-cover"
              />
            </div>
          )}

          {/* Project Content Blocks */}
          <div className="space-y-16">
            {/* Задача */}
            {project.task && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Задача</h2>
                <div className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">{project.task}</div>
              </div>
            )}

            {/* Решение */}
            {project.solution && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Решение</h2>
                <div className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">{project.solution}</div>
              </div>
            )}

            {/* Результат */}
            {project.result && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Результат</h2>
                <div className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">{project.result}</div>
              </div>
            )}

            {/* Характеристики проекта */}
            {project.characteristics && project.characteristics.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Характеристики проекта</h2>
                <div className="space-y-4">
                  {project.characteristics.map((characteristic, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0"
                    >
                      <span className="text-gray-600 font-medium">{characteristic.name}:</span>
                      <span className="text-gray-900 font-semibold text-right">{characteristic.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

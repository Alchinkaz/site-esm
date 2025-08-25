"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Plus, Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import type { Project } from "@/lib/supabase-service"

interface ProjectEditFormProps {
  project: Project
  onSave: (project: Project) => void
  onCancel: () => void
}

export function ProjectEditForm({ project, onSave, onCancel }: ProjectEditFormProps) {
  const router = useRouter()
  const [localData, setLocalData] = useState(() => {
    console.log("=== ProjectEditForm: Initial project data ===")
    console.log("Project:", project)

    const initialData = {
      ...project,
      characteristics: project.characteristics || [{ name: "", value: "" }],
      // Убеждаемся, что все обязательные поля заполнены
      title: project.title || "",
      description: project.description || "",
      content: project.content || "",
      location: project.location || "",
      date:
        project.date ||
        new Date().toLocaleDateString("ru-RU", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
      image: project.image || "",
      heroImage: project.heroImage || "",
      contentImage: project.contentImage || "",
      task: project.task || "",
      solution: project.solution || "",
      result: project.result || "",
      published: project.published || false,
      show_on_homepage: project.show_on_homepage || false,
    }

    console.log("Initial localData:", initialData)
    return initialData
  })

  // Проверка авторизации
  useEffect(() => {
    const checkAuth = () => {
      try {
        const token = localStorage.getItem("admin_token")
        const userData = localStorage.getItem("current_user")

        if (!token || token !== "authenticated" || !userData) {
          router.push("/admin/login")
          return
        }
      } catch (error) {
        console.error("Error checking auth:", error)
        router.push("/admin/login")
        return
      }
    }

    checkAuth()
  }, [router])

  const updateLocalData = (field: string, value: any) => {
    console.log(`=== ProjectEditForm: Updating field ${field} ===`)
    console.log("Old value:", localData[field])
    console.log("New value:", value)

    setLocalData((prev) => {
      const newData = { ...prev, [field]: value }
      console.log("Updated localData:", newData)
      return newData
    })
  }

  const validateData = () => {
    console.log("=== ProjectEditForm: Validating data ===")
    console.log("Current localData:", localData)

    const errors = []

    if (!localData.title?.trim()) {
      errors.push("Заголовок обязателен")
    }

    if (!localData.description?.trim()) {
      errors.push("Описание обязательно")
    }

    if (!localData.date?.trim()) {
      errors.push("Дата обязательна")
    }

    if (!localData.content?.trim()) {
      errors.push("Содержание проекта обязательно")
    }

    console.log("Validation errors:", errors)
    return errors
  }

  const handleSave = () => {
    console.log("=== ProjectEditForm: Saving project ===")
    console.log("Project data to save:", localData)

    // Валидация данных
    const errors = validateData()
    if (errors.length > 0) {
      alert("Ошибки валидации:\n" + errors.join("\n"))
      return
    }

    // Очищаем пустые характеристики
    const cleanedData = {
      ...localData,
      characteristics: localData.characteristics.filter((char) => char.name?.trim() || char.value?.trim()),
    }

    console.log("Cleaned data for save:", cleanedData)
    onSave(cleanedData)
  }

  const addCharacteristic = () => {
    const newCharacteristics = [...localData.characteristics, { name: "", value: "" }]
    updateLocalData("characteristics", newCharacteristics)
  }

  const removeCharacteristic = (index: number) => {
    if (localData.characteristics.length > 1) {
      const newCharacteristics = localData.characteristics.filter((_, i) => i !== index)
      updateLocalData("characteristics", newCharacteristics)
    }
  }

  const updateCharacteristic = (index: number, field: "name" | "value", value: string) => {
    const newCharacteristics = [...localData.characteristics]
    newCharacteristics[index] = { ...newCharacteristics[index], [field]: value }
    updateLocalData("characteristics", newCharacteristics)
  }

  useEffect(() => {
    console.log("=== ProjectEditForm: LocalData changed ===")
    console.log("Current localData:", localData)
  }, [localData])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {project.id ? "Редактировать проект" : "Добавить проект"}
          </h1>
          <p className="text-muted-foreground">
            {project.id ? "Изменить информацию о проекте" : "Создать новый проект"}
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={onCancel} variant="outline">
            Отмена
          </Button>
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            {project.id ? "Сохранить изменения" : "Создать проект"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Images */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Изображения проекта</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Main Image (для карточки) */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Основное изображение (для карточки)</Label>
                <div className="space-y-3">
                  <div className="aspect-video bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
                    {localData.image ? (
                      <img
                        src={localData.image || "/placeholder.svg"}
                        alt="Основное изображение"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = "none"
                          target.nextElementSibling?.classList.remove("hidden")
                        }}
                      />
                    ) : null}
                    <div className="text-center text-slate-500 hidden">
                      <FileText className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm">Предварительный просмотр</p>
                    </div>
                  </div>
                  <Input
                    value={localData.image || ""}
                    onChange={(e) => updateLocalData("image", e.target.value)}
                    placeholder="Ссылка на основное изображение для карточки"
                  />
                  <p className="text-xs text-muted-foreground">Это изображение отображается в списке проектов</p>
                </div>
              </div>

              {/* Hero Image */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Hero изображение (фон заголовка)</Label>
                <div className="space-y-3">
                  <div className="aspect-video bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
                    {localData.heroImage ? (
                      <img
                        src={localData.heroImage || "/placeholder.svg"}
                        alt="Hero изображение"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = "none"
                          target.nextElementSibling?.classList.remove("hidden")
                        }}
                      />
                    ) : null}
                    <div className="text-center text-slate-500 hidden">
                      <FileText className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm">Предварительный просмотр</p>
                    </div>
                  </div>
                  <Input
                    value={localData.heroImage || ""}
                    onChange={(e) => updateLocalData("heroImage", e.target.value)}
                    placeholder="Ссылка на Hero изображение"
                  />
                  <p className="text-xs text-muted-foreground">
                    Фоновое изображение для Hero секции на странице проекта
                  </p>
                </div>
              </div>

              {/* Content Image */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Изображение контента</Label>
                <div className="space-y-3">
                  <div className="aspect-video bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
                    {localData.contentImage ? (
                      <img
                        src={localData.contentImage || "/placeholder.svg"}
                        alt="Изображение контента"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = "none"
                          target.nextElementSibling?.classList.remove("hidden")
                        }}
                      />
                    ) : null}
                    <div className="text-center text-slate-500 hidden">
                      <FileText className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm">Предварительный просмотр</p>
                    </div>
                  </div>
                  <Input
                    value={localData.contentImage || ""}
                    onChange={(e) => updateLocalData("contentImage", e.target.value)}
                    placeholder="Ссылка на изображение контента"
                  />
                  <p className="text-xs text-muted-foreground">Большое изображение в начале статьи</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Project Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Основная информация */}
          <Card>
            <CardHeader>
              <CardTitle>Основная информация</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="title">Название проекта *</Label>
                <Input
                  id="title"
                  value={localData.title || ""}
                  onChange={(e) => updateLocalData("title", e.target.value)}
                  placeholder="Введите название проекта"
                />
              </div>

              <div>
                <Label htmlFor="description">Краткое описание *</Label>
                <Textarea
                  id="description"
                  value={localData.description || ""}
                  onChange={(e) => updateLocalData("description", e.target.value)}
                  rows={3}
                  placeholder="Краткое описание проекта для списка"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Дата реализации *</Label>
                  <Input
                    id="date"
                    value={localData.date || ""}
                    onChange={(e) => updateLocalData("date", e.target.value)}
                    placeholder="15 декабря 2024"
                  />
                </div>
                <div>
                  <Label htmlFor="location">Местоположение</Label>
                  <Input
                    id="location"
                    value={localData.location || ""}
                    onChange={(e) => updateLocalData("location", e.target.value)}
                    placeholder="г. Алматы, Казахстан"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Детали проекта */}
          <Card>
            <CardHeader>
              <CardTitle>Детали проекта</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="task">Задача</Label>
                <Textarea
                  id="task"
                  value={localData.task || ""}
                  onChange={(e) => updateLocalData("task", e.target.value)}
                  rows={3}
                  placeholder="Описание задачи проекта"
                />
              </div>

              <div>
                <Label htmlFor="solution">Решение</Label>
                <Textarea
                  id="solution"
                  value={localData.solution || ""}
                  onChange={(e) => updateLocalData("solution", e.target.value)}
                  rows={3}
                  placeholder="Описание решения"
                />
              </div>

              <div>
                <Label htmlFor="result">Результат</Label>
                <Textarea
                  id="result"
                  value={localData.result || ""}
                  onChange={(e) => updateLocalData("result", e.target.value)}
                  rows={3}
                  placeholder="Описание результата проекта"
                />
              </div>
            </CardContent>
          </Card>

          {/* Содержание проекта */}
          <Card>
            <CardHeader>
              <CardTitle>Содержание проекта *</CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <Label htmlFor="content">Полное описание проекта</Label>
                <Textarea
                  id="content"
                  value={localData.content || ""}
                  onChange={(e) => updateLocalData("content", e.target.value)}
                  rows={8}
                  placeholder="Подробное описание проекта"
                />
              </div>
            </CardContent>
          </Card>

          {/* Характеристики проекта */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Характеристики проекта</CardTitle>
                <Button onClick={addCharacteristic} size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Добавить характеристику
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {localData.characteristics.map((characteristic, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-sm font-medium">Характеристика {index + 1}</h4>
                      {localData.characteristics.length > 1 && (
                        <Button
                          onClick={() => removeCharacteristic(index)}
                          size="sm"
                          variant="outline"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Название</Label>
                        <Input
                          value={characteristic.name}
                          onChange={(e) => updateCharacteristic(index, "name", e.target.value)}
                          placeholder="Название характеристики"
                        />
                      </div>
                      <div>
                        <Label>Значение</Label>
                        <Input
                          value={characteristic.value}
                          onChange={(e) => updateCharacteristic(index, "value", e.target.value)}
                          placeholder="Значение характеристики"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Настройки публикации */}
          <Card>
            <CardHeader>
              <CardTitle>Настройки публикации</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="published">Опубликовать проект</Label>
                  <Switch
                    id="published"
                    checked={localData.published || false}
                    onCheckedChange={(checked) => updateLocalData("published", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="show_on_homepage">Показать на главной</Label>
                  <Switch
                    id="show_on_homepage"
                    checked={localData.show_on_homepage || false}
                    onCheckedChange={(checked) => updateLocalData("show_on_homepage", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

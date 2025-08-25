"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Trash2 } from "lucide-react"
import type { HomepageData } from "@/lib/supabase-service"

interface HomepageManagementProps {
  homepageEditData: HomepageData
  hasHomepageChanges: boolean
  onUpdateData: (data: HomepageData) => void
  onSave: () => void
  onCancel: () => void
  onMarkChanges: () => void
}

const defaultHomepageData: HomepageData = {
  hero: { title: "", subtitle: "", badge: "", backgroundImage: "" },
  about: { title: "", text1: "", text2: "", image: "" },
  advantages: [],
  clients: [],
  ctaShop: { title: "", subtitle: "", buttonText: "", backgroundImage: "" },
  cta: { title: "", subtitle: "", buttonText: "", backgroundImage: "" },
  contacts: { phone1: "", phone2: "", phone3: "", email: "", address: "", mapIframe: "" }
}

export function HomepageManagement({
  homepageEditData,
  hasHomepageChanges,
  onUpdateData,
  onSave,
  onCancel,
  onMarkChanges,
}: HomepageManagementProps) {
  const router = useRouter()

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

  const updateField = (section: string, field: string, value: any) => {
    const newData = {
      ...homepageEditData,
      [section]: { ...homepageEditData[section], [field]: value },
    }
    onUpdateData(newData)
    onMarkChanges()
  }

  const updateNestedField = (section: string, subsection: string, field: string, value: any) => {
    const newData = {
      ...homepageEditData,
      [section]: {
        ...homepageEditData[section],
        [subsection]: { ...homepageEditData[section][subsection], [field]: value },
      },
    }
    onUpdateData(newData)
    onMarkChanges()
  }

  const addClient = () => {
    const newClient = {
      id: Date.now().toString(),
      name: "",
      logoUrl: "",
    }
    const newData = {
      ...homepageEditData,
      clients: [...homepageEditData.clients, newClient],
    }
    onUpdateData(newData)
    onMarkChanges()
  }

  const updateClient = (index: number, field: string, value: string) => {
    const newClients = [...homepageEditData.clients]
    newClients[index] = { ...newClients[index], [field]: value }
    const newData = { ...homepageEditData, clients: newClients }
    onUpdateData(newData)
    onMarkChanges()
  }

  const removeClient = (index: number) => {
    const newClients = homepageEditData.clients.filter((_, i) => i !== index)
    const newData = { ...homepageEditData, clients: newClients }
    onUpdateData(newData)
    onMarkChanges()
  }

  const updateAdvantage = (index: number, field: string, value: string) => {
    const newAdvantages = [...homepageEditData.advantages]
    if (!newAdvantages[index]) {
      newAdvantages[index] = { id: (index + 1).toString(), title: "", description: "", icon: "Award", color: "blue" }
    }
    newAdvantages[index] = { ...newAdvantages[index], [field]: value }
    const newData = { ...homepageEditData, advantages: newAdvantages }
    onUpdateData(newData)
    onMarkChanges()
  }

  const data = { ...defaultHomepageData, ...homepageEditData };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Управление главной страницей</h1>
          <p className="text-muted-foreground">Настройте содержимое главной страницы сайта</p>
        </div>
        {hasHomepageChanges && (
          <div className="flex gap-2">
            <Button onClick={onCancel} variant="outline">
              Отмена
            </Button>
            <Button onClick={onSave} className="bg-blue-600 hover:bg-blue-700">
              Сохранить изменения
            </Button>
          </div>
        )}
      </div>

      {/* Hero секция */}
      <Card>
        <CardHeader>
          <CardTitle>Hero секция</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="hero-title">Заголовок</Label>
            <Input
              id="hero-title"
              value={data.hero?.title || ""}
              onChange={(e) => updateField("hero", "title", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="hero-subtitle">Подзаголовок</Label>
            <Textarea
              id="hero-subtitle"
              value={data.hero?.subtitle || ""}
              onChange={(e) => updateField("hero", "subtitle", e.target.value)}
              rows={3}
            />
          </div>
          <div>
            <Label htmlFor="hero-background">Фоновое изображение (URL)</Label>
            <Input
              id="hero-background"
              value={data.hero?.backgroundImage || ""}
              onChange={(e) => updateField("hero", "backgroundImage", e.target.value)}
              placeholder="https://example.com/hero-background.jpg"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Если изображение не указано, будет использован градиент
            </p>
          </div>
        </CardContent>
      </Card>

      {/* О компании секция */}
      <Card>
        <CardHeader>
          <CardTitle>Секция "О компании"</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="about-title">Заголовок</Label>
            <Input
              id="about-title"
              value={data.about?.title || ""}
              onChange={(e) => updateField("about", "title", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="about-text1">Первый абзац</Label>
            <Textarea
              id="about-text1"
              value={data.about?.text1 || ""}
              onChange={(e) => updateField("about", "text1", e.target.value)}
              rows={3}
            />
          </div>
          <div>
            <Label htmlFor="about-text2">Второй абзац</Label>
            <Textarea
              id="about-text2"
              value={data.about?.text2 || ""}
              onChange={(e) => updateField("about", "text2", e.target.value)}
              rows={3}
            />
          </div>
          <div>
            <Label htmlFor="about-image">Изображение (URL)</Label>
            <Input
              id="about-image"
              value={data.about?.image || ""}
              onChange={(e) => updateField("about", "image", e.target.value)}
              placeholder="https://example.com/about-image.jpg"
            />
          </div>
        </CardContent>
      </Card>

      {/* Преимущества */}
      <Card>
        <CardHeader>
          <CardTitle>Статистика</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Статистика 1 - Значение</Label>
              <Input
                value={data.advantages[0]?.title || ""}
                onChange={(e) => updateAdvantage(0, "title", e.target.value)}
              />
              <Label className="mt-2">Статистика 1 - Текст</Label>
              <Input
                value={data.advantages[0]?.description || ""}
                onChange={(e) => updateAdvantage(0, "description", e.target.value)}
              />
            </div>
            <div>
              <Label>Статистика 2 - Значение</Label>
              <Input
                value={data.advantages[1]?.title || ""}
                onChange={(e) => updateAdvantage(1, "title", e.target.value)}
              />
              <Label className="mt-2">Статистика 2 - Текст</Label>
              <Input
                value={data.advantages[1]?.description || ""}
                onChange={(e) => updateAdvantage(1, "description", e.target.value)}
              />
            </div>
            <div>
              <Label>Статистика 3 - Значение</Label>
              <Input
                value={data.advantages[2]?.title || ""}
                onChange={(e) => updateAdvantage(2, "title", e.target.value)}
              />
              <Label className="mt-2">Статистика 3 - Текст</Label>
              <Input
                value={data.advantages[2]?.description || ""}
                onChange={(e) => updateAdvantage(2, "description", e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Клиенты */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Клиенты и партнеры</CardTitle>
            <Button onClick={addClient} size="sm" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Добавить клиента
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {(data.clients || []).map((client, index) => (
              <div key={client.id} className="border rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                  <div>
                    <Label>Название компании</Label>
                    <Input
                      value={client.name}
                      onChange={(e) => updateClient(index, "name", e.target.value)}
                      placeholder="Название компании"
                    />
                  </div>
                  <div>
                    <Label>URL логотипа</Label>
                    <Input
                      value={client.logoUrl}
                      onChange={(e) => updateClient(index, "logoUrl", e.target.value)}
                      placeholder="https://example.com/logo.png"
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-3">
                  <Button
                    onClick={() => removeClient(index)}
                    size="sm"
                    variant="outline"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Удалить
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* CTA секции */}
      <Card>
        <CardHeader>
          <CardTitle>CTA секции</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* CTA Shop */}
          <div className="border rounded-lg p-4">
            <h4 className="font-medium mb-3">CTA Магазин</h4>
            <div className="space-y-3">
              <div>
                <Label>Заголовок</Label>
                <Input
                  value={data.ctaShop?.title || ""}
                  onChange={(e) => updateField("ctaShop", "title", e.target.value)}
                />
              </div>
              <div>
                <Label>Подзаголовок</Label>
                <Textarea
                  value={data.ctaShop?.subtitle || ""}
                  onChange={(e) => updateField("ctaShop", "subtitle", e.target.value)}
                  rows={2}
                />
              </div>
              <div>
                <Label>Текст кнопки</Label>
                <Input
                  value={data.ctaShop?.buttonText || ""}
                  onChange={(e) => updateField("ctaShop", "buttonText", e.target.value)}
                />
              </div>
              <div>
                <Label>Фоновое изображение (URL)</Label>
                <Input
                  value={data.ctaShop?.backgroundImage || ""}
                  onChange={(e) => updateField("ctaShop", "backgroundImage", e.target.value)}
                  placeholder="https://example.com/cta-background.jpg"
                />
              </div>
            </div>
          </div>

          {/* CTA Services */}
          <div className="border rounded-lg p-4">
            <h4 className="font-medium mb-3">CTA Услуги</h4>
            <div className="space-y-3">
              <div>
                <Label>Заголовок</Label>
                <Input
                  value={data.cta?.title || ""}
                  onChange={(e) => updateField("cta", "title", e.target.value)}
                />
              </div>
              <div>
                <Label>Подзаголовок</Label>
                <Textarea
                  value={data.cta?.subtitle || ""}
                  onChange={(e) => updateField("cta", "subtitle", e.target.value)}
                  rows={2}
                />
              </div>
              <div>
                <Label>Текст кнопки</Label>
                <Input
                  value={data.cta?.buttonText || ""}
                  onChange={(e) => updateField("cta", "buttonText", e.target.value)}
                />
              </div>
              <div>
                <Label>Фоновое изображение (URL)</Label>
                <Input
                  value={data.cta?.backgroundImage || ""}
                  onChange={(e) => updateField("cta", "backgroundImage", e.target.value)}
                  placeholder="https://example.com/cta-background.jpg"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Контакты */}
      <Card>
        <CardHeader>
          <CardTitle>Контактная информация</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Телефон 1</Label>
              <Input
                value={data.contacts?.phone1 || ""}
                onChange={(e) => updateField("contacts", "phone1", e.target.value)}
              />
            </div>
            <div>
              <Label>Телефон 2</Label>
              <Input
                value={data.contacts?.phone2 || ""}
                onChange={(e) => updateField("contacts", "phone2", e.target.value)}
              />
            </div>
            <div>
              <Label>Телефон 3</Label>
              <Input
                value={data.contacts?.phone3 || ""}
                onChange={(e) => updateField("contacts", "phone3", e.target.value)}
              />
            </div>
          </div>
          <div>
            <Label>Email</Label>
            <Input
              value={data.contacts?.email || ""}
              onChange={(e) => updateField("contacts", "email", e.target.value)}
            />
          </div>
          <div>
            <Label>Адрес</Label>
            <Input
              value={data.contacts?.address || ""}
              onChange={(e) => updateField("contacts", "address", e.target.value)}
            />
          </div>
          <div>
            <Label>Код карты (iframe)</Label>
            <Textarea
              value={data.contacts?.mapIframe || ""}
              onChange={(e) => updateField("contacts", "mapIframe", e.target.value)}
              rows={3}
              placeholder="<iframe src='...'></iframe>"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

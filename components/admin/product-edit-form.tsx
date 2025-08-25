"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Plus, Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ProductEditFormProps {
  product: any
  categories: any[]
  brands: any[]
  onSave: (product: any) => void
  onCancel: () => void
}

export function ProductEditForm({ product, categories, brands, onSave, onCancel }: ProductEditFormProps) {
  const router = useRouter()
  const [localData, setLocalData] = useState(() => ({
    ...product,
    features: product.features || [""],
    technical_specs: product.technical_specs || [{ name: "", value: "" }],
    applications: product.applications || [""],
    advantages: product.advantages || [""],
    additional_images: product.additional_images || [],
  }))

  useEffect(() => {
    console.log("=== PRODUCT EDIT FORM INITIALIZED ===")
    console.log("Product data:", product)
    console.log("Categories:", categories)
    console.log("Brands:", brands)
    console.log("Local data category:", localData.category)
    console.log("Local data brand:", localData.brand)
    console.log("=== END INITIALIZATION ===")
  }, [])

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
    console.log(`Updating field ${field} with value:`, value)
    setLocalData((prev) => {
      const newData = { ...prev, [field]: value }
      console.log("New local data:", newData)
      return newData
    })
  }

  const updateArray = (field: string, index: number, value: any) => {
    setLocalData((prev) => ({
      ...prev,
      [field]: prev[field].map((item: any, i: number) => (i === index ? value : item)),
    }))
  }

  const addToArray = (field: string, defaultValue: any) => {
    setLocalData((prev) => ({
      ...prev,
      [field]: [...prev[field], defaultValue],
    }))
  }

  const removeFromArray = (field: string, index: number) => {
    setLocalData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_: any, i: number) => i !== index),
    }))
  }

  const addAdditionalImage = () => {
    setLocalData((prev) => ({
      ...prev,
      additional_images: [...prev.additional_images, ""],
    }))
  }

  const removeAdditionalImage = (index: number) => {
    setLocalData((prev) => ({
      ...prev,
      additional_images: prev.additional_images.filter((_: any, i: number) => i !== index),
    }))
  }

  const updateAdditionalImage = (index: number, value: string) => {
    setLocalData((prev) => ({
      ...prev,
      additional_images: prev.additional_images.map((img: string, i: number) => (i === index ? value : img)),
    }))
  }

  const handleSave = () => {
    console.log("=== SAVING PRODUCT DATA ===")
    console.log("Product ID:", localData.id)
    console.log("Category:", localData.category)
    console.log("Brand:", localData.brand)
    console.log("Hero background image:", localData.hero_background_image)
    console.log("Full product data:", localData)
    console.log("=== END SAVE DATA ===")
    onSave(localData)
  }

  useEffect(() => {
    console.log("ProductEditForm - Current hero_background_image:", localData.hero_background_image)
  }, [localData.hero_background_image])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Редактировать товар</h1>
          <p className="text-muted-foreground">Изменить информацию о товаре</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={onCancel} variant="outline">
            Отмена
          </Button>
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            Сохранить изменения
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Images */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Изображения товара</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Main Image */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Основное изображение</Label>
                <div className="space-y-3">
                  <div className="aspect-square bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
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
                      <Package className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm">Предварительный просмотр</p>
                    </div>
                  </div>
                  <Input
                    value={localData.image || ""}
                    onChange={(e) => updateLocalData("image", e.target.value)}
                    placeholder="Ссылка на основное изображение"
                  />
                </div>
              </div>

              {/* Additional Images */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Label className="text-sm font-medium">Дополнительные изображения</Label>
                  <Button onClick={addAdditionalImage} size="sm" variant="outline">
                    <Plus className="h-4 w-4 mr-1" />
                    Добавить
                  </Button>
                </div>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {localData.additional_images.map((image: string, index: number) => (
                    <div key={index} className="space-y-2">
                      <div className="aspect-video bg-slate-100 rounded-lg border border-slate-300 flex items-center justify-center overflow-hidden">
                        {image ? (
                          <img
                            src={image || "/placeholder.svg"}
                            alt={`Дополнительное ${index + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.style.display = "none"
                              target.nextElementSibling?.classList.remove("hidden")
                            }}
                          />
                        ) : null}
                        <div className="text-center text-slate-400 hidden">
                          <Package className="h-6 w-6 mx-auto mb-1" />
                          <p className="text-xs">Предпросмотр</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Input
                          value={image}
                          onChange={(e) => updateAdditionalImage(index, e.target.value)}
                          placeholder={`Ссылка на изображение ${index + 1}`}
                          className="flex-1"
                        />
                        <Button
                          onClick={() => removeAdditionalImage(index)}
                          size="sm"
                          variant="outline"
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {localData.additional_images.length === 0 && (
                  <div className="text-center py-8 text-slate-500">
                    <p className="text-sm">Дополнительные изображения не добавлены</p>
                  </div>
                )}
              </div>

              {/* Hero Background Image */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Фоновое изображение Hero секции</Label>
                <div className="space-y-3">
                  <div className="aspect-video bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
                    {localData.hero_background_image ? (
                      <img
                        src={localData.hero_background_image || "/placeholder.svg"}
                        alt="Фоновое изображение Hero секции"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = "none"
                          target.nextElementSibling?.classList.remove("hidden")
                        }}
                      />
                    ) : null}
                    <div className="text-center text-slate-500 hidden">
                      <Package className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm">Предварительный просмотр</p>
                    </div>
                  </div>
                  <Input
                    value={localData.hero_background_image || ""}
                    onChange={(e) => {
                      console.log("Hero background image input changed:", e.target.value)
                      updateLocalData("hero_background_image", e.target.value)
                    }}
                    placeholder="Ссылка на фоновое изображение для Hero секции"
                  />
                  <p className="text-xs text-muted-foreground">
                    Это изображение будет использоваться как фон Hero секции на странице товара. Если не указано, будет
                    использован градиент.
                  </p>
                  <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                    <strong>Отладка:</strong> {localData.hero_background_image || "Не задано"}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Product Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Основная информация */}
          <Card>
            <CardHeader>
              <CardTitle>Основная информация</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Название товара</Label>
                  <Input
                    id="title"
                    value={localData.title || ""}
                    onChange={(e) => updateLocalData("title", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="id">ID товара (для URL)</Label>
                  <Input id="id" value={localData.id || ""} onChange={(e) => updateLocalData("id", e.target.value)} />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Краткое описание</Label>
                <Textarea
                  id="description"
                  value={localData.description || ""}
                  onChange={(e) => updateLocalData("description", e.target.value)}
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="full_description">Полное описание</Label>
                <Textarea
                  id="full_description"
                  value={localData.full_description || ""}
                  onChange={(e) => updateLocalData("full_description", e.target.value)}
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Категория товара</Label>
                  <Select
                    value={localData.category || ""}
                    onValueChange={(value) => {
                      console.log("Category selected:", value)
                      updateLocalData("category", value)
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите категорию" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category: any) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-500 mt-1">Текущая категория: {localData.category || "Не выбрана"}</p>
                </div>
                <div>
                  <Label htmlFor="brand">Бренд товара</Label>
                  <Select
                    value={localData.brand || ""}
                    onValueChange={(value) => {
                      console.log("Brand selected:", value)
                      updateLocalData("brand", value)
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите бренд" />
                    </SelectTrigger>
                    <SelectContent>
                      {brands.map((brand: any) => (
                        <SelectItem key={brand.id} value={brand.id}>
                          {brand.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-500 mt-1">Текущий бренд: {localData.brand || "Не выбран"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Особенности */}
          <Card>
            <CardHeader>
              <CardTitle>Особенности товара</CardTitle>
            </CardHeader>
            <CardContent>
              {localData.features.map((feature: string, index: number) => (
                <div key={index} className="flex gap-2 mb-2">
                  <Input
                    value={feature}
                    onChange={(e) => updateArray("features", index, e.target.value)}
                    placeholder={`Особенность ${index + 1}`}
                  />
                  <Button onClick={() => removeFromArray("features", index)} size="sm" variant="outline" type="button">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button onClick={() => addToArray("features", "")} size="sm" variant="outline" type="button">
                <Plus className="h-4 w-4 mr-2" />
                Добавить особенность
              </Button>
            </CardContent>
          </Card>

          {/* Технические характеристики */}
          <Card>
            <CardHeader>
              <CardTitle>Технические характеристики</CardTitle>
            </CardHeader>
            <CardContent>
              {localData.technical_specs.map((spec: any, index: number) => (
                <div key={index} className="flex gap-2 mb-2">
                  <Input
                    value={spec.name || ""}
                    onChange={(e) => {
                      const newSpecs = [...localData.technical_specs]
                      newSpecs[index] = { ...newSpecs[index], name: e.target.value }
                      updateLocalData("technical_specs", newSpecs)
                    }}
                    placeholder="Название характеристики"
                  />
                  <Input
                    value={spec.value || ""}
                    onChange={(e) => {
                      const newSpecs = [...localData.technical_specs]
                      newSpecs[index] = { ...newSpecs[index], value: e.target.value }
                      updateLocalData("technical_specs", newSpecs)
                    }}
                    placeholder="Значение"
                  />
                  <Button
                    onClick={() => removeFromArray("technical_specs", index)}
                    size="sm"
                    variant="outline"
                    type="button"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                onClick={() => addToArray("technical_specs", { name: "", value: "" })}
                size="sm"
                variant="outline"
                type="button"
              >
                <Plus className="h-4 w-4 mr-2" />
                Добавить характеристику
              </Button>
            </CardContent>
          </Card>

          {/* Области применения */}
          <Card>
            <CardHeader>
              <CardTitle>Области применения</CardTitle>
            </CardHeader>
            <CardContent>
              {localData.applications.map((application: string, index: number) => (
                <div key={index} className="flex gap-2 mb-2">
                  <Input
                    value={application}
                    onChange={(e) => updateArray("applications", index, e.target.value)}
                    placeholder={`Область применения ${index + 1}`}
                  />
                  <Button
                    onClick={() => removeFromArray("applications", index)}
                    size="sm"
                    variant="outline"
                    type="button"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button onClick={() => addToArray("applications", "")} size="sm" variant="outline" type="button">
                <Plus className="h-4 w-4 mr-2" />
                Добавить область применения
              </Button>
            </CardContent>
          </Card>

          {/* Преимущества */}
          <Card>
            <CardHeader>
              <CardTitle>Преимущества товара</CardTitle>
            </CardHeader>
            <CardContent>
              {localData.advantages.map((advantage: string, index: number) => (
                <div key={index} className="flex gap-2 mb-2">
                  <Input
                    value={advantage}
                    onChange={(e) => updateArray("advantages", index, e.target.value)}
                    placeholder={`Преимущество ${index + 1}`}
                  />
                  <Button
                    onClick={() => removeFromArray("advantages", index)}
                    size="sm"
                    variant="outline"
                    type="button"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button onClick={() => addToArray("advantages", "")} size="sm" variant="outline" type="button">
                <Plus className="h-4 w-4 mr-2" />
                Добавить преимущество
              </Button>
            </CardContent>
          </Card>

          {/* Настройки отображения */}
          <Card>
            <CardHeader>
              <CardTitle>Настройки отображения</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show_features">Показывать особенности</Label>
                  <Switch
                    id="show_features"
                    checked={localData.show_features || false}
                    onCheckedChange={(checked) => updateLocalData("show_features", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="show_advantages">Показывать преимущества</Label>
                  <Switch
                    id="show_advantages"
                    checked={localData.show_advantages || false}
                    onCheckedChange={(checked) => updateLocalData("show_advantages", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="show_applications">Показывать области применения</Label>
                  <Switch
                    id="show_applications"
                    checked={localData.show_applications || false}
                    onCheckedChange={(checked) => updateLocalData("show_applications", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="show_download_button">Показывать кнопку скачивания</Label>
                  <Switch
                    id="show_download_button"
                    checked={localData.show_download_button || false}
                    onCheckedChange={(checked) => updateLocalData("show_download_button", checked)}
                  />
                </div>
              </div>

              {localData.show_download_button && (
                <div className="mt-4">
                  <Label htmlFor="document_url">Ссылка на документ для скачивания</Label>
                  <Input
                    id="document_url"
                    value={localData.document_url || ""}
                    onChange={(e) => updateLocalData("document_url", e.target.value)}
                    placeholder="https://example.com/document.pdf"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

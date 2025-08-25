"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, Award, Settings, Plus, Edit3, Trash2 } from "lucide-react"
import type { Product, Category, Brand } from "@/lib/supabase-service"

interface ProductsManagementProps {
  products: Product[]
  categories: Category[]
  brands: Brand[]
  onEditProduct: (product: Product) => void
  onDeleteProduct: (id: string) => void
  onAddProduct: () => void
  onAddCategory: (name: string) => void
  onUpdateCategory: (id: string, name: string) => void
  onDeleteCategory: (id: string) => void
  onAddBrand: (name: string) => void
  onUpdateBrand: (id: string, name: string) => void
  onDeleteBrand: (id: string) => void
}

export function ProductsManagement({
  products,
  categories,
  brands,
  onEditProduct,
  onDeleteProduct,
  onAddProduct,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory,
  onAddBrand,
  onUpdateBrand,
  onDeleteBrand,
}: ProductsManagementProps) {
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Управление товарами</h1>
          <p className="text-muted-foreground">Управляйте категориями, брендами и товарами вашего каталога</p>
        </div>
      </div>

      {/* Управление категориями */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-xl">Категории</CardTitle>
                <p className="text-sm text-muted-foreground">{categories.length} категорий</p>
              </div>
            </div>
            <Button
              onClick={() => {
                const name = prompt("Введите название новой категории:")
                if (name) onAddCategory(name)
              }}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Добавить категорию
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center justify-between p-3 border rounded-lg">
                <span className="font-medium">{category.name}</span>
                <div className="flex gap-2">
                  <Button
                    onClick={() => {
                      const name = prompt("Введите новое название категории:", category.name)
                      if (name && name !== category.name) onUpdateCategory(category.id, name)
                    }}
                    size="sm"
                    variant="outline"
                  >
                    <Edit3 className="h-3 w-3" />
                  </Button>
                  <Button
                    onClick={() => onDeleteCategory(category.id)}
                    size="sm"
                    variant="outline"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Управление брендами */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Award className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <CardTitle className="text-xl">Бренды</CardTitle>
                <p className="text-sm text-muted-foreground">{brands.length} брендов</p>
              </div>
            </div>
            <Button
              onClick={() => {
                const name = prompt("Введите название нового бренда:")
                if (name) onAddBrand(name)
              }}
              size="sm"
              className="bg-green-600 hover:bg-green-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Добавить бренд
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {brands.map((brand) => (
              <div key={brand.id} className="flex items-center justify-between p-3 border rounded-lg">
                <span className="font-medium text-sm">{brand.name}</span>
                <div className="flex gap-1">
                  <Button
                    onClick={() => {
                      const name = prompt("Введите новое название бренда:", brand.name)
                      if (name && name !== brand.name) onUpdateBrand(brand.id, name)
                    }}
                    size="sm"
                    variant="outline"
                  >
                    <Edit3 className="h-3 w-3" />
                  </Button>
                  <Button
                    onClick={() => onDeleteBrand(brand.id)}
                    size="sm"
                    variant="outline"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Товары */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Settings className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-xl">Товары</CardTitle>
                <p className="text-sm text-muted-foreground">{products.length} товаров</p>
              </div>
            </div>
            <Button onClick={onAddProduct} className="bg-purple-600 hover:bg-purple-700">
              <Plus className="h-4 w-4 mr-2" />
              Добавить товар
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const category = categories.find((c) => c.id === product.category)
              const brand = brands.find((b) => b.id === product.brand)

              return (
                <Card key={product.id} className="group border border-slate-200 overflow-hidden">
                  <div className="relative h-32 bg-slate-100 overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-200 group-hover:scale-105 transition-transform duration-500">
                      {product.image ? (
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.style.display = "none"
                            target.nextElementSibling?.classList.remove("hidden")
                          }}
                        />
                      ) : null}
                      <div className="w-full h-full flex items-center justify-center hidden">
                        <Package className="h-8 w-8 text-slate-400" />
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-sm mb-2 line-clamp-2">{product.title}</h3>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{product.description}</p>
                    <div className="flex gap-1 mb-3">
                      <Badge variant="outline" className="text-xs">
                        {category?.name || "Без категории"}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {brand?.name || "Без бренда"}
                      </Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => onEditProduct(product)} size="sm" variant="outline" className="flex-1">
                        <Edit3 className="h-3 w-3 mr-1" />
                        Редактировать
                      </Button>
                      <Button
                        onClick={() => onDeleteProduct(product.id)}
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

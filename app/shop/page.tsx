"use client"

import { useState, useEffect, useCallback } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Filter, X } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"
import Image from "next/image"
import OrderForm from "@/components/order-form"
import { supabaseService, type Product, type Category, type Brand, type ShopData } from "@/lib/supabase-service"

export default function ShopPage() {
  const [allItems, setAllItems] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [brands, setBrands] = useState<Brand[]>([])
  const [shopData, setShopData] = useState<ShopData | null>(null)
  const [loading, setLoading] = useState(true)
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)
  const searchParams = useSearchParams()
  const router = useRouter()

  // Фильтры
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])

  const [orderFormOpen, setOrderFormOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<any>(null)

  const handleOrderClick = (item: Product) => {
    const category = categories.find((c) => c.id === item.category)
    const brand = brands.find((b) => b.id === item.brand)

    setSelectedProduct({
      id: item.id,
      title: item.title,
      description: item.description,
      image: item.image,
      category: category?.name || "",
      brand: brand?.name || "",
    })
    setOrderFormOpen(true)
  }

  // Функция для обновления URL
  const updateURL = useCallback(
    (categories: string[], brands: string[]) => {
      const params = new URLSearchParams()

      if (categories.length > 0) {
        params.set("category", categories[0]) // Берем первую категорию для простоты
      }
      if (brands.length > 0) {
        params.set("brand", brands[0]) // Берем первый бренд для простоты
      }

      const newURL = params.toString() ? `/shop?${params.toString()}` : "/shop"
      router.replace(newURL, { scroll: false })
    },
    [router],
  )

  // Инициализация фильтров из URL параметров (только один раз)
  useEffect(() => {
    if (!isInitialized) {
      const categoryParam = searchParams.get("category")
      const brandParam = searchParams.get("brand")

      const initialCategories: string[] = []
      const initialBrands: string[] = []

      if (categoryParam) {
        initialCategories.push(categoryParam)
      }
      if (brandParam) {
        initialBrands.push(brandParam)
      }

      setSelectedCategories(initialCategories)
      setSelectedBrands(initialBrands)
      setIsInitialized(true)
    }
  }, [searchParams, isInitialized])

  // Загружаем данные
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        // Симулируем загрузку данных
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const products = await supabaseService.getProducts()
        const categoriesData = await supabaseService.getCategories()
        const brandsData = await supabaseService.getBrands()
        const shopResult = await supabaseService.getShop()

        setAllItems(products)
        setCategories(categoriesData)
        setBrands(brandsData)
        setShopData(shopResult)
      } catch (error) {
        console.error("Error loading products:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  // Функция фильтрации товаров
  const filterProducts = (products: Product[]) => {
    return products.filter((item) => {
      // Фильтр по категориям
      if (selectedCategories.length > 0) {
        const category = categories.find((c) => c.id === item.category)
        if (!category || !selectedCategories.includes(category.name)) {
          return false
        }
      }

      // Фильтр по брендам
      if (selectedBrands.length > 0) {
        const brand = brands.find((b) => b.id === item.brand)
        if (!brand || !selectedBrands.includes(brand.name)) {
          return false
        }
      }

      return true
    })
  }

  // Получаем отфильтрованные товары
  const filteredItems = filterProducts(allItems)

  // Получаем уникальные категории и бренды для фильтров
  const categoryNames = categories.map((c) => c.name).sort()
  const brandNames = brands.map((b) => b.name).sort()

  const handleCategoryChange = (category: string, checked: boolean) => {
    let newCategories: string[]
    if (checked) {
      newCategories = [...selectedCategories, category]
    } else {
      newCategories = selectedCategories.filter((c) => c !== category)
    }
    setSelectedCategories(newCategories)
    updateURL(newCategories, selectedBrands)
  }

  const handleBrandChange = (brand: string, checked: boolean) => {
    let newBrands: string[]
    if (checked) {
      newBrands = [...selectedBrands, brand]
    } else {
      newBrands = selectedBrands.filter((b) => b !== brand)
    }
    setSelectedBrands(newBrands)
    updateURL(selectedCategories, newBrands)
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedBrands([])
    router.replace("/shop", { scroll: false })
  }

  const ProductCard = ({ item }: { item: Product }) => {
    const category = categories.find((c) => c.id === item.category)
    const brand = brands.find((b) => b.id === item.brand)

    return (
      <Card className="group h-full border border-gray-300 overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300">
        {/* Изображение */}
        <div className="relative h-64 bg-gray-100 overflow-hidden flex-shrink-0">
          <Link href={`/shop/${item.id}`} className="block w-full h-full">
            <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-200 group-hover:scale-105 transition-transform duration-500">
              <Image
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                fill
                className="object-cover"
                quality={85}
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
            </div>
          </Link>
        </div>

        {/* Контент */}
        <CardContent className="p-4 flex-grow flex flex-col">
          {/* Название и описание, которые могут иметь переменную высоту */}
          <Link href={`/shop/${item.id}`} className="block flex-grow">
            <h3 className="text-sm font-medium text-gray-900 leading-relaxed line-clamp-2 mb-2">{item.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed line-clamp-2 mb-2">{item.description}</p>
          </Link>

          {/* Бренд, зафиксированный внизу перед кнопками */}
          <div className="text-sm text-gray-500 mt-auto mb-4">{brand?.name || ""}</div>

          {/* Кнопки */}
          <div className="flex flex-col gap-2">
            <Button
              className="w-full bg-[#111826] hover:bg-gray-800 text-white"
              size="sm"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                handleOrderClick(item)
              }}
            >
              Заказать
            </Button>
            <Link href={`/shop/${item.id}`} className="w-full">
              <Button
                variant="outline"
                className="w-full border-gray-300 bg-transparent text-gray-900 hover:bg-gray-100"
                size="sm"
              >
                Подробнее
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Компонент фильтров
  const FiltersPanel = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className={`bg-white ${isMobile ? "p-4" : "p-6"} ${isMobile ? "" : "border border-gray-300 rounded-lg"}`}>
      {isMobile && (
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Фильтры</h2>
          <Button variant="ghost" size="sm" onClick={() => setIsMobileFiltersOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>
      )}

      {!isMobile && (
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Фильтры</h2>
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-gray-500 hover:text-gray-700">
            Очистить
          </Button>
        </div>
      )}

      {/* Категории */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">Категории</h3>
        <div className="space-y-2">
          {categoryNames.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
              />
              <label htmlFor={`category-${category}`} className="text-sm text-gray-700 cursor-pointer">
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Бренды */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">Бренды</h3>
        <div className="space-y-2">
          {brandNames.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={(checked) => handleBrandChange(brand, checked as boolean)}
              />
              <label htmlFor={`brand-${brand}`} className="text-sm text-gray-700 cursor-pointer">
                {brand}
              </label>
            </div>
          ))}
        </div>
      </div>

      {isMobile && (
        <div className="flex gap-3 mt-6">
          <Button variant="outline" onClick={clearFilters} className="flex-1 bg-transparent">
            Очистить
          </Button>
          <Button onClick={() => setIsMobileFiltersOpen(false)} className="flex-1 bg-[#111826] hover:bg-gray-800">
            Применить
          </Button>
        </div>
      )}
    </div>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        {/* Spacer для компенсации fixed навбара */}
        <div className="h-20"></div>

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-[#111826] via-gray-900 to-gray-800 text-white py-24">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="max-w-4xl">
              <div className="mb-6 text-sm">
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  Главная
                </Link>
                <span className="text-gray-300 mx-2">/</span>
                <span className="text-white">Магазин</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">Магазин</h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                Оборудование и решения для промышленной автоматизации
              </p>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#111826] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Загрузка товаров...</p>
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
      <section className="relative bg-gradient-to-br from-[#111826] via-gray-900 to-gray-800 text-white py-24">
        {shopData?.hero?.backgroundImage && (
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${shopData.hero.backgroundImage})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111826]/90 to-transparent"></div>
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="max-w-4xl">
            {/* Breadcrumb */}
            <div className="mb-6 text-sm">
              <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                Главная
              </Link>
              <span className="text-gray-300 mx-2">/</span>
              <span className="text-white">Магазин</span>
            </div>
            <h1 className="text-5xl font-bold mb-6">{shopData?.hero?.title || "Магазин"}</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              {shopData?.hero?.subtitle || "Оборудование и решения для промышленной автоматизации"}
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl py-8">
        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-6">
          <Button
            variant="outline"
            onClick={() => setIsMobileFiltersOpen(true)}
            className="w-full border-gray-300 bg-transparent"
          >
            <Filter className="mr-2 h-4 w-4" />
            Фильтры
          </Button>
        </div>

        <div className="flex gap-6">
          {/* Desktop Sidebar Filters */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-8">
              <FiltersPanel />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Products Grid */}
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <ProductCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Товары не найдены</p>
                <Button variant="outline" onClick={clearFilters} className="mt-4 bg-transparent border-gray-300">
                  Сбросить фильтры
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileFiltersOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-full max-w-sm bg-white shadow-xl">
            <div className="h-full overflow-y-auto">
              <FiltersPanel isMobile />
            </div>
          </div>
        </div>
      )}
      <OrderForm isOpen={orderFormOpen} onClose={() => setOrderFormOpen(false)} product={selectedProduct} />
    </div>
  )
}

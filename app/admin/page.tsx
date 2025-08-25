"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Package,
  Home,
  Phone,
  LogOut,
  Plus,
  Trash2,
  Users,
  SettingsIcon,
  Edit3,
  BarChart3,
  ShoppingCart,
  Award,
  FileText,
  Settings,
  Clock,
  Shield,
  Star,
  Trophy,
  Target,
  Zap,
  Heart,
  CheckCircle,
  Lightbulb,
  Rocket,
  Globe,
  Cpu,
  Database,
  Wifi,
  Battery,
  Smartphone,
  Monitor,
  Headphones,
  Camera,
  Printer,
  HardDrive,
  Keyboard,
  Mouse,
  Speaker,
  Microscope as Microphone,
  Gamepad2,
  Tablet,
  Watch,
  Car,
  Plane,
  Ship,
  Truck,
  Bike,
  Briefcase,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  supabaseService,
  type User,
  type Product,
  type Order,
  type HomepageData,
  type ContactsData,
  type AboutData,
  type ServicesData,
  type Service,
  type Category,
  type Brand,
  type ShopData,
  type NewsArticle,
  type BlogData,
  type Project,
  type ProjectsData,
} from "@/lib/supabase-service"
import Dashboard from "./dashboard/page"

// Import new components
import { ProductEditForm } from "@/components/admin/product-edit-form"
import { NewsEditForm } from "@/components/admin/news-edit-form"
import { ProjectEditForm } from "@/components/admin/project-edit-form"
import { ProductsManagement } from "@/components/admin/products-management"
import { HomepageManagement } from "@/components/admin/homepage-management"
import { UsersManagement } from "@/components/admin/users-management"
import { OrdersManagement } from "@/components/admin/orders-management"

// Доступные иконки для преимуществ
const availableIcons = {
  Award,
  FileText,
  Settings,
  Clock,
  Shield,
  Star,
  Trophy,
  Target,
  Zap,
  Heart,
  CheckCircle,
  Lightbulb,
  Rocket,
  Globe,
  Cpu,
  Database,
  Wifi,
  Battery,
  Smartphone,
  Monitor,
  Headphones,
  Camera,
  Printer,
  HardDrive,
  Keyboard,
  Mouse,
  Speaker,
  Microphone,
  Gamepad2,
  Tablet,
  Watch,
  Car,
  Plane,
  Ship,
  Truck,
  Bike,
  Package,
  Home,
  Phone,
}

// Цветовые схемы
const colorSchemes = {
  green: { bg: "bg-green-100", text: "text-green-800", icon: "text-green-600" },
  blue: { bg: "bg-blue-100", text: "text-blue-800", icon: "text-blue-600" },
  purple: { bg: "bg-purple-100", text: "text-purple-800", icon: "text-purple-600" },
  red: { bg: "bg-red-100", text: "text-red-800", icon: "text-red-600" },
  orange: { bg: "bg-orange-100", text: "text-orange-800", icon: "text-orange-600" },
  yellow: { bg: "bg-yellow-100", text: "text-yellow-800", icon: "text-yellow-600" },
  indigo: { bg: "bg-indigo-100", text: "text-indigo-800", icon: "text-indigo-600" },
  pink: { bg: "bg-pink-100", text: "text-pink-800", icon: "text-pink-600" },
  teal: { bg: "bg-teal-100", text: "text-teal-800", icon: "text-teal-600" },
  cyan: { bg: "bg-cyan-100", text: "text-cyan-800", icon: "text-cyan-600" },
  emerald: { bg: "bg-emerald-100", text: "text-emerald-800", icon: "text-emerald-600" },
  lime: { bg: "bg-lime-100", text: "text-lime-800", icon: "text-lime-600" },
  amber: { bg: "bg-amber-100", text: "text-amber-800", icon: "text-amber-600" },
  rose: { bg: "bg-rose-100", text: "text-rose-800", icon: "text-rose-600" },
  violet: { bg: "bg-violet-100", text: "text-violet-600" },
  slate: { bg: "bg-slate-100", text: "text-slate-800", icon: "text-slate-600" },
}

const defaultHomepageData: HomepageData = {
  hero: { title: "", subtitle: "", badge: "", backgroundImage: "" },
  about: { title: "", text1: "", text2: "", image: "" },
  advantages: [],
  clients: [],
  ctaShop: { title: "", subtitle: "", buttonText: "", backgroundImage: "" },
  cta: { title: "", subtitle: "", buttonText: "", backgroundImage: "" },
  contacts: { phone1: "", phone2: "", phone3: "", email: "", address: "", mapIframe: "" },
}

export default function AdminPanel() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [editingProduct, setEditingProduct] = useState<any>(null)
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [activeTab, setActiveTab] = useState("dashboard")

  // Состояния для управления пользователями
  const [showAddUser, setShowAddUser] = useState(false)
  const [editingUser, setEditingUser] = useState<any | null>(null)
  const [showChangePassword, setShowChangePassword] = useState(false)
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  const [showSwitchUser, setShowSwitchUser] = useState(false)

  // Данные для управления
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [brands, setBrands] = useState<Brand[]>([])
  const [homepageData, setHomepageData] = useState<HomepageData | null>(null)
  const [contactsData, setContactsData] = useState<ContactsData | null>(null)
  const [aboutData, setAboutData] = useState<AboutData | null>(null)
  const [servicesData, setServicesData] = useState<ServicesData | null>(null)
  const [shopData, setShopData] = useState<ShopData | null>(null)

  // Состояния для редактирования главной страницы, контактов, о компании и услуг
  const [homepageEditData, setHomepageEditData] = useState<HomepageData | null>(null)
  const [contactsEditData, setContactsEditData] = useState<ContactsData | null>(null)
  const [aboutEditData, setAboutEditData] = useState<AboutData | null>(null)
  const [servicesEditData, setServicesEditData] = useState<ServicesData | null>(null)
  const [shopEditData, setShopEditData] = useState<ShopData | null>(null)
  const [hasHomepageChanges, setHasHomepageChanges] = useState(false)
  const [hasContactsChanges, setContactsChanges] = useState(false)
  const [hasAboutChanges, setAboutChanges] = useState(false)
  const [hasServicesChanges, setHasServicesChanges] = useState(false)
  const [hasShopChanges, setHasShopChanges] = useState(false)

  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([])
  const [blogData, setBlogData] = useState<BlogData | null>(null)
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null)
  const [showAddArticle, setShowAddArticle] = useState(false)
  const [blogEditData, setBlogEditData] = useState<BlogData | null>(null)
  const [hasBlogChanges, setHasBlogChanges] = useState(false)

  const [projectsData, setProjectsData] = useState<ProjectsData | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [showAddProject, setShowAddProject] = useState(false)
  const [projectsEditData, setProjectsEditData] = useState<ProjectsData | null>(null)
  const [hasProjectsChanges, setHasProjectsChanges] = useState(false)

  // Проверка авторизации и загрузка данных пользователя
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem("admin_token")
        const userData = localStorage.getItem("current_user")

        if (token === "authenticated" && userData) {
          const user = JSON.parse(userData)
          setCurrentUser(user)
          setIsAuthenticated(true)

          // Загружаем пользователей
          const usersData = await supabaseService.getUsers()
          setUsers(usersData)

          // Загружаем заявки
          const ordersData = await supabaseService.getOrders()
          setOrders(ordersData)

          // Загружаем остальные данные
          await loadAllData()

          // Получаем активную вкладку из URL параметров
          const tabFromUrl = searchParams.get("tab")
          const availableTabsValues = getAvailableTabs(user).map((tab) => tab.value)

          if (tabFromUrl && availableTabsValues.includes(tabFromUrl)) {
            setActiveTab(tabFromUrl)
          } else {
            setActiveTab("dashboard")
          }
        } else {
          router.push("/admin/login")
          return
        }
      } catch (error) {
        console.error("Error checking auth:", error)
        router.push("/admin/login")
        return
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [searchParams.toString(), router])

  // Загрузка всех данных
  const loadAllData = async () => {
    try {
      const productsData = await supabaseService.getProducts()
      const categoriesData = await supabaseService.getCategories()
      const brandsData = await supabaseService.getBrands()
      const homepageResult = await supabaseService.getHomepage()
      const contactsResult = await supabaseService.getContacts()
      const aboutResult = await supabaseService.getAbout()
      // Убедимся, что все необходимые поля существуют
      const aboutWithDefaults = {
        hero: {
          title: aboutResult?.hero?.title || "О компании",
          subtitle:
            aboutResult?.hero?.subtitle || "Более 17 лет профессионального опыта в области промышленной автоматизации",
          backgroundImage: aboutResult?.hero?.backgroundImage || "",
        },
        companyInfo: {
          title: aboutResult?.companyInfo?.title || "ТОО «Right Select»",
          text1: aboutResult?.companyInfo?.text1 || "",
          text2: aboutResult?.companyInfo?.text2 || "",
        },
        statistics: {
          stat1: {
            value: aboutResult?.statistics?.stat1?.value || "17+",
            text: aboutResult?.statistics?.stat1?.text || "лет успешной работы в области автоматизации производства",
          },
          stat2: {
            value: aboutResult?.statistics?.stat2?.value || "50+",
            text: aboutResult?.statistics?.stat2?.text || "реализованных проектов в различной отрасли и сложности",
          },
          stat3: {
            value: aboutResult?.statistics?.stat3?.value || "24/7",
            text: aboutResult?.statistics?.stat3?.text || "техническая поддержка и сервисное обслуживание",
          },
        },
        industrySolutions: {
          title: aboutResult?.industrySolutions?.title || "Отраслевые решения",
          text1: aboutResult?.industrySolutions?.text1 || "",
          text2: aboutResult?.industrySolutions?.text2 || "",
        },
        professionalTeam: {
          title: aboutResult?.professionalTeam?.title || "Профессиональная команда",
          text1: aboutResult?.professionalTeam?.text1 || "",
          text2: aboutResult?.professionalTeam?.text2 || "",
        },
      }
      const servicesResult = await supabaseService.getServices()
      const shopResult = await supabaseService.getShop()
      const newsResult = await supabaseService.getNews()
      const blogResult = await supabaseService.getBlog()
      const projectsResult = await supabaseService.getProjects()
      const projectsPageResult = await supabaseService.getProjectsPage()

      // Убедимся, что workingHours существует в contactsResult
      const contactsWithWorkingHours = {
        ...contactsResult,
        workingHours: contactsResult?.workingHours || {
          weekdays: "Пн-Пт: 9:00-18:00",
          saturday: "Сб: 10:00-16:00",
          sunday: "Вс: выходной",
        },
      }

      setProducts(productsData)
      setCategories(categoriesData)
      setBrands(brandsData)
      setHomepageData(homepageResult)
      setContactsData(contactsWithWorkingHours)
      setAboutData(aboutWithDefaults)
      setAboutEditData(aboutWithDefaults)
      setServicesData(servicesResult)
      setShopData(shopResult)
      setNewsArticles(newsResult)
      setBlogData(blogResult)
      setProjects(projectsResult)
      setProjectsData(projectsPageResult)
      setProjectsEditData(projectsPageResult)
      setHomepageEditData(homepageResult)
      setContactsEditData(contactsWithWorkingHours)
      setServicesEditData(servicesResult)
      setShopEditData(shopResult)
      setBlogEditData(blogResult)
    } catch (error) {
      console.error("Error loading data:", error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("admin_token")
    localStorage.removeItem("current_user")
    router.push("/admin/login")
  }

  const handleSwitchUser = () => {
    setShowSwitchUser(true)
  }

  const handleSelectUser = async (selectedUser: User) => {
    try {
      // Обновляем время последнего входа
      const updatedUser = await supabaseService.updateUser(selectedUser.id, { last_login: new Date().toISOString() })
      if (!updatedUser) {
        console.warn("Failed to update user last login time")
      }

      // Сохраняем нового пользователя как текущего
      setCurrentUser(selectedUser)
      localStorage.setItem("current_user", JSON.stringify(selectedUser))

      setShowSwitchUser(false)
      setActiveTab("dashboard")

      alert(`Вы вошли как ${selectedUser.username}`)
    } catch (error) {
      console.error("Error switching user:", error)
      alert("Ошибка при переключении пользователя")
    }
  }

  // Функции управления пользователями
  const handleAddUser = async (newUserData: any) => {
    try {
      const user = await supabaseService.createUser({
        username: newUserData.username,
        password: newUserData.password,
        role: newUserData.role,
        permissions: {
          ...newUserData.permissions,
          ...(newUserData.role === "superadmin" ? { users: true, orders: true } : {}),
        },
      })

      if (user) {
        const updatedUsers = await supabaseService.getUsers()
        setUsers(updatedUsers)
        alert("✅ Пользователь успешно создан!")
      } else {
        alert("Ошибка при создании пользователя!")
      }
    } catch (error) {
      console.error("Error creating user:", error)
      alert("Ошибка при создании пользователя!")
    }
  }

  const handleEditUser = (user: User) => {
    setEditingUser({ ...user })
  }

  const handleSaveUser = async (editingUser: User) => {
    try {
      const updatedUser = await supabaseService.updateUser(editingUser.id, editingUser)
      if (updatedUser) {
        const updatedUsers = await supabaseService.getUsers()
        setUsers(updatedUsers)

        // Если редактируем текущего пользователя, обновляем его данные
        if (currentUser && currentUser.id === editingUser.id) {
          setCurrentUser(updatedUser)
          localStorage.setItem("current_user", JSON.stringify(updatedUser))
        }

        setEditingUser(null)
        alert("✅ Пользователь успешно обновлен!")
      }
    } catch (error) {
      console.error("Error updating user:", error)
      alert("Ошибка при обновлении пользователя!")
    }
  }

  const handleDeleteUser = async (userId: string) => {
    if (currentUser?.id === userId) {
      alert("Нельзя удалить самого себя!")
      return
    }

    if (confirm("Вы уверены, что хотите удалить этого пользователя?")) {
      try {
        const success = await supabaseService.deleteUser(userId)
        if (success) {
          const updatedUsers = await supabaseService.getUsers()
          setUsers(updatedUsers)
          alert("✅ Пользователь успешно удален!")
        }
      } catch (error) {
        console.error("Error deleting user:", error)
        alert("Ошибка при удалении пользователя!")
      }
    }
  }

  const handleChangePassword = async () => {
    if (!currentUser) return

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("Новые пароли не совпадают!")
      return
    }

    if (currentUser.password !== passwordData.currentPassword) {
      alert("Неверный текущий пароль!")
      return
    }

    try {
      const updatedUser = await supabaseService.updateUser(currentUser.id, { password: passwordData.newPassword })
      if (updatedUser) {
        setCurrentUser(updatedUser)
        localStorage.setItem("current_user", JSON.stringify(updatedUser))

        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        })
        setShowChangePassword(false)
        alert("Пароль успешно изменен!")
      }
    } catch (error) {
      console.error("Error changing password:", error)
      alert("Ошибка при изменении пароля!")
    }
  }

  // Функции управления заявками
  const handleUpdateOrderStatus = async (orderId: string, newStatus: Order["status"]) => {
    try {
      const success = await supabaseService.updateOrderStatus(orderId, newStatus)
      if (success) {
        const updatedOrders = await supabaseService.getOrders()
        setOrders(updatedOrders)
      }
    } catch (error) {
      console.error("Error updating order status:", error)
      alert("Ошибка при обновлении статуса заявки!")
    }
  }

  const handleDeleteOrder = async (orderId: string) => {
    if (confirm("Вы уверены, что хотите удалить эту заявку?")) {
      try {
        const success = await supabaseService.deleteOrder(orderId)
        if (success) {
          const updatedOrders = await supabaseService.getOrders()
          setOrders(updatedOrders)
        }
      } catch (error) {
        console.error("Error deleting order:", error)
        alert("Ошибка при удалении заявки!")
      }
    }
  }

  // Функции управления категориями
  const handleAddCategory = async (name: string) => {
    if (name.trim()) {
      try {
        const category = await supabaseService.createCategory({ name: name.trim() })
        if (category) {
          const updatedCategories = await supabaseService.getCategories()
          setCategories(updatedCategories)
          alert("✅ Категория успешно добавлена!")
          return true
        }
      } catch (error) {
        console.error("Error adding category:", error)
        alert("Ошибка при добавлении категории!")
      }
    }
    return false
  }

  const handleUpdateCategory = async (id: string, name: string) => {
    if (name.trim()) {
      try {
        const success = await supabaseService.updateCategory(id, { name: name.trim() })
        if (success) {
          const updatedCategories = await supabaseService.getCategories()
          setCategories(updatedCategories)
          alert("✅ Категория успешно обновлена!")
          return true
        }
      } catch (error) {
        console.error("Error updating category:", error)
        alert("Ошибка при обновлении категории!")
      }
    }
    return false
  }

  const handleDeleteCategory = async (id: string) => {
    if (confirm("Вы уверены, что хотите удалить эту категорию?")) {
      try {
        const success = await supabaseService.deleteCategory(id)
        if (success) {
          const updatedCategories = await supabaseService.getCategories()
          setCategories(updatedCategories)
          alert("✅ Категория успешно удалена!")
        }
      } catch (error) {
        console.error("Error deleting category:", error)
        alert("Ошибка при удалении категории!")
      }
    }
  }

  // Функции управления брендами
  const handleAddBrand = async (name: string) => {
    if (name.trim()) {
      try {
        const brand = await supabaseService.createBrand({ name: name.trim() })
        if (brand) {
          const updatedBrands = await supabaseService.getBrands()
          setBrands(updatedBrands)
          alert("✅ Бренд успешно добавлен!")
          return true
        }
      } catch (error) {
        console.error("Error adding brand:", error)
        alert("Ошибка при добавлении бренда!")
      }
    }
    return false
  }

  const handleUpdateBrand = async (id: string, name: string) => {
    if (name.trim()) {
      try {
        const success = await supabaseService.updateBrand(id, { name: name.trim() })
        if (success) {
          const updatedBrands = await supabaseService.getBrands()
          setBrands(updatedBrands)
          alert("✅ Бренд успешно обновлен!")
          return true
        }
      } catch (error) {
        console.error("Error updating brand:", error)
        alert("Ошибка при обновлении бренда!")
      }
    }
    return false
  }

  const handleDeleteBrand = async (id: string) => {
    if (confirm("Вы уверены, что хотите удалить этот бренд?")) {
      try {
        const success = await supabaseService.deleteBrand(id)
        if (success) {
          const updatedBrands = await supabaseService.getBrands()
          setBrands(updatedBrands)
          alert("✅ Бренд успешно удален!")
        }
      } catch (error) {
        console.error("Error deleting brand:", error)
        alert("Ошибка при удалении бренда!")
      }
    }
  }

  const handleEditProduct = (product: Product) => {
    console.log("Editing product:", product)
    console.log("Product hero_background_image:", product.hero_background_image)
    setEditingProduct({ ...product })
  }

  const handleSaveProduct = async (updatedProduct: any) => {
    try {
      console.log("=== ADMIN PANEL SAVE PRODUCT ===")
      console.log("Attempting to save product:", updatedProduct)
      console.log("Product ID:", updatedProduct.id)
      console.log("Product category:", updatedProduct.category)
      console.log("Product brand:", updatedProduct.brand)
      console.log("Hero background image:", updatedProduct.hero_background_image)

      const success = await supabaseService.updateProduct(updatedProduct.id, updatedProduct)
      console.log("Save result:", success)

      if (success) {
        const updatedProducts = await supabaseService.getProducts()
        console.log("Updated products from Supabase:", updatedProducts)

        // Найдем обновленный товар для проверки
        const savedProduct = updatedProducts.find((p) => p.id === updatedProduct.id)
        console.log("Saved product from Supabase:", savedProduct)
        console.log("Saved product category:", savedProduct?.category)
        console.log("Saved product brand:", savedProduct?.brand)
        console.log("Saved product hero_background_image:", savedProduct?.hero_background_image)

        setProducts(updatedProducts)
        setEditingProduct(null)
        alert("✅ Товар успешно сохранен!")
      } else {
        alert("❌ Ошибка при сохранении товара!")
      }
      console.log("=== END ADMIN PANEL SAVE ===")
    } catch (error) {
      console.error("Error saving product:", error)
      alert("Ошибка при сохранении товара!")
    }
  }

  const handleDeleteProduct = async (id: string) => {
    if (confirm("Вы уверены, что хотите удалить этот товар?")) {
      try {
        const success = await supabaseService.deleteProduct(id)
        if (success) {
          const updatedProducts = await supabaseService.getProducts()
          setProducts(updatedProducts)
          alert("✅ Товар успешно удален!")
        }
      } catch (error) {
        console.error("Error deleting product:", error)
        alert("Ошибка при удалении товара!")
      }
    }
  }

  const handleAddProduct = async (newProductData: any) => {
    if (newProductData.title) {
      try {
        console.log("=== ADDING NEW PRODUCT ===")
        console.log("New product data:", newProductData)
        console.log("Category:", newProductData.category)
        console.log("Brand:", newProductData.brand)

        const { id, ...productDataWithoutId } = newProductData
        console.log("Product data without ID:", productDataWithoutId)

        const product = await supabaseService.createProduct(productDataWithoutId)
        if (product) {
          console.log("Created product:", product)
          const updatedProducts = await supabaseService.getProducts()
          setProducts(updatedProducts)
          setShowAddProduct(false)
          alert("✅ Товар успешно добавлен!")
        }
        console.log("=== END ADDING PRODUCT ===")
      } catch (error) {
        console.error("Error adding product:", error)
        alert("Ошибка при добавлении товара!")
      }
    }
  }

  // Функции управления главной страницей
  const handleSaveHomepage = async () => {
    try {
      console.log("=== ADMIN: SAVING HOMEPAGE ===")
      console.log("Data to save:", homepageEditData)

      if (homepageEditData) {
        await supabaseService.saveHomepage(homepageEditData)
        setHomepageData(homepageEditData)
        setHasHomepageChanges(false)
        console.log("Homepage saved successfully in admin")
        alert("✅ Данные главной страницы обновлены!")
      }
    } catch (error) {
      console.error("Error updating homepage in admin:", error)
      alert("❌ Ошибка при обновлении главной страницы: " + (error as Error).message)
    }
  }

  const handleCancelHomepage = () => {
    setHomepageEditData(homepageData)
    setHasHomepageChanges(false)
  }

  // Функции управления контактами
  const handleSaveContacts = async () => {
    try {
      if (contactsEditData) {
        console.log("Saving contacts data:", contactsEditData)
        await supabaseService.saveContacts(contactsEditData)

        // Обновляем основное состояние данными из редактируемого состояния
        setContactsData(contactsEditData)
        setContactsChanges(false)

        // Перезагружаем данные из БД для подтверждения
        const updatedData = await supabaseService.getContacts()
        setContactsData(updatedData)
        setContactsEditData(updatedData)

        alert("✅ Контактные данные обновлены!")
      }
    } catch (error) {
      console.error("Error updating contacts:", error)
      alert("❌ Ошибка при обновлении контактов: " + (error as Error).message)
    }
  }

  const handleCancelContacts = () => {
    setContactsEditData(contactsData)
    setContactsChanges(false)
  }

  // Функции управления страницей "О компании"
  const handleSaveAbout = async () => {
    try {
      if (aboutEditData) {
        await supabaseService.saveAbout(aboutEditData)
        setAboutData(aboutEditData)
        setAboutChanges(false)
        alert("✅ Данные страницы 'О компании' обновлены!")
      }
    } catch (error) {
      console.error("Error updating about page:", error)
      alert("Ошибка при обновлении страницы 'О компании'!")
    }
  }

  const handleCancelAbout = () => {
    setAboutEditData(aboutData)
    setAboutChanges(false)
  }

  // Функции управления услугами
  const handleSaveServices = async () => {
    try {
      if (servicesEditData) {
        await supabaseService.saveServices(servicesEditData)
        setServicesData(servicesEditData)
        setHasServicesChanges(false)
        alert("✅ Данные страницы услуг обновлены!")
      }
    } catch (error) {
      console.error("Error updating services:", error)
      alert("Ошибка при обновлении услуг!")
    }
  }

  const handleCancelServices = () => {
    setServicesEditData(servicesData)
    setHasServicesChanges(false)
  }

  const handleAddService = () => {
    if (servicesEditData) {
      const newService: Service = {
        id: Date.now().toString(),
        value: `service-${Date.now()}`,
        label: "",
        description: "",
      }
      const updatedData = {
        ...servicesEditData,
        services: [...servicesEditData.services, newService],
      }
      setServicesEditData(updatedData)
      setHasServicesChanges(true)
    }
  }

  const handleUpdateService = (serviceId: string, field: keyof Service, value: string) => {
    if (servicesEditData) {
      const updatedServices = servicesEditData.services.map((service) =>
        service.id === serviceId ? { ...service, [field]: value } : service,
      )
      const updatedData = {
        ...servicesEditData,
        services: updatedServices,
      }
      setServicesEditData(updatedData)
      setHasServicesChanges(true)
    }
  }

  const handleDeleteService = (serviceId: string) => {
    if (servicesEditData) {
      const updatedServices = servicesEditData.services.filter((service) => service.id !== serviceId)
      const updatedData = {
        ...servicesEditData,
        services: updatedServices,
      }
      setServicesEditData(updatedData)
      setHasServicesChanges(true)
    }
  }

  // Функции управления страницы магазина
  const handleSaveShop = async () => {
    try {
      if (shopEditData) {
        await supabaseService.saveShop(shopEditData)
        setShopData(shopEditData)
        setHasShopChanges(false)
        alert("✅ Данные страницы магазина обновлены!")
      }
    } catch (error) {
      console.error("Error updating shop page:", error)
      alert("Ошибка при обновлении страницы магазина!")
    }
  }

  const handleCancelShop = () => {
    setShopEditData(shopData)
    setHasShopChanges(false)
  }

  // Функции управления блогом
  const handleSaveBlog = async () => {
    try {
      if (blogEditData) {
        await supabaseService.saveBlog(blogEditData)
        setBlogData(blogEditData)
        setHasBlogChanges(false)
        alert("✅ Данные страницы блога обновлены!")
      }
    } catch (error) {
      console.error("Error updating blog:", error)
      alert("Ошибка при обновлении страницы блога!")
    }
  }

  const handleCancelBlog = () => {
    setBlogEditData(blogData)
    setHasBlogChanges(false)
  }

  // Функции управления новостями
  const handleEditArticle = (article: NewsArticle) => {
    console.log("=== EDITING ARTICLE ===")
    console.log("Article to edit:", article)
    setEditingArticle({ ...article })
  }

  const handleSaveArticle = async (updatedArticle: NewsArticle) => {
    try {
      console.log("=== SAVING ARTICLE ===")
      console.log("Updated article data:", updatedArticle)

      let success = false

      if (updatedArticle.id && updatedArticle.id !== "") {
        // Обновляем существующую новость
        console.log("Updating existing article with ID:", updatedArticle.id)
        success = await supabaseService.updateNewsArticle(updatedArticle.id, updatedArticle)
      } else {
        // Создаем новую новость
        console.log("Creating new article")
        const { id, created_at, updated_at, ...articleDataWithoutId } = updatedArticle
        const createdArticle = await supabaseService.createNewsArticle(articleDataWithoutId)
        success = !!createdArticle
        console.log("Created article:", createdArticle)
      }

      console.log("Save success:", success)

      if (success) {
        const updatedNews = await supabaseService.getNews()
        console.log("Updated news from Supabase:", updatedNews)

        setNewsArticles(updatedNews)
        setEditingArticle(null)
        setShowAddArticle(false)
        alert("✅ Новость успешно сохранена!")
      } else {
        alert("❌ Ошибка при сохранении новости!")
      }
    } catch (error) {
      console.error("Error saving article:", error)
      alert("Ошибка при сохранении новости: " + (error as Error).message)
    }
  }

  const handleDeleteArticle = async (id: string) => {
    if (confirm("Вы уверены, что хотите удалить эту новость?")) {
      try {
        const success = await supabaseService.deleteNewsArticle(id)
        if (success) {
          const updatedNews = await supabaseService.getNews()
          setNewsArticles(updatedNews)
          alert("✅ Новость успешно удалена!")
        }
      } catch (error) {
        console.error("Error deleting article:", error)
        alert("Ошибка при удалении новости!")
      }
    }
  }

  const handleAddArticle = async (newArticleData: Omit<NewsArticle, "id" | "created_at" | "updated_at">) => {
    console.log("=== ADDING NEW ARTICLE ===")
    console.log("New article data:", newArticleData)

    if (newArticleData.title && newArticleData.description) {
      try {
        const article = await supabaseService.createNewsArticle(newArticleData)
        if (article) {
          const updatedNews = await supabaseService.getNews()
          setNewsArticles(updatedNews)
          setShowAddArticle(false)
          alert("✅ Новость успешно добавлена!")
        }
      } catch (error) {
        console.error("Error adding article:", error)
        alert("Ошибка при добавлении новости!")
      }
    }
  }

  // Функции управления проектами
  const handleSaveProjectsPage = async () => {
    try {
      if (projectsEditData) {
        await supabaseService.saveProjectsPage(projectsEditData)
        setProjectsData(projectsEditData)
        setHasProjectsChanges(false)
        alert("✅ Данные страницы проектов обновлены!")
      }
    } catch (error) {
      console.error("Error updating projects page:", error)
      alert("Ошибка при обновлении страницы проектов!")
    }
  }

  const handleCancelProjectsPage = () => {
    setProjectsEditData(projectsData)
    setHasProjectsChanges(false)
  }

  const handleEditProject = (project: Project) => {
    console.log("=== EDITING PROJECT ===")
    console.log("Project to edit:", project)
    setEditingProject({ ...project })
  }

  const handleSaveProject = async (updatedProject: Project) => {
    try {
      console.log("=== SAVING PROJECT ===")
      console.log("Updated project data:", updatedProject)

      const success = await supabaseService.updateProject(updatedProject.id, updatedProject)
      console.log("Save success:", success)

      if (success) {
        const updatedProjects = await supabaseService.getProjects()
        console.log("Updated projects from Supabase:", updatedProjects)

        setProjects(updatedProjects)
        setEditingProject(null)
        alert("✅ Проект успешно сохранен!")
      } else {
        alert("❌ Ошибка при сохранении проекта!")
      }
    } catch (error) {
      console.error("Error saving project:", error)
      alert("Ошибка при сохранении проекта!")
    }
  }

  const handleDeleteProject = async (id: string) => {
    if (confirm("Вы уверены, что хотите удалить этот проект?")) {
      try {
        const success = await supabaseService.deleteProject(id)
        if (success) {
          const updatedProjects = await supabaseService.getProjects()
          setProjects(updatedProjects)
          alert("✅ Проект успешно удален!")
        }
      } catch (error) {
        console.error("Error deleting project:", error)
        alert("Ошибка при удалении проекта!")
      }
    }
  }

  const handleAddProject = async (newProjectData: Omit<Project, "id" | "created_at" | "updated_at">) => {
    if (newProjectData.title && newProjectData.content) {
      try {
        const project = await supabaseService.createProject(newProjectData)
        if (project) {
          const updatedProjects = await supabaseService.getProjects()
          setProjects(updatedProjects)
          setShowAddProject(false)
          alert("✅ Проект успешно добавлен!")
        }
      } catch (error) {
        console.error("Error adding project:", error)
        alert("Ошибка при добавлении проекта!")
      }
    }
  }

  // Проверка прав доступа
  const hasPermission = (permission: keyof User["permissions"]) => {
    return currentUser?.permissions[permission] === true
  }

  // Получение доступных вкладок
  const getAvailableTabs = (user: User) => {
    return [
      { value: "dashboard", label: "Дашборд", icon: BarChart3 },
      ...(user.permissions.products ? [{ value: "products", label: "Товары", icon: Package }] : []),
      ...(user.permissions.products ? [{ value: "shop", label: "Страница магазина", icon: Package }] : []),
      ...(user.permissions.homepage ? [{ value: "homepage", label: "Главная страница", icon: Home }] : []),
      ...(user.permissions.contacts ? [{ value: "contacts", label: "Контакты", icon: Phone }] : []),
      ...(user.permissions.about ? [{ value: "about", label: "О компании", icon: FileText }] : []),
      ...(user.permissions.services ? [{ value: "services", label: "Услуги", icon: Briefcase }] : []),
      ...(user.permissions.homepage ? [{ value: "blog", label: "Блог", icon: FileText }] : []),
      ...(user.permissions.homepage ? [{ value: "projects", label: "Проекты", icon: Briefcase }] : []),
      ...(user.permissions.users ? [{ value: "users", label: "Пользователи", icon: Users }] : []),
      { value: "orders", label: "Заявки", icon: ShoppingCart },
      { value: "profile", label: "Профиль", icon: SettingsIcon },
    ]
  }

  // Получение названия текущей вкладки
  const getCurrentTabName = () => {
    const tab = availableTabs.find((tab) => tab.value === activeTab)
    return tab?.label || "Дашборд"
  }

  // Функция форматирования даты
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      if (isNaN(date.getTime())) {
        return "Дата не указана"
      }
      return date.toLocaleString("ru-RU", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      })
    } catch (error) {
      return "Дата не указана"
    }
  }

  // Показываем загрузочный экран пока проверяем авторизацию
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Загрузка панели управления...</p>
        </div>
      </div>
    )
  }

  // Если не авторизован, не показываем ничего (редирект уже произошел)
  if (!isAuthenticated || !currentUser) {
    return null
  }

  const availableTabs = getAvailableTabs(currentUser)

  // Если открыта форма редактирования товара, новости или добавления, показываем её
  if (editingProduct || showAddProduct || editingArticle || showAddArticle || editingProject || showAddProject) {
    if (editingArticle || showAddArticle) {
      const articleToEdit = editingArticle || {
        id: "",
        title: "",
        description: "",
        content: "",
        contentMarkdown: "",
        date: new Date().toLocaleDateString("ru-RU", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        author: "Right Select Team",
        category: "",
        image: "",
        heroImage: "",
        contentImage: "",
        images: [""],
        published: false,
        created_at: "",
        updated_at: "",
        show_on_homepage: false,
      }

      const handleSaveAction = handleSaveArticle
      const breadcrumbText = editingArticle ? "Редактирование новости" : "Добавление новости"

      return (
        <SidebarProvider>
          <div className="min-h-screen flex w-full bg-background">
            <Sidebar variant="inset">
              <SidebarHeader>
                <div className="flex items-center gap-2 px-4 py-3">
                  <div className="flex items-center space-x-3 cursor-pointer">
                    <div className="text-left">
                      <h1 className="text-lg font-bold text-gray-900">ESM</h1>
                      <p className="text-xs text-gray-600">Панель управления</p>
                    </div>
                  </div>
                </div>
              </SidebarHeader>
              <SidebarContent>
                <SidebarGroup>
                  <SidebarGroupLabel>Управление</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {availableTabs.map((tab) => (
                        <SidebarMenuItem key={tab.value}>
                          <SidebarMenuButton
                            onClick={() => {
                              setEditingProduct(null)
                              setShowAddProduct(false)
                              setEditingArticle(null)
                              setShowAddArticle(false)
                              setEditingProject(null)
                              setShowAddProject(false)
                              setActiveTab(tab.value)
                            }}
                            isActive={activeTab === tab.value}
                            className="w-full"
                          >
                            <tab.icon className="h-4 w-4" />
                            <span>{tab.label}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              </SidebarContent>

              <SidebarFooter>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <div className="flex flex-col gap-1 p-2">
                      <div
                        onClick={() => setActiveTab("profile")}
                        className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-sidebar-accent transition-colors"
                      >
                        <Avatar className="h-8 w-8 rounded-lg">
                          <AvatarFallback className="rounded-lg bg-blue-100 text-blue-600">
                            {currentUser.username.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="grid flex-1 text-left text-sm leading-tight">
                          <span className="truncate font-semibold">{currentUser.username}</span>
                          <span className="truncate text-xs text-muted-foreground">
                            {currentUser.role === "superadmin" ? "Супер-администратор" : "Администратор"}
                          </span>
                        </div>
                      </div>

                      <Separator className="my-2" />
                      <div className="mt-2">
                        <Button
                          onClick={handleLogout}
                          variant="ghost"
                          size="sm"
                          className="justify-start h-8 px-2 text-red-600 hover:text-red-700 hover:bg-red-50 w-full"
                        >
                          <LogOut className="h-4 w-4 mr-2" />
                          Выход из системы
                        </Button>
                      </div>
                    </div>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarFooter>
            </Sidebar>
            <SidebarInset>
              <div className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
                <div className="flex items-center gap-2 px-4">
                  <SidebarTrigger className="-ml-1" />
                  <Separator orientation="vertical" className="mr-2 h-4" />
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink
                          onClick={() => {
                            setEditingProduct(null)
                            setShowAddProduct(false)
                            setEditingArticle(null)
                            setShowAddArticle(false)
                            setEditingProject(null)
                            setShowAddProject(false)
                            setActiveTab("dashboard")
                          }}
                          className="cursor-pointer hover:text-foreground"
                        >
                          Панель управления
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbPage>{breadcrumbText}</BreadcrumbPage>
                    </BreadcrumbList>
                  </Breadcrumb>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                <NewsEditForm
                  article={articleToEdit}
                  onSave={handleSaveAction}
                  onCancel={() => {
                    setEditingArticle(null)
                    setShowAddArticle(false)
                  }}
                />
              </div>
            </SidebarInset>
          </div>
        </SidebarProvider>
      )
    }

    if (editingProject || showAddProject) {
      const projectToEdit = editingProject || {
        id: "",
        title: "",
        description: "",
        content: "",
        contentMarkdown: "",
        location: "",
        date: new Date().toLocaleDateString("ru-RU", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        image: "",
        heroImage: "",
        contentImage: "",
        published: false,
        created_at: "",
        updated_at: "",
        show_on_homepage: false,
      }

      const handleSaveAction = editingProject ? handleSaveProject : handleAddProject
      const breadcrumbText = editingProject ? "Редактирование проекта" : "Добавление проекта"

      return (
        <SidebarProvider>
          <div className="min-h-screen flex w-full bg-background">
            <Sidebar variant="inset">
              <SidebarHeader>
                <div className="flex items-center gap-2 px-4 py-3">
                  <div className="flex items-center space-x-3 cursor-pointer">
                    <div className="text-left">
                      <h1 className="text-lg font-bold text-gray-900">ESM</h1>
                      <p className="text-xs text-gray-600">Панель управления</p>
                    </div>
                  </div>
                </div>
              </SidebarHeader>
              <SidebarContent>
                <SidebarGroup>
                  <SidebarGroupLabel>Управление</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {availableTabs.map((tab) => (
                        <SidebarMenuItem key={tab.value}>
                          <SidebarMenuButton
                            onClick={() => {
                              setEditingProduct(null)
                              setShowAddProduct(false)
                              setEditingArticle(null)
                              setShowAddArticle(false)
                              setEditingProject(null)
                              setShowAddProject(false)
                              setActiveTab(tab.value)
                            }}
                            isActive={activeTab === tab.value}
                            className="w-full"
                          >
                            <tab.icon className="h-4 w-4" />
                            <span>{tab.label}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              </SidebarContent>

              <SidebarFooter>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <div className="flex flex-col gap-1 p-2">
                      <div
                        onClick={() => setActiveTab("profile")}
                        className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-sidebar-accent transition-colors"
                      >
                        <Avatar className="h-8 w-8 rounded-lg">
                          <AvatarFallback className="rounded-lg bg-blue-100 text-blue-600">
                            {currentUser.username.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="grid flex-1 text-left text-sm leading-tight">
                          <span className="truncate font-semibold">{currentUser.username}</span>
                          <span className="truncate text-xs text-muted-foreground">
                            {currentUser.role === "superadmin" ? "Супер-администратор" : "Администратор"}
                          </span>
                        </div>
                      </div>

                      <Separator className="my-2" />
                      <div className="mt-2">
                        <Button
                          onClick={handleLogout}
                          variant="ghost"
                          size="sm"
                          className="justify-start h-8 px-2 text-red-600 hover:text-red-700 hover:bg-red-50 w-full"
                        >
                          <LogOut className="h-4 w-4 mr-2" />
                          Выход из системы
                        </Button>
                      </div>
                    </div>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarFooter>
            </Sidebar>
            <SidebarInset>
              <div className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
                <div className="flex items-center gap-2 px-4">
                  <SidebarTrigger className="-ml-1" />
                  <Separator orientation="vertical" className="mr-2 h-4" />
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink
                          onClick={() => {
                            setEditingProduct(null)
                            setShowAddProduct(false)
                            setEditingArticle(null)
                            setShowAddArticle(false)
                            setEditingProject(null)
                            setShowAddProject(false)
                            setActiveTab("dashboard")
                          }}
                          className="cursor-pointer hover:text-foreground"
                        >
                          Панель управления
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbPage>{breadcrumbText}</BreadcrumbPage>
                    </BreadcrumbList>
                  </Breadcrumb>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                <ProjectEditForm
                  project={projectToEdit}
                  onSave={handleSaveAction}
                  onCancel={() => {
                    setEditingProject(null)
                    setShowAddProject(false)
                  }}
                />
              </div>
            </SidebarInset>
          </div>
        </SidebarProvider>
      )
    }

    const productToEdit = editingProduct || {
      id: "",
      title: "",
      description: "",
      image: "",
      additional_images: [],
      features: [""],
      category: "",
      brand: "",
      full_description: "",
      technical_specs: [{ name: "", value: "" }],
      applications: [""],
      advantages: [""],
      show_advantages: true,
      show_applications: true,
      show_download_button: true,
      document_url: "",
      show_features: true,
      hero_background_image: "",
    }

    const handleSaveAction = editingProduct ? handleSaveProduct : handleAddProduct
    const breadcrumbText = editingProduct ? "Редактирование товара" : "Добавление товара"

    return (
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-background">
          <Sidebar variant="inset">
            <SidebarHeader>
              <div className="flex items-center gap-2 px-4 py-3">
                <div className="flex items-center space-x-3 cursor-pointer">
                  <div className="text-left">
                    <h1 className="text-lg font-bold text-gray-900">ESM</h1>
                    <p className="text-xs text-gray-600">Панель управления</p>
                  </div>
                </div>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Управление</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {availableTabs.map((tab) => (
                      <SidebarMenuItem key={tab.value}>
                        <SidebarMenuButton
                          onClick={() => {
                            setEditingProduct(null)
                            setShowAddProduct(false)
                            setEditingArticle(null)
                            setShowAddArticle(false)
                            setEditingProject(null)
                            setShowAddProject(false)
                            setActiveTab(tab.value)
                          }}
                          isActive={activeTab === tab.value}
                          className="w-full"
                        >
                          <tab.icon className="h-4 w-4" />
                          <span>{tab.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
              <SidebarMenu>
                <SidebarMenuItem>
                  <div className="flex flex-col gap-1 p-2">
                    <div
                      onClick={() => setActiveTab("profile")}
                      className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-sidebar-accent transition-colors"
                    >
                      <Avatar className="h-8 w-8 rounded-lg">
                        <AvatarFallback className="rounded-lg bg-blue-100 text-blue-600">
                          {currentUser.username.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="grid flex-1 text-left text-sm leading-tight">
                        <span className="truncate font-semibold">{currentUser.username}</span>
                        <span className="truncate text-xs text-muted-foreground">
                          {currentUser.role === "superadmin" ? "Супер-администратор" : "Администратор"}
                        </span>
                      </div>
                    </div>

                    <Separator className="my-2" />
                    <div className="mt-2">
                      <Button
                        onClick={handleLogout}
                        variant="ghost"
                        size="sm"
                        className="justify-start h-8 px-2 text-red-600 hover:text-red-700 hover:bg-red-50 w-full"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Выход из системы
                      </Button>
                    </div>
                  </div>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
          </Sidebar>
          <SidebarInset>
            <div className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
              <div className="flex items-center gap-2 px-4">
                <SidebarTrigger className="-ml-1" />
                <Separator orientation="vertical" className="mr-2 h-4" />
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink
                        onClick={() => {
                          setEditingProduct(null)
                          setShowAddProduct(false)
                          setEditingArticle(null)
                          setShowAddArticle(false)
                          setEditingProject(null)
                          setShowAddProject(false)
                          setActiveTab("dashboard")
                        }}
                        className="cursor-pointer hover:text-foreground"
                      >
                        Панель управления
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbPage>{breadcrumbText}</BreadcrumbPage>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
              <ProductEditForm
                product={productToEdit}
                categories={categories}
                brands={brands}
                onSave={handleSaveAction}
                onCancel={() => {
                  setEditingProduct(null)
                  setShowAddProduct(false)
                }}
              />
            </div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    )
  }

  // Основной интерфейс админ-панели
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <Sidebar variant="inset">
          <SidebarHeader>
            <div className="flex items-center gap-2 px-4 py-3">
              <div className="flex items-center space-x-3 cursor-pointer">
                <div className="text-left">
                  <h1 className="text-lg font-bold text-gray-900">ESM</h1>
                  <p className="text-xs text-gray-600">Панель управления</p>
                </div>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Управление</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {availableTabs.map((tab) => (
                    <SidebarMenuItem key={tab.value}>
                      <SidebarMenuButton
                        onClick={() => setActiveTab(tab.value)}
                        isActive={activeTab === tab.value}
                        className="w-full"
                      >
                        <tab.icon className="h-4 w-4" />
                        <span>{tab.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <div className="flex flex-col gap-1 p-2">
                  <div
                    onClick={() => setActiveTab("profile")}
                    className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-sidebar-accent transition-colors"
                  >
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarFallback className="rounded-lg bg-blue-100 text-blue-600">
                        {currentUser.username.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-semibold">{currentUser.username}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {currentUser.role === "superadmin" ? "Супер-администратор" : "Администратор"}
                      </span>
                    </div>
                  </div>

                  <Separator className="my-2" />
                  <div className="mt-2">
                    <Button
                      onClick={handleLogout}
                      variant="ghost"
                      size="sm"
                      className="justify-start h-8 px-2 text-red-600 hover:text-red-700 hover:bg-red-50 w-full"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Выход из системы
                    </Button>
                  </div>
                </div>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <div className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
            <div className="flex items-center gap-2 px-4">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="mr-2 h-4" />
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink
                      onClick={() => setActiveTab("dashboard")}
                      className="cursor-pointer hover:text-foreground"
                    >
                      Панель управления
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  {activeTab !== "dashboard" && (
                    <>
                      <BreadcrumbSeparator />
                      <BreadcrumbPage>{getCurrentTabName()}</BreadcrumbPage>
                    </>
                  )}
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
            {/* Dashboard */}
            {activeTab === "dashboard" && (
              <div>
                <Dashboard currentUser={currentUser} />
              </div>
            )}

            {/* Управление товарами */}
            {activeTab === "products" && hasPermission("products") && (
              <ProductsManagement
                products={products}
                categories={categories}
                brands={brands}
                onEditProduct={handleEditProduct}
                onDeleteProduct={handleDeleteProduct}
                onAddProduct={() => setShowAddProduct(true)}
                onAddCategory={handleAddCategory}
                onUpdateCategory={handleUpdateCategory}
                onDeleteCategory={handleDeleteCategory}
                onAddBrand={handleAddBrand}
                onUpdateBrand={handleUpdateBrand}
                onDeleteBrand={handleDeleteBrand}
              />
            )}

            {/* Управление страницей магазина */}
            {activeTab === "shop" && hasPermission("products") && shopEditData && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight">Управление страницей магазина</h1>
                    <p className="text-muted-foreground">Настройте содержимое страницы магазина</p>
                  </div>
                  {hasShopChanges && (
                    <div className="flex gap-2">
                      <Button onClick={handleCancelShop} variant="outline">
                        Отмена
                      </Button>
                      <Button onClick={handleSaveShop} className="bg-blue-600 hover:bg-blue-700">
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
                      <Label htmlFor="shop-hero-title">Заголовок</Label>
                      <Input
                        id="shop-hero-title"
                        value={shopEditData.hero?.title || ""}
                        onChange={(e) => {
                          const newData = {
                            ...shopEditData,
                            hero: { ...shopEditData.hero, title: e.target.value },
                          }
                          setShopEditData(newData)
                          setHasShopChanges(true)
                        }}
                      />
                    </div>
                    <div>
                      <Label htmlFor="shop-hero-subtitle">Подзаголовок</Label>
                      <Textarea
                        id="shop-hero-subtitle"
                        value={shopEditData.hero?.subtitle || ""}
                        onChange={(e) => {
                          const newData = {
                            ...shopEditData,
                            hero: { ...shopEditData.hero, subtitle: e.target.value },
                          }
                          setShopEditData(newData)
                          setHasShopChanges(true)
                        }}
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label htmlFor="shop-hero-image">Фоновое изображение (URL)</Label>
                      <Input
                        id="shop-hero-image"
                        value={shopEditData.hero?.backgroundImage || ""}
                        onChange={(e) => {
                          const newData = {
                            ...shopEditData,
                            hero: { ...shopEditData.hero, backgroundImage: e.target.value },
                          }
                          setShopEditData(newData)
                          setHasShopChanges(true)
                        }}
                        placeholder="https://example.com/hero-background.jpg"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Если изображение не указано, будет использован синий градиент
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Управление главной страницей */}
            {activeTab === "homepage" && hasPermission("homepage") && homepageEditData && (
              <HomepageManagement
                homepageEditData={homepageEditData}
                hasHomepageChanges={hasHomepageChanges}
                onUpdateData={setHomepageEditData}
                onSave={handleSaveHomepage}
                onCancel={handleCancelHomepage}
                onMarkChanges={() => setHasHomepageChanges(true)}
              />
            )}

            {/* Управление контактами */}
            {activeTab === "contacts" && hasPermission("contacts") && contactsEditData && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight">Управление страницей контактов</h1>
                    <p className="text-muted-foreground">Настройте контактную информацию</p>
                  </div>
                  {hasContactsChanges && (
                    <div className="flex gap-2">
                      <Button onClick={handleCancelContacts} variant="outline">
                        Отмена
                      </Button>
                      <Button onClick={handleSaveContacts} className="bg-blue-600 hover:bg-blue-700">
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
                      <Label>Заголовок</Label>
                      <Input
                        value={contactsEditData.hero?.title || ""}
                        onChange={(e) => {
                          const newData = {
                            ...contactsEditData,
                            hero: { ...contactsEditData.hero, title: e.target.value },
                          }
                          setContactsEditData(newData)
                          setContactsChanges(true)
                        }}
                      />
                    </div>
                    <div>
                      <Label>Подзаголовок</Label>
                      <Textarea
                        value={contactsEditData.hero?.subtitle || ""}
                        onChange={(e) => {
                          const newData = {
                            ...contactsEditData,
                            hero: { ...contactsEditData.hero, subtitle: e.target.value },
                          }
                          setContactsEditData(newData)
                          setContactsChanges(true)
                        }}
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label>Фоновое изображение (URL)</Label>
                      <Input
                        value={contactsEditData.hero?.backgroundImage || ""}
                        onChange={(e) => {
                          const newData = {
                            ...contactsEditData,
                            hero: { ...contactsEditData.hero, backgroundImage: e.target.value },
                          }
                          setContactsEditData(newData)
                          setContactsChanges(true)
                        }}
                        placeholder="https://example.com/hero-background.jpg"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Основная контактная информация */}
                <Card>
                  <CardHeader>
                    <CardTitle>Контактная информация</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Основной телефон</Label>
                      <Input
                        value={contactsEditData.phone}
                        onChange={(e) => {
                          const newData = { ...contactsEditData, phone: e.target.value }
                          setContactsEditData(newData)
                          setContactsChanges(true)
                        }}
                      />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input
                        value={contactsEditData.email}
                        onChange={(e) => {
                          const newData = { ...contactsEditData, email: e.target.value }
                          setContactsEditData(newData)
                          setContactsChanges(true)
                        }}
                      />
                    </div>
                    <div>
                      <Label>Адрес</Label>
                      <Textarea
                        value={contactsEditData.address}
                        onChange={(e) => {
                          const newData = { ...contactsEditData, address: e.target.value }
                          setContactsEditData(newData)
                          setContactsChanges(true)
                        }}
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label>WhatsApp URL</Label>
                      <Input
                        value={contactsEditData.whatsappUrl || ""}
                        onChange={(e) => {
                          const newData = { ...contactsEditData, whatsappUrl: e.target.value }
                          setContactsEditData(newData)
                          setContactsChanges(true)
                        }}
                        placeholder="https://wa.me/77012345678"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Режим работы */}
                <Card>
                  <CardHeader>
                    <CardTitle>Режим работы</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Будние дни</Label>
                      <Input
                        value={contactsEditData.workingHours?.weekdays || ""}
                        onChange={(e) => {
                          const newData = {
                            ...contactsEditData,
                            workingHours: {
                              ...contactsEditData.workingHours,
                              weekdays: e.target.value,
                            },
                          }
                          setContactsEditData(newData)
                          setContactsChanges(true)
                        }}
                      />
                    </div>
                    <div>
                      <Label>Суббота</Label>
                      <Input
                        value={contactsEditData.workingHours?.saturday || ""}
                        onChange={(e) => {
                          const newData = {
                            ...contactsEditData,
                            workingHours: {
                              ...contactsEditData.workingHours,
                              saturday: e.target.value,
                            },
                          }
                          setContactsEditData(newData)
                          setContactsChanges(true)
                        }}
                      />
                    </div>
                    <div>
                      <Label>Воскресенье</Label>
                      <Input
                        value={contactsEditData.workingHours?.sunday || ""}
                        onChange={(e) => {
                          const newData = {
                            ...contactsEditData,
                            workingHours: {
                              ...contactsEditData.workingHours,
                              sunday: e.target.value,
                            },
                          }
                          setContactsEditData(newData)
                          setContactsChanges(true)
                        }}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Карта */}
                <Card>
                  <CardHeader>
                    <CardTitle>Карта</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div>
                      <Label>Код карты (iframe)</Label>
                      <Textarea
                        value={contactsEditData.mapIframe || ""}
                        onChange={(e) => {
                          const newData = { ...contactsEditData, mapIframe: e.target.value }
                          setContactsEditData(newData)
                          setContactsChanges(true)
                        }}
                        rows={4}
                        placeholder="<iframe src='...'></iframe>"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Управление страницей "О компании" */}
            {activeTab === "about" && hasPermission("about") && aboutEditData && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight">Управление страницей "О компании"</h1>
                    <p className="text-muted-foreground">Настройте информацию о компании</p>
                  </div>
                  {hasAboutChanges && (
                    <div className="flex gap-2">
                      <Button onClick={handleCancelAbout} variant="outline">
                        Отмена
                      </Button>
                      <Button onClick={handleSaveAbout} className="bg-blue-600 hover:bg-blue-700">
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
                      <Label>Заголовок</Label>
                      <Input
                        value={aboutEditData.hero?.title}
                        onChange={(e) => {
                          const newData = {
                            ...aboutEditData,
                            hero: { ...aboutEditData.hero, title: e.target.value },
                          }
                          setAboutEditData(newData)
                          setAboutChanges(true)
                        }}
                      />
                    </div>
                    <div>
                      <Label>Подзаголовок</Label>
                      <Textarea
                        value={aboutEditData.hero?.subtitle}
                        onChange={(e) => {
                          const newData = {
                            ...aboutEditData,
                            hero: { ...aboutEditData.hero, subtitle: e.target.value },
                          }
                          setAboutEditData(newData)
                          setAboutChanges(true)
                        }}
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label>Фоновое изображение (URL)</Label>
                      <Input
                        value={aboutEditData.hero?.backgroundImage || ""}
                        onChange={(e) => {
                          const newData = {
                            ...aboutEditData,
                            hero: { ...aboutEditData.hero, backgroundImage: e.target.value },
                          }
                          setAboutEditData(newData)
                          setAboutChanges(true)
                        }}
                        placeholder="https://example.com/hero-background.jpg"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Информация о компании */}
                <Card>
                  <CardHeader>
                    <CardTitle>Информация о компании</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Заголовок</Label>
                      <Input
                        value={aboutEditData.companyInfo?.title || ""}
                        onChange={(e) => {
                          const newData = {
                            ...aboutEditData,
                            companyInfo: { ...aboutEditData.companyInfo, title: e.target.value },
                          }
                          setAboutEditData(newData)
                          setAboutChanges(true)
                        }}
                      />
                    </div>
                    <div>
                      <Label>Первый абзац</Label>
                      <Textarea
                        value={aboutEditData.companyInfo?.text1 || ""}
                        onChange={(e) => {
                          const newData = {
                            ...aboutEditData,
                            companyInfo: { ...aboutEditData.companyInfo, text1: e.target.value },
                          }
                          setAboutEditData(newData)
                          setAboutChanges(true)
                        }}
                        rows={4}
                      />
                    </div>
                    <div>
                      <Label>Второй абзац</Label>
                      <Textarea
                        value={aboutEditData.companyInfo?.text2 || ""}
                        onChange={(e) => {
                          const newData = {
                            ...aboutEditData,
                            companyInfo: { ...aboutEditData.companyInfo, text2: e.target.value },
                          }
                          setAboutEditData(newData)
                          setAboutChanges(true)
                        }}
                        rows={4}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Статистика */}
                <Card>
                  <CardHeader>
                    <CardTitle>Статистика</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label>Статистика 1 - Значение</Label>
                        <Input
                          value={aboutEditData.statistics?.stat1?.value || ""}
                          onChange={(e) => {
                            const newData = {
                              ...aboutEditData,
                              statistics: {
                                ...aboutEditData.statistics,
                                stat1: { ...aboutEditData.statistics.stat1, value: e.target.value },
                              },
                            }
                            setAboutEditData(newData)
                            setAboutChanges(true)
                          }}
                        />
                        <Label className="mt-2">Статистика 1 - Текст</Label>
                        <Input
                          value={aboutEditData.statistics?.stat1?.text || ""}
                          onChange={(e) => {
                            const newData = {
                              ...aboutEditData,
                              statistics: {
                                ...aboutEditData.statistics,
                                stat1: { ...aboutEditData.statistics.stat1, text: e.target.value },
                              },
                            }
                            setAboutEditData(newData)
                            setAboutChanges(true)
                          }}
                        />
                      </div>
                      <div>
                        <Label>Статистика 2 - Значение</Label>
                        <Input
                          value={aboutEditData.statistics?.stat2?.value || ""}
                          onChange={(e) => {
                            const newData = {
                              ...aboutEditData,
                              statistics: {
                                ...aboutEditData.statistics,
                                stat2: { ...aboutEditData.statistics.stat2, value: e.target.value },
                              },
                            }
                            setAboutEditData(newData)
                            setAboutChanges(true)
                          }}
                        />
                        <Label className="mt-2">Статистика 2 - Текст</Label>
                        <Input
                          value={aboutEditData.statistics?.stat2?.text || ""}
                          onChange={(e) => {
                            const newData = {
                              ...aboutEditData,
                              statistics: {
                                ...aboutEditData.statistics,
                                stat2: { ...aboutEditData.statistics.stat2, text: e.target.value },
                              },
                            }
                            setAboutEditData(newData)
                            setAboutChanges(true)
                          }}
                        />
                      </div>
                      <div>
                        <Label>Статистика 3 - Значение</Label>
                        <Input
                          value={aboutEditData.statistics?.stat3?.value || ""}
                          onChange={(e) => {
                            const newData = {
                              ...aboutEditData,
                              statistics: {
                                ...aboutEditData.statistics,
                                stat3: { ...aboutEditData.statistics.stat3, value: e.target.value },
                              },
                            }
                            setAboutEditData(newData)
                            setAboutChanges(true)
                          }}
                        />
                        <Label className="mt-2">Статистика 3 - Текст</Label>
                        <Input
                          value={aboutEditData.statistics?.stat3?.text || ""}
                          onChange={(e) => {
                            const newData = {
                              ...aboutEditData,
                              statistics: {
                                ...aboutEditData.statistics,
                                stat3: { ...aboutEditData.statistics.stat3, text: e.target.value },
                              },
                            }
                            setAboutEditData(newData)
                            setAboutChanges(true)
                          }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Отраслевые решения */}
                <Card>
                  <CardHeader>
                    <CardTitle>Отраслевые решения</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Заголовок</Label>
                      <Input
                        value={aboutEditData.industrySolutions?.title || ""}
                        onChange={(e) => {
                          const newData = {
                            ...aboutEditData,
                            industrySolutions: { ...aboutEditData.industrySolutions, title: e.target.value },
                          }
                          setAboutEditData(newData)
                          setAboutChanges(true)
                        }}
                      />
                    </div>
                    <div>
                      <Label>Первый абзац</Label>
                      <Textarea
                        value={aboutEditData.industrySolutions?.text1 || ""}
                        onChange={(e) => {
                          const newData = {
                            ...aboutEditData,
                            industrySolutions: { ...aboutEditData.industrySolutions, text1: e.target.value },
                          }
                          setAboutEditData(newData)
                          setAboutChanges(true)
                        }}
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label>Второй абзац</Label>
                      <Textarea
                        value={aboutEditData.industrySolutions?.text2 || ""}
                        onChange={(e) => {
                          const newData = {
                            ...aboutEditData,
                            industrySolutions: { ...aboutEditData.industrySolutions, text2: e.target.value },
                          }
                          setAboutEditData(newData)
                          setAboutChanges(true)
                        }}
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Профессиональная команда */}
                <Card>
                  <CardHeader>
                    <CardTitle>Профессиональная команда</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Заголовок</Label>
                      <Input
                        value={aboutEditData.professionalTeam?.title || ""}
                        onChange={(e) => {
                          const newData = {
                            ...aboutEditData,
                            professionalTeam: { ...aboutEditData.professionalTeam, title: e.target.value },
                          }
                          setAboutEditData(newData)
                          setAboutChanges(true)
                        }}
                      />
                    </div>
                    <div>
                      <Label>Первый абзац</Label>
                      <Textarea
                        value={aboutEditData.professionalTeam?.text1 || ""}
                        onChange={(e) => {
                          const newData = {
                            ...aboutEditData,
                            professionalTeam: { ...aboutEditData.professionalTeam, text1: e.target.value },
                          }
                          setAboutEditData(newData)
                          setAboutChanges(true)
                        }}
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label>Второй абзац</Label>
                      <Textarea
                        value={aboutEditData.professionalTeam?.text2 || ""}
                        onChange={(e) => {
                          const newData = {
                            ...aboutEditData,
                            professionalTeam: { ...aboutEditData.professionalTeam, text2: e.target.value },
                          }
                          setAboutEditData(newData)
                          setAboutChanges(true)
                        }}
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Управление услугами */}
            {activeTab === "services" && hasPermission("services") && servicesEditData && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight">Управление страницей услуг</h1>
                    <p className="text-muted-foreground">Настройте информацию об услугах компании</p>
                  </div>
                  {hasServicesChanges && (
                    <div className="flex gap-2">
                      <Button onClick={handleCancelServices} variant="outline">
                        Отмена
                      </Button>
                      <Button onClick={handleSaveServices} className="bg-blue-600 hover:bg-blue-700">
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
                      <Label>Заголовок</Label>
                      <Input
                        value={servicesEditData.hero?.title}
                        onChange={(e) => {
                          const newData = {
                            ...servicesEditData,
                            hero: { ...servicesEditData.hero, title: e.target.value },
                          }
                          setServicesEditData(newData)
                          setHasServicesChanges(true)
                        }}
                      />
                    </div>
                    <div>
                      <Label>Подзаголовок</Label>
                      <Textarea
                        value={servicesEditData.hero?.subtitle}
                        onChange={(e) => {
                          const newData = {
                            ...servicesEditData,
                            hero: { ...servicesEditData.hero, subtitle: e.target.value },
                          }
                          setServicesEditData(newData)
                          setHasServicesChanges(true)
                        }}
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label>Фоновое изображение (URL)</Label>
                      <Input
                        value={servicesEditData.hero?.backgroundImage || ""}
                        onChange={(e) => {
                          const newData = {
                            ...servicesEditData,
                            hero: { ...servicesEditData.hero, backgroundImage: e.target.value },
                          }
                          setServicesEditData(newData)
                          setHasServicesChanges(true)
                        }}
                        placeholder="https://example.com/hero-background.jpg"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Услуги */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Список услуг</CardTitle>
                      <Button onClick={handleAddService} size="sm" variant="outline">
                        <Plus className="h-4 w-4 mr-2" />
                        Добавить услугу
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {servicesEditData.services.map((service, index) => (
                        <div key={service.id} className="border rounded-lg p-4">
                          <div className="space-y-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <div>
                                <Label>Название услуги</Label>
                                <Input
                                  value={service.label}
                                  onChange={(e) => handleUpdateService(service.id, "label", e.target.value)}
                                  placeholder="Название услуги"
                                />
                              </div>
                              <div>
                                <Label>Значение (для формы)</Label>
                                <Input
                                  value={service.value}
                                  onChange={(e) => handleUpdateService(service.id, "value", e.target.value)}
                                  placeholder="service-value"
                                />
                              </div>
                            </div>
                            <div>
                              <Label>Описание</Label>
                              <Textarea
                                value={service.description}
                                onChange={(e) => handleUpdateService(service.id, "description", e.target.value)}
                                placeholder="Описание услуги"
                                rows={2}
                              />
                            </div>
                            <div className="flex justify-end">
                              <Button
                                onClick={() => handleDeleteService(service.id)}
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Удалить
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Управление блогом */}
            {activeTab === "blog" && hasPermission("homepage") && blogEditData && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight">Управление блогом</h1>
                    <p className="text-muted-foreground">Настройте страницу блога и управляйте новостями</p>
                  </div>
                  {hasBlogChanges && (
                    <div className="flex gap-2">
                      <Button onClick={handleCancelBlog} variant="outline">
                        Отмена
                      </Button>
                      <Button onClick={handleSaveBlog} className="bg-blue-600 hover:bg-blue-700">
                        Сохранить изменения
                      </Button>
                    </div>
                  )}
                </div>

                {/* Hero секция блога */}
                <Card>
                  <CardHeader>
                    <CardTitle>Hero секция блога</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="blog-hero-title">Заголовок</Label>
                      <Input
                        id="blog-hero-title"
                        value={blogEditData.hero?.title || ""}
                        onChange={(e) => {
                          const newData = {
                            ...blogEditData,
                            hero: { ...blogEditData.hero, title: e.target.value },
                          }
                          setBlogEditData(newData)
                          setHasBlogChanges(true)
                        }}
                      />
                    </div>
                    <div>
                      <Label htmlFor="blog-hero-subtitle">Подзаголовок</Label>
                      <Textarea
                        id="blog-hero-subtitle"
                        value={blogEditData.hero?.subtitle || ""}
                        onChange={(e) => {
                          const newData = {
                            ...blogEditData,
                            hero: { ...blogEditData.hero, subtitle: e.target.value },
                          }
                          setBlogEditData(newData)
                          setHasBlogChanges(true)
                        }}
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label htmlFor="blog-hero-image">Фоновое изображение (URL)</Label>
                      <Input
                        id="blog-hero-image"
                        value={blogEditData.hero?.backgroundImage || ""}
                        onChange={(e) => {
                          const newData = {
                            ...blogEditData,
                            hero: { ...blogEditData.hero, backgroundImage: e.target.value },
                          }
                          setBlogEditData(newData)
                          setHasBlogChanges(true)
                        }}
                        placeholder="https://example.com/hero-background.jpg"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Если изображение не указано, будет использован градиент
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Управление новостями */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <FileText className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <CardTitle className="text-xl">Новости</CardTitle>
                          <p className="text-sm text-muted-foreground">{newsArticles.length} новостей</p>
                        </div>
                      </div>
                      <Button onClick={() => setShowAddArticle(true)} className="bg-blue-600 hover:bg-blue-700">
                        <Plus className="h-4 w-4 mr-2" />
                        Добавить новость
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {newsArticles.map((article) => (
                        <Card key={article.id} className="group border border-slate-200 overflow-hidden">
                          <div className="relative h-32 bg-slate-100 overflow-hidden">
                            <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-200 group-hover:scale-105 transition-transform duration-500">
                              {article.image ? (
                                <img
                                  src={article.image || "/placeholder.svg"}
                                  alt={article.title}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    const target = e.target as HTMLImageElement
                                    target.style.display = "none"
                                    target.nextElementSibling?.classList.remove("hidden")
                                  }}
                                />
                              ) : null}
                              <div className="w-full h-full flex items-center justify-center hidden">
                                <FileText className="h-8 w-8 text-slate-400" />
                              </div>
                            </div>
                          </div>
                          <CardContent className="p-4">
                            <h3 className="font-semibold text-sm mb-2 line-clamp-2">{article.title}</h3>
                            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{article.description}</p>
                            <div className="flex gap-1 mb-3">
                              <Badge variant={article.published ? "default" : "secondary"} className="text-xs">
                                {article.published ? "Опубликовано" : "Черновик"}
                              </Badge>
                              {article.show_on_homepage && (
                                <Badge variant="outline" className="text-xs">
                                  На главной
                                </Badge>
                              )}
                            </div>
                            <div className="flex gap-2">
                              <Button
                                onClick={() => handleEditArticle(article)}
                                size="sm"
                                variant="outline"
                                className="flex-1"
                              >
                                <Edit3 className="h-3 w-3 mr-1" />
                                Редактировать
                              </Button>
                              <Button
                                onClick={() => handleDeleteArticle(article.id)}
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Управление проектами */}
            {activeTab === "projects" && hasPermission("homepage") && projectsEditData && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight">Управление проектами</h1>
                    <p className="text-muted-foreground">Настройте страницу проектов и управляйте проектами</p>
                  </div>
                  {hasProjectsChanges && (
                    <div className="flex gap-2">
                      <Button onClick={handleCancelProjectsPage} variant="outline">
                        Отмена
                      </Button>
                      <Button onClick={handleSaveProjectsPage} className="bg-blue-600 hover:bg-blue-700">
                        Сохранить изменения
                      </Button>
                    </div>
                  )}
                </div>

                {/* Hero секция проектов */}
                <Card>
                  <CardHeader>
                    <CardTitle>Hero секция проектов</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="projects-hero-title">Заголовок</Label>
                      <Input
                        id="projects-hero-title"
                        value={projectsEditData.hero?.title || ""}
                        onChange={(e) => {
                          const newData = {
                            ...projectsEditData,
                            hero: { ...projectsEditData.hero, title: e.target.value },
                          }
                          setProjectsEditData(newData)
                          setHasProjectsChanges(true)
                        }}
                      />
                    </div>
                    <div>
                      <Label htmlFor="projects-hero-subtitle">Подзаголовок</Label>
                      <Textarea
                        id="projects-hero-subtitle"
                        value={projectsEditData.hero?.subtitle || ""}
                        onChange={(e) => {
                          const newData = {
                            ...projectsEditData,
                            hero: { ...projectsEditData.hero, subtitle: e.target.value },
                          }
                          setProjectsEditData(newData)
                          setHasProjectsChanges(true)
                        }}
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label htmlFor="projects-hero-image">Фоновое изображение (URL)</Label>
                      <Input
                        id="projects-hero-image"
                        value={projectsEditData.hero?.backgroundImage || ""}
                        onChange={(e) => {
                          const newData = {
                            ...projectsEditData,
                            hero: { ...projectsEditData.hero, backgroundImage: e.target.value },
                          }
                          setProjectsEditData(newData)
                          setHasProjectsChanges(true)
                        }}
                        placeholder="https://example.com/hero-background.jpg"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Если изображ��ние не указано, будет использован градиент
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Управление проектами */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <Briefcase className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <CardTitle className="text-xl">Проекты</CardTitle>
                          <p className="text-sm text-muted-foreground">{projects.length} проектов</p>
                        </div>
                      </div>
                      <Button onClick={() => setShowAddProject(true)} className="bg-blue-600 hover:bg-blue-700">
                        <Plus className="h-4 w-4 mr-2" />
                        Добавить проект
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {projects.map((project) => (
                        <Card key={project.id} className="group border border-slate-200 overflow-hidden">
                          <div className="relative h-32 bg-slate-100 overflow-hidden">
                            <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-200 group-hover:scale-105 transition-transform duration-500">
                              {project.image ? (
                                <img
                                  src={project.image || "/placeholder.svg"}
                                  alt={project.title}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    const target = e.target as HTMLImageElement
                                    target.style.display = "none"
                                    target.nextElementSibling?.classList.remove("hidden")
                                  }}
                                />
                              ) : null}
                              <div className="w-full h-full flex items-center justify-center hidden">
                                <Briefcase className="h-8 w-8 text-slate-400" />
                              </div>
                            </div>
                          </div>
                          <CardContent className="p-4">
                            <h3 className="font-semibold text-sm mb-2 line-clamp-2">{project.title}</h3>
                            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{project.description}</p>
                            <div className="flex gap-1 mb-3">
                              <Badge variant={project.published ? "default" : "secondary"} className="text-xs">
                                {project.published ? "Опубликовано" : "Черновик"}
                              </Badge>
                              {project.show_on_homepage && (
                                <Badge variant="outline" className="text-xs">
                                  На главной
                                </Badge>
                              )}
                            </div>
                            <div className="flex gap-2">
                              <Button
                                onClick={() => handleEditProject(project)}
                                size="sm"
                                variant="outline"
                                className="flex-1"
                              >
                                <Edit3 className="h-3 w-3 mr-1" />
                                Редактировать
                              </Button>
                              <Button
                                onClick={() => handleDeleteProject(project.id)}
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Управление пользователями */}
            {activeTab === "users" && hasPermission("users") && (
              <UsersManagement
                users={users}
                currentUser={currentUser}
                onAddUser={handleAddUser}
                onEditUser={handleEditUser}
                onSaveUser={handleSaveUser}
                onDeleteUser={handleDeleteUser}
                formatDate={formatDate}
              />
            )}

            {/* Управление заявками */}
            {activeTab === "orders" && (
              <OrdersManagement
                orders={orders}
                onUpdateOrderStatus={handleUpdateOrderStatus}
                onDeleteOrder={handleDeleteOrder}
                formatDate={formatDate}
              />
            )}

            {/* Профиль пользователя */}
            {activeTab === "profile" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight">Профиль пользователя</h1>
                    <p className="text-muted-foreground">Управляйте настройками вашего аккаунта</p>
                  </div>
                </div>

                {/* Информация о пользователе */}
                <Card>
                  <CardHeader>
                    <CardTitle>Информация о пользователе</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 mb-6">
                      <Avatar className="h-16 w-16">
                        <AvatarFallback className="bg-blue-100 text-blue-600 text-xl">
                          {currentUser.username.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-xl font-semibold">{currentUser.username}</h3>
                        <p className="text-muted-foreground">
                          {currentUser.role === "superadmin" ? "Супер-администратор" : "Администратор"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Создан: {formatDate(currentUser.created_at)}
                          {currentUser.last_login && ` • Последний вход: ${formatDate(currentUser.last_login)}`}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label className="text-base font-medium">Права доступа</Label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                          {Object.entries(currentUser.permissions).map(([permission, hasAccess]) => (
                            <Badge
                              key={permission}
                              variant={hasAccess ? "default" : "secondary"}
                              className={hasAccess ? "bg-green-100 text-green-800" : ""}
                            >
                              {permission}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Смена пароля */}
                <Card>
                  <CardHeader>
                    <CardTitle>Смена пароля</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!showChangePassword ? (
                      <Button onClick={() => setShowChangePassword(true)} variant="outline">
                        Изменить пароль
                      </Button>
                    ) : (
                      <div className="space-y-4">
                        <div>
                          <Label>Текущий пароль</Label>
                          <Input
                            type="password"
                            value={passwordData.currentPassword}
                            onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Новый пароль</Label>
                          <Input
                            type="password"
                            value={passwordData.newPassword}
                            onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Подтвердите новый пароль</Label>
                          <Input
                            type="password"
                            value={passwordData.confirmPassword}
                            onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button onClick={handleChangePassword} className="bg-blue-600 hover:bg-blue-700">
                            Сохранить пароль
                          </Button>
                          <Button
                            onClick={() => {
                              setShowChangePassword(false)
                              setPasswordData({
                                currentPassword: "",
                                newPassword: "",
                                confirmPassword: "",
                              })
                            }}
                            variant="outline"
                          >
                            Отмена
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Переключение пользователя (только для супер-админов) */}
                {currentUser.role === "superadmin" && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Переключение пользователя</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {!showSwitchUser ? (
                        <Button onClick={handleSwitchUser} variant="outline">
                          Войти как другой пользователь
                        </Button>
                      ) : (
                        <div className="space-y-4">
                          <div>
                            <Label>Выберите пользователя</Label>
                            <div className="grid gap-2 mt-2">
                              {users
                                .filter((user) => user.id !== currentUser.id)
                                .map((user) => (
                                  <div
                                    key={user.id}
                                    onClick={() => handleSelectUser(user)}
                                    className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-slate-50"
                                  >
                                    <Avatar className="h-8 w-8">
                                      <AvatarFallback className="bg-blue-100 text-blue-600">
                                        {user.username.charAt(0).toUpperCase()}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <p className="font-medium">{user.username}</p>
                                      <p className="text-sm text-muted-foreground">
                                        {user.role === "superadmin" ? "Супер-администратор" : "Администратор"}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                            </div>
                          </div>
                          <Button onClick={() => setShowSwitchUser(false)} variant="outline">
                            Отмена
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

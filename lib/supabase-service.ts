import { supabase } from "./supabase"

// Импортируем типы из local-storage.ts
export interface User {
  id: string
  username: string
  password: string
  role: "admin" | "superadmin"
  permissions: {
    homepage: boolean
    products: boolean
    contacts: boolean
    about?: boolean
    users?: boolean
    orders?: boolean
    services?: boolean
  }
  created_at: string
  last_login?: string
}

export interface Category {
  id: string
  name: string
  created_at: string
}

export interface Brand {
  id: string
  name: string
  created_at: string
}

export interface Product {
  id: string
  title: string
  description: string
  image?: string
  additional_images?: string[]
  features?: string[]
  category: string // ID категории
  brand: string // ID бренда
  full_description?: string
  technical_specs?: Array<{ name: string; value: string }>
  applications?: string[]
  advantages?: string[]
  show_advantages?: boolean
  show_applications?: boolean
  show_download_button?: boolean
  document_url?: string
  show_on_homepage?: boolean
  show_features?: boolean
  hero_background_image?: string
  // Дополнительные поля только для отображения (не сохраняются в БД)
  categoryName?: string
  brandName?: string
}

export interface Order {
  id: string
  productId?: string
  productName: string
  productDescription?: string
  productImage?: string
  productCategory?: string
  productBrand?: string
  productType?: "production" | "service"
  quantity: number
  contact: string
  city: string
  status: "new" | "processing" | "completed"
  createdAt: string
}

export interface Service {
  id: string
  value: string
  label: string
  description: string
}

export interface ServicesData {
  hero: {
    title: string
    subtitle: string
    backgroundImage?: string
  }
  services: Service[]
}

export interface HomepageData {
  hero: {
    title: string
    subtitle: string
    badge?: string
    backgroundImage?: string
  }
  about: {
    title: string
    text1: string
    text2: string
    image?: string
  }
  advantages: Array<{
    id: string
    title: string
    description: string
    icon: string
    color: string
  }>
  clients: Array<{
    id: string
    name: string
    logoUrl: string
  }>
  ctaShop: {
    title: string
    subtitle: string
    buttonText: string
    backgroundImage?: string
  }
  certificates: Array<{
    id: string
    title: string
    description: string
    image: string
    documentUrl?: string
  }>
  contacts: {
    phone1: string
    phone2: string
    phone3: string
    email: string
    address: string
    mapIframe: string
  }
  cta: {
    title: string
    subtitle: string
    buttonText: string
    backgroundImage?: string
  }
}

export interface ContactsData {
  hero?: {
    title: string
    subtitle: string
    backgroundImage?: string
  }
  phone: string
  email: string
  address: string
  whatsappUrl?: string
  mapIframe?: string
  workingHours: {
    weekdays: string
    saturday: string
    sunday: string
  }
}

export interface AboutData {
  hero: {
    title: string
    subtitle: string
    backgroundImage?: string
  }
  companyInfo: {
    title: string
    text1: string
    text2: string
  }
  statistics: {
    stat1: {
      value: string
      text: string
    }
    stat2: {
      value: string
      text: string
    }
    stat3: {
      value: string
      text: string
    }
  }
  industrySolutions: {
    title: string
    text1: string
    text2: string
  }
  professionalTeam: {
    title: string
    text1: string
    text2: string
  }
}

export interface ShopData {
  hero: {
    title: string
    subtitle: string
    backgroundImage?: string
  }
}

export interface NewsArticle {
  id: string
  title: string
  description: string
  content: string
  contentMarkdown?: string
  date: string
  author?: string
  category?: string
  image: string
  heroImage?: string
  contentImage?: string
  contentSections?: Array<{
    title: string
    text: string
  }>
  images?: string[]
  published: boolean
  show_on_homepage?: boolean
  created_at: string
  updated_at: string
}

export interface BlogData {
  hero: {
    title: string
    subtitle: string
    backgroundImage?: string
  }
}

export interface Project {
  id: string
  title: string
  description: string
  content: string
  contentMarkdown?: string
  location: string
  date: string
  image: string
  heroImage?: string
  contentImage?: string
  task?: string
  solution?: string
  result?: string
  characteristics?: Array<{ name: string; value: string }>
  published: boolean
  show_on_homepage?: boolean
  created_at: string
  updated_at: string
}

export interface ProjectsData {
  hero: {
    title: string
    subtitle: string
    backgroundImage?: string
  }
}

class SupabaseService {
  // Функция для очистки данных продукта от полей, которые не должны сохраняться в БД
  private cleanProductData(product: Partial<Product>): Partial<Product> {
    const { categoryName, brandName, category_data, brand_data, ...cleanProduct } = product as any
    return cleanProduct
  }

  // Функция для очистки данных новости от полей, которые не должны сохраняться в БД
  private cleanNewsData(article: Partial<NewsArticle>): any {
    console.log("=== CLEANING NEWS DATA ===")
    console.log("Input article:", article)

    const cleanArticle = {
      title: article.title,
      description: article.description,
      content: article.content,
      content_markdown: article.contentMarkdown,
      date: article.date,
      author: article.author,
      category: article.category,
      image: article.image,
      hero_image: article.heroImage,
      content_image: article.contentImage,
      content_sections: article.contentSections || [],
      images: article.images || [],
      published: article.published,
      show_on_homepage: article.show_on_homepage,
    }

    // Удаляем undefined значения
    Object.keys(cleanArticle).forEach((key) => {
      if (cleanArticle[key] === undefined) {
        delete cleanArticle[key]
      }
    })

    console.log("Clean article for DB:", cleanArticle)
    console.log("=== END CLEANING NEWS DATA ===")

    return cleanArticle
  }

  // Функция для преобразования данных из БД в формат интерфейса
  private mapNewsFromDB(dbArticle: any): NewsArticle {
    console.log("=== MAPPING NEWS FROM DB ===")
    console.log("DB article:", dbArticle)

    const mappedArticle = {
      id: dbArticle.id,
      title: dbArticle.title || "",
      description: dbArticle.description || "",
      content: dbArticle.content || "",
      contentMarkdown: dbArticle.content_markdown,
      date: dbArticle.date || "",
      author: dbArticle.author,
      category: dbArticle.category,
      image: dbArticle.image || "",
      heroImage: dbArticle.hero_image,
      contentImage: dbArticle.content_image,
      contentSections: dbArticle.content_sections || [],
      images: dbArticle.images || [],
      published: dbArticle.published || false,
      show_on_homepage: dbArticle.show_on_homepage || false,
      created_at: dbArticle.created_at,
      updated_at: dbArticle.updated_at,
    }

    console.log("Mapped article:", mappedArticle)
    console.log("=== END MAPPING NEWS FROM DB ===")

    return mappedArticle
  }

  // Функция для очистки данных проекта от полей, которые не должны сохраняться в БД
  private cleanProjectData(project: Partial<Project>): any {
    console.log("=== CLEANING PROJECT DATA ===")
    console.log("Input project:", project)

    const cleanProject = {
      title: project.title,
      description: project.description,
      content: project.content,
      content_markdown: project.contentMarkdown,
      location: project.location,
      date: project.date,
      image: project.image,
      hero_image: project.heroImage,
      content_image: project.contentImage,
      task: project.task,
      solution: project.solution,
      result: project.result,
      characteristics: project.characteristics || [],
      published: project.published,
      show_on_homepage: project.show_on_homepage,
    }

    // Удаляем undefined значения
    Object.keys(cleanProject).forEach((key) => {
      if (cleanProject[key] === undefined) {
        delete cleanProject[key]
      }
    })

    console.log("Clean project for DB:", cleanProject)
    console.log("=== END CLEANING PROJECT DATA ===")

    return cleanProject
  }

  // Функция для преобразования данных из БД в формат интерфейса
  private mapProjectFromDB(dbProject: any): Project {
    console.log("=== MAPPING PROJECT FROM DB ===")
    console.log("DB project:", dbProject)

    const mappedProject = {
      id: dbProject.id,
      title: dbProject.title || "",
      description: dbProject.description || "",
      content: dbProject.content || "",
      contentMarkdown: dbProject.content_markdown,
      location: dbProject.location || "",
      date: dbProject.date || "",
      image: dbProject.image || "",
      heroImage: dbProject.hero_image,
      contentImage: dbProject.content_image,
      task: dbProject.task || "",
      solution: dbProject.solution || "",
      result: dbProject.result || "",
      characteristics: dbProject.characteristics || [],
      published: dbProject.published || false,
      show_on_homepage: dbProject.show_on_homepage || false,
      created_at: dbProject.created_at,
      updated_at: dbProject.updated_at,
    }

    console.log("Mapped project:", mappedProject)
    console.log("=== END MAPPING PROJECT FROM DB ===")

    return mappedProject
  }

  // Users
  async getUsers(): Promise<User[]> {
    const { data, error } = await supabase.from("users").select("*").order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching users:", error)
      return []
    }

    return data || []
  }

  async saveUsers(users: User[]): Promise<void> {
    // Для обновления всех пользователей сначала удаляем всех, затем вставляем новых
    const { error: deleteError } = await supabase
      .from("users")
      .delete()
      .neq("id", "00000000-0000-0000-0000-000000000000") // Удаляем всех

    if (deleteError) {
      console.error("Error deleting users:", deleteError)
      return
    }

    if (users.length > 0) {
      const { error: insertError } = await supabase.from("users").insert(users)

      if (insertError) {
        console.error("Error inserting users:", insertError)
      }
    }
  }

  async getUserByUsername(username: string): Promise<User | null> {
    const { data, error } = await supabase.from("users").select("*").eq("username", username).single()

    if (error) {
      console.error("Error fetching user by username:", error)
      return null
    }

    return data
  }

  async createUser(userData: Omit<User, "id" | "created_at">): Promise<User> {
    const newUser: Omit<User, "id" | "created_at"> = {
      ...userData,
    }

    const { data, error } = await supabase.from("users").insert(newUser).select().single()

    if (error) {
      console.error("Error creating user:", error)
      throw error
    }

    return data
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | null> {
    try {
      const { data, error } = await supabase.from("users").update(updates).eq("id", id).select().single()

      if (error) {
        console.error("Error updating user:", error)
        return null
      }

      return data
    } catch (error) {
      console.error("Unexpected error updating user:", error)
      return null
    }
  }

  async deleteUser(id: string): Promise<boolean> {
    const { error } = await supabase.from("users").delete().eq("id", id)

    if (error) {
      console.error("Error deleting user:", error)
      return false
    }

    return true
  }

  async updateLastLogin(id: string): Promise<void> {
    try {
      await this.updateUser(id, { last_login: new Date().toISOString() })
    } catch (error) {
      console.error("Error updating last login:", error)
    }
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    const { data, error } = await supabase.from("categories").select("*").order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching categories:", error)
      return []
    }

    return data || []
  }

  async saveCategories(categories: Category[]): Promise<void> {
    const { error: deleteError } = await supabase
      .from("categories")
      .delete()
      .neq("id", "00000000-0000-0000-0000-000000000000")

    if (deleteError) {
      console.error("Error deleting categories:", deleteError)
      return
    }

    if (categories.length > 0) {
      const { error: insertError } = await supabase.from("categories").insert(categories)

      if (insertError) {
        console.error("Error inserting categories:", insertError)
      }
    }
  }

  async createCategory(categoryData: Omit<Category, "id" | "created_at">): Promise<Category> {
    const { data, error } = await supabase.from("categories").insert(categoryData).select().single()

    if (error) {
      console.error("Error creating category:", error)
      throw error
    }

    return data
  }

  async updateCategory(id: string, updates: Partial<Category>): Promise<boolean> {
    const { error } = await supabase.from("categories").update(updates).eq("id", id)

    if (error) {
      console.error("Error updating category:", error)
      return false
    }

    return true
  }

  async deleteCategory(id: string): Promise<boolean> {
    const { error } = await supabase.from("categories").delete().eq("id", id)

    if (error) {
      console.error("Error deleting category:", error)
      return false
    }

    return true
  }

  // Brands
  async getBrands(): Promise<Brand[]> {
    const { data, error } = await supabase.from("brands").select("*").order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching brands:", error)
      return []
    }

    return data || []
  }

  async saveBrands(brands: Brand[]): Promise<void> {
    const { error: deleteError } = await supabase
      .from("brands")
      .delete()
      .neq("id", "00000000-0000-0000-0000-000000000000")

    if (deleteError) {
      console.error("Error deleting brands:", deleteError)
      return
    }

    if (brands.length > 0) {
      const { error: insertError } = await supabase.from("brands").insert(brands)

      if (insertError) {
        console.error("Error inserting brands:", insertError)
      }
    }
  }

  async createBrand(brandData: Omit<Brand, "id" | "created_at">): Promise<Brand> {
    const { data, error } = await supabase.from("brands").insert(brandData).select().single()

    if (error) {
      console.error("Error creating brand:", error)
      throw error
    }

    return data
  }

  async updateBrand(id: string, updates: Partial<Brand>): Promise<boolean> {
    const { error } = await supabase.from("brands").update(updates).eq("id", id)

    if (error) {
      console.error("Error updating brand:", error)
      return false
    }

    return true
  }

  async deleteBrand(id: string): Promise<boolean> {
    const { error } = await supabase.from("brands").delete().eq("id", id)

    if (error) {
      console.error("Error deleting brand:", error)
      return false
    }

    return true
  }

  // Products
  async getProducts(): Promise<Product[]> {
    const { data, error } = await supabase
      .from("products")
      .select(`
      *,
      category_data:categories!products_category_fkey(id, name),
      brand_data:brands!products_brand_fkey(id, name)
    `)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching products:", error)
      return []
    }

    console.log("Raw products data from Supabase:", data)

    // Преобразуем данные для обратной совместимости
    const products =
      data?.map((product) => ({
        ...product,
        // Сохраняем ID категории и бренда для редактирования
        category: product.category,
        brand: product.brand,
        // Добавляем информацию о названиях для отображения
        categoryName: product.category_data?.name,
        brandName: product.brand_data?.name,
      })) || []

    console.log("Processed products:", products)
    return products
  }

  async saveProducts(products: Product[]): Promise<void> {
    console.log("=== SAVING PRODUCTS TO SUPABASE ===")
    console.log("Products to save:", products)

    const { error: deleteError } = await supabase
      .from("products")
      .delete()
      .neq("id", "00000000-0000-0000-0000-000000000000")

    if (deleteError) {
      console.error("Error deleting products:", deleteError)
      return
    }

    if (products.length > 0) {
      // Очищаем данные от полей, которые не должны сохраняться
      const cleanProducts = products.map((product) => this.cleanProductData(product))

      const { error: insertError } = await supabase.from("products").insert(cleanProducts)

      if (insertError) {
        console.error("Error inserting products:", insertError)
      } else {
        console.log("Products saved to Supabase")
      }
    }

    console.log("=== END SAVING PRODUCTS ===")
  }

  async createProduct(productData: Omit<Product, "id">): Promise<Product> {
    console.log("=== CREATING PRODUCT IN SUPABASE ===")
    console.log("Product data:", productData)
    console.log("Category:", productData.category)
    console.log("Brand:", productData.brand)

    // Очищаем данные от полей, которые не должны сохраняться
    const cleanProductData = this.cleanProductData(productData)
    console.log("Clean product data:", cleanProductData)

    const { data, error } = await supabase.from("products").insert(cleanProductData).select().single()

    if (error) {
      console.error("Error creating product:", error)
      throw error
    }

    console.log("Product created successfully:", data)
    console.log("=== END CREATING PRODUCT ===")
    return data
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<boolean> {
    console.log("=== UPDATING PRODUCT IN SUPABASE ===")
    console.log("Product ID:", id)
    console.log("Updates:", updates)
    console.log("Category in updates:", updates.category)
    console.log("Brand in updates:", updates.brand)

    // Очищаем данные от полей, которые не должны сохраняться
    const cleanUpdates = this.cleanProductData(updates)
    console.log("Clean updates:", cleanUpdates)

    const { error } = await supabase.from("products").update(cleanUpdates).eq("id", id)

    if (error) {
      console.error("Error updating product:", error)
      return false
    }

    console.log("Product updated successfully in Supabase")
    console.log("=== END UPDATING PRODUCT ===")
    return true
  }

  async deleteProduct(id: string): Promise<boolean> {
    const { error } = await supabase.from("products").delete().eq("id", id)

    if (error) {
      console.error("Error deleting product:", error)
      return false
    }

    return true
  }

  // Orders
  async getOrders(): Promise<Order[]> {
    const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching orders:", error)
      return []
    }

    // Map Supabase data to our interface format
    return (data || []).map((order) => ({
      id: order.id,
      productId: order.product_id,
      productName: order.product_name,
      productDescription: order.product_description,
      productImage: order.product_image,
      productCategory: order.product_category,
      productBrand: order.product_brand,
      productType: order.product_type,
      quantity: order.quantity,
      contact: order.contact,
      city: order.city,
      status: order.status,
      createdAt: order.created_at,
    }))
  }

  async saveOrders(orders: Order[]): Promise<void> {
    const { error: deleteError } = await supabase
      .from("orders")
      .delete()
      .neq("id", "00000000-0000-0000-0000-000000000000")

    if (deleteError) {
      console.error("Error deleting orders:", deleteError)
      return
    }

    if (orders.length > 0) {
      const { error: insertError } = await supabase.from("orders").insert(orders)

      if (insertError) {
        console.error("Error inserting orders:", insertError)
      }
    }
  }

  async createOrder(orderData: Omit<Order, "id">): Promise<Order> {
    console.log("Creating order in Supabase:", orderData)

    // Map the data to match Supabase table structure
    const supabaseOrderData = {
      product_id: orderData.productId,
      product_name: orderData.productName,
      product_description: orderData.productDescription,
      product_image: orderData.productImage,
      product_category: orderData.productCategory,
      product_brand: orderData.productBrand,
      product_type: orderData.productType || "production",
      quantity: orderData.quantity,
      contact: orderData.contact,
      city: orderData.city,
      status: orderData.status,
      created_at: orderData.createdAt || new Date().toISOString(),
    }

    const { data, error } = await supabase.from("orders").insert(supabaseOrderData).select().single()

    if (error) {
      console.error("Error creating order:", error)
      throw error
    }

    console.log("Order created successfully in Supabase:", data)

    // Map back to our interface format
    return {
      id: data.id,
      productId: data.product_id,
      productName: data.product_name,
      productDescription: data.product_description,
      productImage: data.product_image,
      productCategory: data.product_category,
      productBrand: data.product_brand,
      productType: data.product_type,
      quantity: data.quantity,
      contact: data.contact,
      city: data.city,
      status: data.status,
      createdAt: data.created_at,
    }
  }

  async updateOrderStatus(id: string, status: Order["status"]): Promise<boolean> {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id)

    if (error) {
      console.error("Error updating order status:", error)
      return false
    }

    return true
  }

  async deleteOrder(id: string): Promise<boolean> {
    const { error } = await supabase.from("orders").delete().eq("id", id)

    if (error) {
      console.error("Error deleting order:", error)
      return false
    }

    return true
  }

  // Homepage data
  async getHomepage(): Promise<HomepageData> {
    console.log("=== GETTING HOMEPAGE DATA FROM SUPABASE ===")

    const { data, error } = await supabase.from("homepage").select("*").single()

    if (error) {
      console.error("Error fetching homepage:", error)
      console.log("Using default homepage data")
      // Возвращаем данные по умолчанию
      return {
        hero: {
          title: "Профессиональные решения автоматизации производства",
          subtitle:
            "ТОО «Right Select» — ваш надежный партнер в области внедрения АСКУЭ, SCADA и АСУТП систем для различных отраслей промышленности и энергетики",
          badge: "Надежный партнер с 2010 года",
          backgroundImage: "",
        },
        about: {
          title: "О компании",
          text1:
            "ТОО «Right Select» предлагает решения в области распределения автоматизации производства в различных отраслях промышленности на основе оборудования и компонентов ведущих мировых производителей.",
          text2:
            "Более 16 лет наша компания специализируется на внедрении и наладке систем АСКУЭ, SCADA и АСУТП, поставке контрольно-измерительных приборов, разработке автоматизированных систем управления технологическими процессами и систем противоаварийной защиты на нефтегазовых объектах.",
          image: "",
        },
        advantages: [
          {
            id: "1",
            title: "17+",
            description: "лет успешной работы в области автоматизации производства",
            icon: "Award",
            color: "blue",
          },
          {
            id: "2",
            title: "50+",
            description: "реализованных проектов в различной отрасли и сложности",
            icon: "Settings",
            color: "green",
          },
          {
            id: "3",
            title: "24/7",
            description: "техническая поддержка и сервисное обслуживание",
            icon: "Clock",
            color: "orange",
          },
        ],
        clients: [
          {
            id: "1",
            name: "КазМунайГаз",
            logoUrl: "",
          },
          {
            id: "2",
            name: "Тенгизшевройл",
            logoUrl: "",
          },
          {
            id: "3",
            name: "КазТрансОйл",
            logoUrl: "",
          },
          {
            id: "4",
            name: "АНПЗ",
            logoUrl: "",
          },
          {
            id: "5",
            name: "Павлодарский НХЗ",
            logoUrl: "",
          },
          {
            id: "6",
            name: "КазАзот",
            logoUrl: "",
          },
        ],
        ctaShop: {
          title: "Нужно оборудование для АСКУЭ и SCADA систем?",
          subtitle: "Вы сможете приобрести его в нашем магазине по цене ниже рыночной!",
          buttonText: "Подобрать оборудование",
          backgroundImage: "",
        },
        contacts: {
          phone1: "+7 (708) 170-87-02",
          phone2: "+7 (708) 888-63-84",
          phone3: "+7 (705) 876-00-02",
          email: "info@right-select.kz",
          address: "г. Алматы, ул. Толеби, зд. 302 Б, 3 этаж, 9 кабинет",
          mapIframe:
            '<div style="position:relative;overflow:hidden;"><a href="https://yandex.kz/maps/org/right_select/141406226452/?utm_medium=mapframe&utm_source=maps" style="color:#eee;font-size:12px;position:absolute;top:0px;">Right Select</a><a href="https://yandex.kz/maps/162/almaty/category/engineering/184107459/?utm_medium=mapframe&utm_source=maps" style="color:#eee;font-size:12px;position:absolute;top:14px;">Инжиниринг в Алматы</a><iframe src="https://yandex.kz/map-widget/v1/?from=mapframe&ll=76.847657%2C43.242739&mode=poi&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D141406226452&source=mapframe&utm_source=share&z=16" width="560" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe></div>',
        },
        cta: {
          title: "Нужна консультация по выбору услуг?",
          subtitle: "Свяжитесь с нами для получения консультации и коммерческого предложения",
          buttonText: "Получить консультацию",
          backgroundImage: "",
        },
        certificates: [],
      }
    }

    console.log("Homepage data from Supabase:", data)

    // Проверяем и исправляем структуру данных
    const homepageData: HomepageData = {
      hero: data.hero || {},
      about: data.about || {},
      advantages: data.advantages || [],
      clients: data.clients || [],
      ctaShop: data.cta_shop || {
        title: "Нужно оборудование для АСКУЭ и SCADA систем?",
        subtitle: "Вы сможете приобрести его в нашем магазине по цене ниже рыночной!",
        buttonText: "Подобрать оборудование",
        backgroundImage: "",
      },
      certificates: data.certificates || [],
      contacts: data.contacts || {},
      cta: data.cta || {},
    }

    console.log("Processed homepage data:", homepageData)
    console.log("ctaShop data:", homepageData.ctaShop)
    console.log("=== END GETTING HOMEPAGE DATA ===")
    return homepageData
  }

  async saveHomepage(data: HomepageData): Promise<void> {
    console.log("=== SAVING HOMEPAGE DATA TO SUPABASE ===")
    console.log("Data to save:", data)
    console.log("ctaShop data to save:", data.ctaShop)

    try {
      // Проверяем существующую запись
      const { data: existingData, error: fetchError } = await supabase.from("homepage").select("id").limit(1).single()

      if (fetchError && fetchError.code !== "PGRST116") {
        console.error("Error checking existing homepage data:", fetchError)
        throw fetchError
      }

      let result
      if (existingData) {
        // Обновляем существующую запись
        console.log("Updating existing homepage record with ID:", existingData.id)
        const { data: updateResult, error: updateError } = await supabase
          .from("homepage")
          .update({
            hero: data.hero,
            about: data.about,
            advantages: data.advantages,
            clients: data.clients,
            cta_shop: data.ctaShop,
            certificates: data.certificates,
            contacts: data.contacts,
            cta: data.cta,
            updated_at: new Date().toISOString(),
          })
          .eq("id", existingData.id)
          .select()

        if (updateError) {
          console.error("Error updating homepage:", updateError)
          throw updateError
        }
        result = updateResult
      } else {
        // Создаем новую запись
        console.log("Creating new homepage record")
        const { data: insertResult, error: insertError } = await supabase
          .from("homepage")
          .insert({
            hero: data.hero,
            about: data.about,
            advantages: data.advantages,
            clients: data.clients,
            cta_shop: data.ctaShop,
            certificates: data.certificates,
            contacts: data.contacts,
            cta: data.cta,
          })
          .select()

        if (insertError) {
          console.error("Error inserting homepage:", insertError)
          throw insertError
        }
        result = insertResult
      }

      console.log("Homepage data saved successfully to Supabase:", result)
    } catch (error) {
      console.error("Unexpected error saving homepage:", error)
      throw error
    }

    console.log("=== END SAVING HOMEPAGE DATA ===")
  }

  // Contacts data
  async getContacts(): Promise<ContactsData> {
    const { data, error } = await supabase.from("contacts").select("*").single()

    if (error) {
      console.error("Error fetching contacts:", error)
      // Возвращаем данные по умолчанию
      return {
        hero: {
          title: "Контакты",
          subtitle: "Свяжитесь с нами любым удобным способом",
          backgroundImage: "",
        },
        phone: "+7 (708) 170-87-02",
        email: "info@right-select.kz",
        address: "г. Алматы, ул. Толеби, зд. 302 Б, 3 этаж, 9 кабинет",
        whatsappUrl: "https://wa.me/77081708702",
        mapIframe:
          '<div style="position:relative;overflow:hidden;"><a href="https://yandex.kz/maps/org/right_select/141406226452/?utm_medium=mapframe&utm_source=maps" style="color:#eee;font-size:12px;position:absolute;top:0px;">Right Select</a><a href="https://yandex.kz/maps/162/almaty/category/engineering/184107459/?utm_medium=mapframe&utm_source=maps" style="color:#eee;font-size:12px;position:absolute;top:14px;">Инжиниринг в Алматы</a><iframe src="https://yandex.kz/map-widget/v1/?from=mapframe&ll=76.847657%2C43.242739&mode=poi&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D141406226452&source=mapframe&utm_source=share&z=16" width="560" height="400" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe></div>',
        workingHours: {
          weekdays: "9:00 - 18:00",
          saturday: "10:00 - 15:00",
          sunday: "выходной",
        },
      }
    }

    // Преобразуем данные из формата БД в формат интерфейса
    return {
      hero: data.hero || {
        title: "Контакты",
        subtitle: "Свяжитесь с нами любым удобным способом",
        backgroundImage: "",
      },
      phone: data.phone,
      email: data.email,
      address: data.address,
      whatsappUrl: data.whatsapp_url, // Преобразуем snake_case в camelCase
      mapIframe: data.map_iframe, // Преобразуем snake_case в camelCase
      workingHours: data.working_hours || {
        weekdays: "9:00 - 18:00",
        saturday: "10:00 - 15:00",
        sunday: "выходной",
      },
    }
  }

  async saveContacts(data: ContactsData): Promise<void> {
    try {
      // Проверяем существующую запись
      const { data: existingData, error: fetchError } = await supabase.from("contacts").select("id").limit(1).single()

      if (fetchError && fetchError.code !== "PGRST116") {
        console.error("Error checking existing contacts data:", fetchError)
        throw fetchError
      }

      let result
      if (existingData) {
        // Обновляем существующую запись
        console.log("Updating existing contacts record with ID:", existingData.id)
        const { data: updateResult, error: updateError } = await supabase
          .from("contacts")
          .update({
            hero: data.hero,
            phone: data.phone,
            email: data.email,
            address: data.address,
            whatsapp_url: data.whatsappUrl,
            map_iframe: data.mapIframe,
            working_hours: data.workingHours,
            updated_at: new Date().toISOString(),
          })
          .eq("id", existingData.id)
          .select()

        if (updateError) {
          console.error("Error updating contacts:", updateError)
          throw updateError
        }
        result = updateResult
      } else {
        // Создаем новую запись
        console.log("Creating new contacts record")
        const { data: insertResult, error: insertError } = await supabase
          .from("contacts")
          .insert({
            hero: data.hero,
            phone: data.phone,
            email: data.email,
            address: data.address,
            whatsapp_url: data.whatsappUrl,
            map_iframe: data.mapIframe,
            working_hours: data.workingHours,
          })
          .select()

        if (insertError) {
          console.error("Error inserting contacts:", insertError)
          throw insertError
        }
        result = insertResult
      }

      console.log("Contacts data saved successfully to Supabase:", result)
    } catch (error) {
      console.error("Unexpected error saving contacts:", error)
      throw error
    }
  }

  // About data
  async getAbout(): Promise<AboutData> {
    const { data, error } = await supabase.from("about").select("*").single()

    if (error) {
      console.error("Error fetching about:", error)
      console.log("Supabase error details:", error.message, error.details)
      // Возвращаем данные по умолчанию
      return {
        hero: {
          title: "О компании",
          subtitle: "Более 17 лет профессионального опыта в области промышленной автоматизации",
          backgroundImage: "",
        },
        companyInfo: {
          title: "ТОО «Right Select»",
          text1:
            "Компания ТОО «Right Select» предлагает решения в области распределения автоматизации производства в различных отраслях промышленности на основе оборудования и компонентов ведущих мировых производителей.",
          text2:
            "Мы специализируемся на внедрении и наладке систем АСКУЭ, SCADA и АСУТП, поставке контрольно-измерительных приборов, разработке автоматизированных систем управления технологическими процессами и систем противоаварийной защиты на нефтегазовых объектах.",
        },
        statistics: {
          stat1: {
            value: "17+",
            text: "лет успешной работы в области автоматизации производства",
          },
          stat2: {
            value: "50+",
            text: "реализованных проектов в различной отрасли и сложности",
          },
          stat3: {
            value: "24/7",
            text: "техническая поддержка и сервисное обслуживание",
          },
        },
        industrySolutions: {
          title: "Отраслевые решения",
          text1:
            "Мы предоставляем комплексные решения для различных отраслей промышленности: нефтегазовая отрасль, химическая промышленность, энергетика, металлургия, пищевая промышленность и многие другие.",
          text2:
            "Каждый проект мы рассматриваем индивидуально, учитывая специфику производства и требования заказчика. Наши специалисты готовы предложить оптимальное решение для любой задачи автоматизации.",
        },
        professionalTeam: {
          title: "Профессиональная команда",
          text1:
            "В нашей команде работают инженеры с высшим техническим образованием и многолетним опытом работы в области автоматизации. Мы постоянно повышаем квалификацию наших специалистов, следим за новейшими технологиями и тенденциями в отрасли.",
          text2:
            "Наши сотрудники имеют сертификаты от ведущих производителей оборудования, что гарантирует высокое качество предоставляемых услуг и технической поддержки.",
        },
      }
    }

    // Убеждаемся, что все поля существуют
    const aboutData: AboutData = {
      hero: {
        title: data?.hero?.title || "О компании",
        subtitle: data?.hero?.subtitle || "Более 17 лет профессионального опыта в области промышленной автоматизации",
        backgroundImage: data?.hero?.backgroundImage || "",
      },
      companyInfo: {
        title: data?.companyInfo?.title || data?.company_info?.title || "ТОО «Right Select»",
        text1: data?.companyInfo?.text1 || data?.company_info?.text1 || "",
        text2: data?.companyInfo?.text2 || data?.company_info?.text2 || "",
      },
      statistics: {
        stat1: {
          value: data?.statistics?.stat1?.value || "17+",
          text: data?.statistics?.stat1?.text || "лет успешной работы в области автоматизации производства",
        },
        stat2: {
          value: data?.statistics?.stat2?.value || "50+",
          text: data?.statistics?.stat2?.text || "реализованных проектов в различной отрасли и сложности",
        },
        stat3: {
          value: data?.statistics?.stat3?.value || "24/7",
          text: data?.statistics?.stat3?.text || "техническая поддержка и сервисное обслуживание",
        },
      },
      industrySolutions: {
        title: data?.industrySolutions?.title || data?.industry_solutions?.title || "Отраслевые решения",
        text1: data?.industrySolutions?.text1 || data?.industry_solutions?.text1 || "",
        text2: data?.industrySolutions?.text2 || data?.industry_solutions?.text2 || "",
      },
      professionalTeam: {
        title: data?.professionalTeam?.title || data?.professional_team?.title || "Профессиональная команда",
        text1: data?.professionalTeam?.text1 || data?.professional_team?.text1 || "",
        text2: data?.professionalTeam?.text2 || data?.professional_team?.text2 || "",
      },
    }

    return aboutData
  }

  async saveAbout(data: AboutData): Promise<void> {
    try {
      // Проверяем существующую запись
      const { data: existingData, error: fetchError } = await supabase.from("about").select("id").limit(1).single()

      if (fetchError && fetchError.code !== "PGRST116") {
        console.error("Error checking existing about data:", fetchError)
        throw fetchError
      }

      let result
      if (existingData) {
        // Обновляем существующую запись
        console.log("Updating existing about record with ID:", existingData.id)
        const { data: updateResult, error: updateError } = await supabase
          .from("about")
          .update({
            hero: data.hero,
            company_info: data.companyInfo,
            statistics: data.statistics,
            industry_solutions: data.industrySolutions,
            professional_team: data.professionalTeam,
            updated_at: new Date().toISOString(),
          })
          .eq("id", existingData.id)
          .select()

        if (updateError) {
          console.error("Error updating about:", updateError)
          throw updateError
        }
        result = updateResult
      } else {
        // Создаем новую запись
        console.log("Creating new about record")
        const { data: insertResult, error: insertError } = await supabase
          .from("about")
          .insert({
            hero: data.hero,
            company_info: data.companyInfo,
            statistics: data.statistics,
            industry_solutions: data.industrySolutions,
            professional_team: data.professionalTeam,
          })
          .select()

        if (insertError) {
          console.error("Error inserting about:", insertError)
          throw insertError
        }
        result = insertResult
      }

      console.log("About data saved successfully to Supabase:", result)
    } catch (error) {
      console.error("Unexpected error saving about:", error)
      throw error
    }
  }

  // Services data
  async getServices(): Promise<ServicesData> {
    console.log("=== GETTING SERVICES DATA FROM SUPABASE ===")

    try {
      // Получаем данные hero секции
      const { data: servicesData, error: servicesError } = await supabase.from("services_data").select("*").limit(1)

      // Получаем список услуг
      const { data: services, error: servicesListError } = await supabase
        .from("services")
        .select("*")
        .order("created_at", { ascending: false })

      console.log("Services data query result:", { servicesData, servicesError })
      console.log("Services list query result:", { services, servicesListError })

      if (servicesError && servicesError.code !== "PGRST116") {
        console.error("Error fetching services data:", servicesError)
      }

      if (servicesListError) {
        console.error("Error fetching services list:", servicesListError)
      }

      // Используем первую запись из services_data или данные по умолчанию
      const heroData = servicesData && servicesData.length > 0 ? servicesData[0].hero : null

      const result: ServicesData = {
        hero: heroData || {
          title: "Заявка на услуги",
          subtitle:
            "Оставьте заявку на интересующую вас услугу, и наш специалист свяжется с вами для обсуждения деталей проекта",
          backgroundImage: "",
        },
        services: services || [
          {
            id: "1",
            value: "analysis",
            label: "Анализ и диагностика объекта автоматизации",
            description: "Комплексный анализ требований и диагностика объекта для максимальной эффективности АСУ",
          },
          {
            id: "2",
            value: "concept",
            label: "Разработка концепции и подбор оборудования",
            description: "Разработка оптимального варианта концепции АСУ и профессиональный подбор оборудования",
          },
          {
            id: "3",
            value: "consulting",
            label: "Консультации и проектирование АСУ ТП",
            description: "Предоставление консультаций и разработка проектно-сметной документации",
          },
          {
            id: "4",
            value: "software",
            label: "Разработка программного обеспечения",
            description: "Создание программ для стабилизации процессов и диагностики оборудования",
          },
          {
            id: "5",
            value: "installation",
            label: "Монтаж и пуско-наладочные работы",
            description: "Выполнение монтажных работ, пуско-наладки и проведение испытаний АСУ",
          },
          {
            id: "6",
            value: "training",
            label: "Обучение персонала и сервисное обслуживание",
            description: "Подготовка персонала и предоставление полного сервисного обслуживания",
          },
        ],
      }

      console.log("Final services result:", result)
      console.log("=== END GETTING SERVICES DATA ===")
      return result
    } catch (error) {
      console.error("Unexpected error fetching services:", error)
      console.log("=== END GETTING SERVICES DATA (ERROR) ===")

      // Возвращаем данные по умолчанию в случае ошибки
      return {
        hero: {
          title: "Заявка на услуги",
          subtitle:
            "Оставьте заявку на интересующую вас услугу, и наш специалист свяжется с вами для обсуждения деталей проекта",
          backgroundImage: "",
        },
        services: [
          {
            id: "1",
            value: "analysis",
            label: "Анализ и диагностика объекта автоматизации",
            description: "Комплексный анализ требований и диагностика объекта для максимальной эффективности АСУ",
          },
          {
            id: "2",
            value: "concept",
            label: "Разработка концепции и подбор оборудования",
            description: "Разработка оптимального варианта концепции АСУ и профессиональный подбор оборудования",
          },
          {
            id: "3",
            value: "consulting",
            label: "Консультации и проектирование АСУ ТП",
            description: "Предоставление консультаций и разработка проектно-сметной документации",
          },
          {
            id: "4",
            value: "software",
            label: "Разработка программного обеспечения",
            description: "Создание программ для стабилизации процессов и диагностики оборудования",
          },
          {
            id: "5",
            value: "installation",
            label: "Монтаж и пуско-наладочные работы",
            description: "Выполнение монтажных работ, пуско-наладки и проведение испытаний АСУ",
          },
          {
            id: "6",
            value: "training",
            label: "Обучение персонала и сервисное обслуживание",
            description: "Подготовка персонала и предоставление полного сервисного обслуживания",
          },
        ],
      }
    }
  }

  async saveServices(data: ServicesData): Promise<void> {
    console.log("=== SAVING SERVICES DATA TO SUPABASE ===")
    console.log("Data to save:", data)

    try {
      // Сохраняем hero данные
      const { data: existingServicesData, error: fetchError } = await supabase
        .from("services_data")
        .select("id")
        .limit(1)

      console.log("Existing services data:", existingServicesData)

      if (fetchError && fetchError.code !== "PGRST116") {
        console.error("Error checking existing services data:", fetchError)
        throw fetchError
      }

      // Сохраняем или обновляем hero данные
      if (existingServicesData && existingServicesData.length > 0) {
        const { error: updateError } = await supabase
          .from("services_data")
          .update({
            hero: data.hero,
            updated_at: new Date().toISOString(),
          })
          .eq("id", existingServicesData[0].id)

        if (updateError) {
          console.error("Error updating services hero:", updateError)
          throw updateError
        }
        console.log("Services hero data updated successfully")
      } else {
        const { error: insertError } = await supabase.from("services_data").insert({ hero: data.hero })

        if (insertError) {
          console.error("Error inserting services hero:", insertError)
          throw insertError
        }
        console.log("Services hero data inserted successfully")
      }

      // Сохраняем список услуг - сначала удаляем все существующие
      const { error: deleteError } = await supabase
        .from("services")
        .delete()
        .neq("id", "00000000-0000-0000-0000-000000000000")

      if (deleteError) {
        console.error("Error deleting existing services:", deleteError)
        throw deleteError
      }
      console.log("Existing services deleted successfully")

      // Затем вставляем новые услуги
      if (data.services.length > 0) {
        // Генерируем UUID для каждой услуги, если ID не является валидным UUID
        const servicesWithValidIds = data.services.map((service) => ({
          ...service,
          id: service.id.match(/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i)
            ? service.id
            : crypto.randomUUID(),
        }))

        console.log("Services with valid IDs:", servicesWithValidIds)

        const { error: insertError } = await supabase.from("services").insert(servicesWithValidIds)

        if (insertError) {
          console.error("Error inserting services:", insertError)
          throw insertError
        }
        console.log("Services inserted successfully")
      }

      console.log("=== SERVICES DATA SAVED SUCCESSFULLY ===")
    } catch (error) {
      console.error("Unexpected error saving services:", error)
      throw error
    }
  }

  // Shop data
  async getShop(): Promise<ShopData> {
    const { data, error } = await supabase.from("shop").select("*").single()

    if (error) {
      console.error("Error fetching shop:", error)
      // Возвращаем данные по умолчанию
      return {
        hero: {
          title: "Каталог оборудования",
          subtitle: "Широкий ассортимент промышленного оборудования от ведущих производителей",
          backgroundImage: "",
        },
      }
    }

    return data
  }

  async saveShop(data: ShopData): Promise<void> {
    const { error } = await supabase.from("shop").upsert(data, { onConflict: "id" })

    if (error) {
      console.error("Error saving shop:", error)
    }
  }

  // News data
  async getNews(): Promise<NewsArticle[]> {
    console.log("=== GETTING NEWS FROM SUPABASE ===")

    const { data, error } = await supabase.from("news").select("*").order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching news:", error)
      return []
    }

    console.log("Raw news data from Supabase:", data)

    // Преобразуем данные из формата БД в формат интерфейса
    const newsArticles = (data || []).map(this.mapNewsFromDB)

    console.log("Processed news articles:", newsArticles)
    console.log("=== END GETTING NEWS ===")

    return newsArticles
  }

  async saveNews(news: NewsArticle[]): Promise<void> {
    const { error: deleteError } = await supabase
      .from("news")
      .delete()
      .neq("id", "00000000-0000-0000-0000-000000000000")

    if (deleteError) {
      console.error("Error deleting news:", deleteError)
      return
    }

    if (news.length > 0) {
      // Преобразуем данные в формат БД
      const cleanNews = news.map(this.cleanNewsData)

      const { error: insertError } = await supabase.from("news").insert(cleanNews)

      if (insertError) {
        console.error("Error inserting news:", insertError)
      }
    }
  }

  async createNewsArticle(newsData: Omit<NewsArticle, "id" | "created_at" | "updated_at">): Promise<NewsArticle> {
    console.log("=== CREATING NEWS ARTICLE ===")
    console.log("News data to create:", newsData)

    // Очищаем и преобразуем данные для БД
    const cleanNewsData = this.cleanNewsData(newsData)
    console.log("Clean news data for DB:", cleanNewsData)

    const { data, error } = await supabase.from("news").insert(cleanNewsData).select().single()

    if (error) {
      console.error("Error creating news article:", error)
      throw error
    }

    console.log("Created news article in DB:", data)

    // Преобразуем обратно в формат интерфейса
    const result = this.mapNewsFromDB(data)
    console.log("Mapped result:", result)
    console.log("=== END CREATING NEWS ARTICLE ===")

    return result
  }

  async updateNewsArticle(id: string, updates: Partial<NewsArticle>): Promise<boolean> {
    console.log("=== UPDATING NEWS ARTICLE ===")
    console.log("Article ID:", id)
    console.log("Updates:", updates)

    // Очищаем и преобразуем данные для БД
    const cleanUpdates = this.cleanNewsData(updates)
    console.log("Clean updates for DB:", cleanUpdates)

    const { error } = await supabase.from("news").update(cleanUpdates).eq("id", id)

    if (error) {
      console.error("Error updating news article:", error)
      return false
    }

    console.log("News article updated successfully")
    console.log("=== END UPDATING NEWS ARTICLE ===")
    return true
  }

  async deleteNewsArticle(id: string): Promise<boolean> {
    const { error } = await supabase.from("news").delete().eq("id", id)

    if (error) {
      console.error("Error deleting news article:", error)
      return false
    }

    return true
  }

  // Get news articles for homepage (only published and show_on_homepage = true)
  async getHomepageNews(): Promise<NewsArticle[]> {
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .eq("published", true)
      .eq("show_on_homepage", true)
      .order("created_at", { ascending: false })
      .limit(3)

    if (error) {
      console.error("Error fetching homepage news:", error)
      return []
    }

    // Преобразуем данные из формата БД в формат интерфейса
    return (data || []).map(this.mapNewsFromDB)
  }

  // Blog data
  async getBlog(): Promise<BlogData> {
    const { data, error } = await supabase.from("blog").select("*").single()

    if (error) {
      console.error("Error fetching blog:", error)
      // Возвращаем данные по умолчанию
      return {
        hero: {
          title: "Новости и статьи",
          subtitle: "Актуальная информация о деятельности компании и отрасли",
          backgroundImage: "",
        },
      }
    }

    return data
  }

  async saveBlog(data: BlogData): Promise<void> {
    const { error } = await supabase.from("blog").upsert(data, { onConflict: "id" })

    if (error) {
      console.error("Error saving blog:", error)
    }
  }

  // Projects data
  async getProjects(): Promise<Project[]> {
    console.log("=== GETTING PROJECTS FROM SUPABASE ===")

    const { data, error } = await supabase.from("projects").select("*").order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching projects:", error)
      return []
    }

    console.log("Raw projects data from Supabase:", data)

    // Преобразуем данные из формата БД в формат интерфейса
    const projects = (data || []).map(this.mapProjectFromDB)

    console.log("Processed projects:", projects)
    console.log("=== END GETTING PROJECTS ===")

    return projects
  }

  async saveProjects(projects: Project[]): Promise<void> {
    const { error: deleteError } = await supabase
      .from("projects")
      .delete()
      .neq("id", "00000000-0000-0000-0000-000000000000")

    if (deleteError) {
      console.error("Error deleting projects:", deleteError)
      return
    }

    if (projects.length > 0) {
      // Преобразуем данные в формат БД
      const cleanProjects = projects.map(this.cleanProjectData)

      const { error: insertError } = await supabase.from("projects").insert(cleanProjects)

      if (insertError) {
        console.error("Error inserting projects:", insertError)
      }
    }
  }

  async createProject(projectData: Omit<Project, "id" | "created_at" | "updated_at">): Promise<Project> {
    console.log("=== CREATING PROJECT ===")
    console.log("Project data to create:", projectData)

    // Очищаем и преобразуем данные для БД
    const cleanProjectData = this.cleanProjectData(projectData)
    console.log("Clean project data for DB:", cleanProjectData)

    const { data, error } = await supabase.from("projects").insert(cleanProjectData).select().single()

    if (error) {
      console.error("Error creating project:", error)
      throw error
    }

    console.log("Created project in DB:", data)

    // Преобразуем обратно в формат интерфейса
    const result = this.mapProjectFromDB(data)
    console.log("Mapped result:", result)
    console.log("=== END CREATING PROJECT ===")

    return result
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<boolean> {
    console.log("=== UPDATING PROJECT ===")
    console.log("Project ID:", id)
    console.log("Updates:", updates)

    // Очищаем и преобразуем данные для БД
    const cleanUpdates = this.cleanProjectData(updates)
    console.log("Clean updates for DB:", cleanUpdates)

    const { error } = await supabase.from("projects").update(cleanUpdates).eq("id", id)

    if (error) {
      console.error("Error updating project:", error)
      return false
    }

    console.log("Project updated successfully")
    console.log("=== END UPDATING PROJECT ===")
    return true
  }

  async deleteProject(id: string): Promise<boolean> {
    const { error } = await supabase.from("projects").delete().eq("id", id)

    if (error) {
      console.error("Error deleting project:", error)
      return false
    }

    return true
  }

  // Get projects for homepage (only published and show_on_homepage = true)
  async getHomepageProjects(): Promise<Project[]> {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("published", true)
      .eq("show_on_homepage", true)
      .order("created_at", { ascending: false })
      .limit(3)

    if (error) {
      console.error("Error fetching homepage projects:", error)
      return []
    }

    // Преобразуем данные из формата БД в формат интерфейса
    return (data || []).map(this.mapProjectFromDB)
  }

  // Projects page data
  async getProjectsPage(): Promise<ProjectsData> {
    const { data, error } = await supabase.from("projects_page").select("*").single()

    if (error) {
      console.error("Error fetching projects page:", error)
      // Возвращаем данные по умолчанию
      return {
        hero: {
          title: "Наши проекты",
          subtitle: "Успешно реализованные проекты в области промышленной автоматизации",
          backgroundImage: "",
        },
      }
    }

    return data
  }

  async saveProjectsPage(data: ProjectsData): Promise<void> {
    const { error } = await supabase.from("projects_page").upsert(data, { onConflict: "id" })

    if (error) {
      console.error("Error saving projects page:", error)
    }
  }
}

export const supabaseService = new SupabaseService()

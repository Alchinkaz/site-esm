"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckCircle, ChevronDown, ExternalLink } from "lucide-react"
import Link from "next/link"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { supabaseService, type Service, type ContactsData } from "@/lib/supabase-service"

// WhatsApp Icon Component
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z" />
  </svg>
)

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [contactsData, setContactsData] = useState<ContactsData | null>(null)
  const [heroData, setHeroData] = useState({
    title: "Заявка на услуги",
    subtitle:
      "Оставьте заявку на интересующую вас услугу, и наш специалист свяжется с вами для обсуждения деталей проекта",
    backgroundImage: "",
  })

  const [formData, setFormData] = useState({
    service: "",
    name: "",
    company: "",
    phone: "",
    email: "",
    description: "",
    budget: "",
    timeline: "",
    agreement: false,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isServiceDropdownOpen, setIsServiceDropdownOpen] = useState(false)

  // Загружаем данные услуг и контактов при монтировании компонента
  useEffect(() => {
    const loadData = async () => {
    try {
        const servicesData = await supabaseService.getServices()
        const contactsResult = await supabaseService.getContacts()
      setServices(servicesData.services)
      setContactsData(contactsResult)
      setHeroData({
        title: servicesData.hero.title,
        subtitle: servicesData.hero.subtitle,
        backgroundImage: servicesData.hero.backgroundImage || "",
      })
    } catch (error) {
      console.error("Error loading services:", error)
      // Fallback данные если что-то пошло не так
      setServices([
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
      ])
    }
    }

    loadData()
  }, [])

  const budgetRanges = [
    { value: "under-1m", label: "До 1 млн тенге" },
    { value: "1m-5m", label: "1-5 млн тенге" },
    { value: "5m-10m", label: "5-10 млн тенге" },
    { value: "10m-50m", label: "10-50 млн тенге" },
    { value: "over-50m", label: "Свыше 50 млн тенге" },
    { value: "discuss", label: "Обсудим индивидуально" },
  ]

  const timelineOptions = [
    { value: "urgent", label: "Срочно (до 1 месяца)" },
    { value: "1-3months", label: "1-3 месяца" },
    { value: "3-6months", label: "3-6 месяцев" },
    { value: "6-12months", label: "6-12 месяцев" },
    { value: "over-year", label: "Более года" },
    { value: "flexible", label: "Гибкие сроки" },
  ]

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleServiceSelect = (service: Service) => {
    handleInputChange("service", service.value)
    setIsServiceDropdownOpen(false)
  }

  const handleWhatsAppClick = () => {
    const whatsappUrl = contactsData?.whatsappUrl || "https://wa.me/77081708702"
    const message = encodeURIComponent("Здравствуйте! Я отправил заявку на услуги через ваш сайт.")
    window.open(`${whatsappUrl}?text=${message}`, "_blank")
  }

  const handleClose = () => {
    setIsSubmitted(false) // Close the dialog
    setFormData({
      // Reset form data
      service: "",
      name: "",
      company: "",
      phone: "",
      email: "",
      description: "",
      budget: "",
      timeline: "",
      agreement: false,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/services", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (response.ok) {
        setIsSubmitted(true) // Open the dialog on success
      } else {
        console.error("Error submitting form:", result.error)
        alert("Произошла ошибка при отправке заявки. Попробуйте еще раз.")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("Произошла ошибка при отправке заявки. Попробуйте еще раз.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const isFormValid = formData.service && formData.name && formData.phone && formData.agreement

  const selectedService = services.find((s) => s.value === formData.service)

  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Spacer для компенсации fixed навбара */}
        <div className="h-20"></div>

        {/* Hero Section */}
        <section
          className="relative text-white py-24"
          style={{
            backgroundImage: heroData.backgroundImage
              ? `linear-gradient(rgba(17, 24, 38, 0.8), rgba(17, 24, 38, 0.6)), url(${heroData.backgroundImage})`
              : "linear-gradient(135deg, #111826 0%, #374151 50%, #374151 100%)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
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
                <span className="text-white">Услуги</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">{heroData.title}</h1>
              <p className="text-xl text-gray-200 leading-relaxed">{heroData.subtitle}</p>
            </div>
          </div>
        </section>

        {/* Main Form Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <Card className="border border-gray-300">
              <CardHeader>
                <CardTitle className="text-2xl">Оставить заявку</CardTitle>
                <CardDescription>Заполните форму ниже, и мы свяжемся с вами в течение рабочего дня</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Service Selection - Custom Dropdown */}
                  <div className="space-y-2">
                    <Label htmlFor="service" className="text-sm font-medium">
                      Выберите услугу <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <button
                        type="button"
                        className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        onClick={() => setIsServiceDropdownOpen(!isServiceDropdownOpen)}
                      >
                        <span className={selectedService ? "text-foreground" : "text-muted-foreground"}>
                          {selectedService ? selectedService.label : "Выберите интересующую услугу"}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 opacity-50 transition-transform ${isServiceDropdownOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      {isServiceDropdownOpen && (
                        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-96 overflow-auto">
                          {services.map((service) => (
                            <button
                              key={service.id}
                              type="button"
                              className="w-full px-3 py-3 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none border-b border-gray-100 last:border-b-0"
                              onClick={() => handleServiceSelect(service)}
                            >
                              <div className="font-medium text-sm text-gray-900">{service.label}</div>
                              <div className="text-xs text-gray-500 mt-1">{service.description}</div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium">
                        Ваше имя <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Введите ваше имя"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-sm font-medium">
                        Компания
                      </Label>
                      <Input
                        id="company"
                        type="text"
                        placeholder="Название компании"
                        value={formData.company}
                        onChange={(e) => handleInputChange("company", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-medium">
                        Телефон <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+7 (___) ___-__-__"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-sm font-medium">
                      Описание проекта
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Расскажите подробнее о вашем проекте, требованиях и задачах..."
                      rows={4}
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="budget" className="text-sm font-medium">
                        Предполагаемый бюджет
                      </Label>
                      <Select value={formData.budget} onValueChange={(value) => handleInputChange("budget", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите диапазон бюджета" />
                        </SelectTrigger>
                        <SelectContent>
                          {budgetRanges.map((range) => (
                            <SelectItem key={range.value} value={range.value}>
                              {range.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="timeline" className="text-sm font-medium">
                        Желаемые сроки
                      </Label>
                      <Select value={formData.timeline} onValueChange={(value) => handleInputChange("timeline", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите временные рамки" />
                        </SelectTrigger>
                        <SelectContent>
                          {timelineOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Agreement */}
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="agreement"
                      checked={formData.agreement}
                      onCheckedChange={(checked) => handleInputChange("agreement", checked as boolean)}
                      required
                    />
                    <Label htmlFor="agreement" className="text-sm text-gray-600 leading-relaxed">
                      Я согласен на обработку персональных данных и получение коммерческих предложений{" "}
                      <span className="text-red-500">*</span>
                    </Label>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full bg-[#111826] hover:bg-gray-800 text-white py-3"
                    disabled={!isFormValid || isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Отправляем заявку...
                      </div>
                    ) : (
                      "Отправить заявку"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>

      {/* Success Dialog */}
      <Dialog open={isSubmitted} onOpenChange={setIsSubmitted}>
        <DialogContent className="sm:max-w-[425px] p-6">
          <div className="text-center space-y-4 sm:space-y-6 py-2 sm:py-4 px-2">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-green-900">Заявка отправлена!</h3>
              <p className="text-sm text-muted-foreground px-2">
                Ваша заявка принята в обработку. Мы свяжемся с вами в ближайшее время для уточнения деталей и расчета
                стоимости.
              </p>
            </div>

            <div className="space-y-3 px-2">
              <Button onClick={handleWhatsAppClick} className="w-full bg-green-600 hover:bg-green-700 h-11 sm:h-10">
                <WhatsAppIcon className="h-4 w-4 mr-2" />
                Написать в WhatsApp
                <ExternalLink className="h-4 w-4 ml-2" />
              </Button>

              <Button onClick={handleClose} variant="outline" className="w-full bg-transparent h-11 sm:h-10">
                Закрыть
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, Eye, Package, ShoppingCart } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { Order } from "@/lib/supabase-service"

interface OrdersManagementProps {
  orders: Order[]
  onUpdateOrderStatus: (orderId: string, status: Order["status"]) => void
  onDeleteOrder: (orderId: string) => void
  formatDate: (dateString: string) => string
}

export function OrdersManagement({ orders, onUpdateOrderStatus, onDeleteOrder, formatDate }: OrdersManagementProps) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const getStatusBadge = (status: Order["status"]) => {
    switch (status) {
      case "new":
        return <Badge variant="secondary">Новая</Badge>
      case "processing":
        return (
          <Badge variant="default" className="bg-blue-600">
            Обрабатывается
          </Badge>
        )
      case "completed":
        return (
          <Badge variant="default" className="bg-green-600">
            Завершена
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getProductTypeLabel = (type: string) => {
    switch (type) {
      case "production":
        return "Товар"
      case "service":
        return "Услуга"
      default:
        return "Неизвестно"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Управление заявками</h1>
          <p className="text-muted-foreground">Просматривайте и управляйте заявками клиентов</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ShoppingCart className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-xl">Заявки</CardTitle>
              <p className="text-sm text-muted-foreground">{orders.length} заявок</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Заявок пока нет</p>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold">{order.productName}</h3>
                        {getStatusBadge(order.status)}
                        <Badge variant="outline" className="text-xs">
                          {getProductTypeLabel(order.productType || "production")}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-muted-foreground">
                        <div>
                          <span className="font-medium">Контакт:</span>
                          <p>{order.contact}</p>
                        </div>
                        <div>
                          <span className="font-medium">Город:</span>
                          <p>{order.city}</p>
                        </div>
                        <div>
                          <span className="font-medium">Количество:</span>
                          <p>{order.quantity}</p>
                        </div>
                        <div>
                          <span className="font-medium">Дата:</span>
                          <p>{formatDate(order.createdAt)}</p>
                        </div>
                      </div>

                      {order.productDescription && (
                        <div className="mt-2">
                          <span className="font-medium text-sm">Описание:</span>
                          <p className="text-sm text-muted-foreground line-clamp-2">{order.productDescription}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <Select
                        value={order.status}
                        onValueChange={(value: Order["status"]) => onUpdateOrderStatus(order.id, value)}
                      >
                        <SelectTrigger className="w-40">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">Новая</SelectItem>
                          <SelectItem value="processing">Обрабатывается</SelectItem>
                          <SelectItem value="completed">Завершена</SelectItem>
                        </SelectContent>
                      </Select>

                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Детали заявки</DialogTitle>
                            <DialogDescription>Подробная информация о заявке</DialogDescription>
                          </DialogHeader>
                          {selectedOrder && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="font-semibold mb-2">Информация о товаре/услуге</h4>
                                  <div className="space-y-2 text-sm">
                                    <div>
                                      <span className="font-medium">Название:</span>
                                      <p>{selectedOrder.productName}</p>
                                    </div>
                                    <div>
                                      <span className="font-medium">Тип:</span>
                                      <p>{getProductTypeLabel(selectedOrder.productType || "production")}</p>
                                    </div>
                                    {selectedOrder.productCategory && (
                                      <div>
                                        <span className="font-medium">Категория:</span>
                                        <p>{selectedOrder.productCategory}</p>
                                      </div>
                                    )}
                                    {selectedOrder.productBrand && (
                                      <div>
                                        <span className="font-medium">Бренд:</span>
                                        <p>{selectedOrder.productBrand}</p>
                                      </div>
                                    )}
                                    <div>
                                      <span className="font-medium">Количество:</span>
                                      <p>{selectedOrder.quantity}</p>
                                    </div>
                                  </div>
                                </div>

                                <div>
                                  <h4 className="font-semibold mb-2">Контактная информация</h4>
                                  <div className="space-y-2 text-sm">
                                    <div>
                                      <span className="font-medium">Контакт:</span>
                                      <p>{selectedOrder.contact}</p>
                                    </div>
                                    <div>
                                      <span className="font-medium">Город:</span>
                                      <p>{selectedOrder.city}</p>
                                    </div>
                                    <div>
                                      <span className="font-medium">Статус:</span>
                                      <div className="mt-1">{getStatusBadge(selectedOrder.status)}</div>
                                    </div>
                                    <div>
                                      <span className="font-medium">Дата создания:</span>
                                      <p>{formatDate(selectedOrder.createdAt)}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {selectedOrder.productDescription && (
                                <div>
                                  <h4 className="font-semibold mb-2">Описание</h4>
                                  <p className="text-sm text-muted-foreground">{selectedOrder.productDescription}</p>
                                </div>
                              )}

                              {selectedOrder.productImage && (
                                <div>
                                  <h4 className="font-semibold mb-2">Изображение</h4>
                                  <div className="w-32 h-32 border rounded-lg overflow-hidden">
                                    <img
                                      src={selectedOrder.productImage || "/placeholder.svg"}
                                      alt={selectedOrder.productName}
                                      className="w-full h-full object-cover"
                                      onError={(e) => {
                                        const target = e.target as HTMLImageElement
                                        target.style.display = "none"
                                        target.nextElementSibling?.classList.remove("hidden")
                                      }}
                                    />
                                    <div className="w-full h-full flex items-center justify-center bg-gray-100 hidden">
                                      <Package className="h-8 w-8 text-gray-400" />
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>

                      <Button
                        onClick={() => onDeleteOrder(order.id)}
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

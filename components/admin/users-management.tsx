"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit3, Trash2 } from "lucide-react"
import type { User } from "@/lib/supabase-service"

interface UsersManagementProps {
  users: User[]
  currentUser: User
  onAddUser: (userData: any) => void
  onEditUser: (user: User) => void
  onSaveUser: (user: User) => void
  onDeleteUser: (userId: string) => void
  formatDate: (dateString: string) => string
}

export function UsersManagement({
  users,
  currentUser,
  onAddUser,
  onEditUser,
  onSaveUser,
  onDeleteUser,
  formatDate,
}: UsersManagementProps) {
  const router = useRouter()
  const [showAddUser, setShowAddUser] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [newUser, setNewUser] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    role: "admin" as const,
    permissions: {
      homepage: false,
      products: false,
      contacts: false,
      about: false,
      services: false,
    },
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

  const handleAddUser = () => {
    if (newUser.username && newUser.password && newUser.password === newUser.confirmPassword) {
      onAddUser(newUser)
      setNewUser({
        username: "",
        password: "",
        confirmPassword: "",
        role: "admin",
        permissions: {
          homepage: false,
          products: false,
          contacts: false,
          about: false,
          services: false,
        },
      })
      setShowAddUser(false)
    } else {
      if (!newUser.username) {
        alert("Введите имя пользователя!")
      } else if (!newUser.password) {
        alert("Введите пароль!")
      } else if (newUser.password !== newUser.confirmPassword) {
        alert("Пароли не совпадают!")
      }
    }
  }

  const handleEditUser = (user: User) => {
    setEditingUser({ ...user })
    onEditUser(user)
  }

  const handleSaveUser = () => {
    if (editingUser) {
      onSaveUser(editingUser)
      setEditingUser(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Управление пользователями</h1>
          <p className="text-muted-foreground">Управляйте пользователями и их правами доступа</p>
        </div>
        <Button onClick={() => setShowAddUser(true)} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Добавить пользователя
        </Button>
      </div>

      {/* Список пользователей */}
      <Card>
        <CardHeader>
          <CardTitle>Пользователи системы</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {users.map((user) => (
              <div key={user.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-blue-100 text-blue-600">
                        {user.username.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{user.username}</h3>
                      <p className="text-sm text-muted-foreground">
                        {user.role === "superadmin" ? "Супер-администратор" : "Администратор"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Создан: {formatDate(user.created_at)}
                        {user.last_login && ` • Последний вход: ${formatDate(user.last_login)}`}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={() => handleEditUser(user)} size="sm" variant="outline">
                      <Edit3 className="h-4 w-4 mr-2" />
                      Редактировать
                    </Button>
                    {currentUser?.id !== user.id && (
                      <Button
                        onClick={() => onDeleteUser(user.id)}
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {Object.entries(user.permissions).map(([permission, hasAccess]) => (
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
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Форма добавления пользователя */}
      {showAddUser && (
        <Card>
          <CardHeader>
            <CardTitle>Добавить нового пользователя</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Имя пользователя</Label>
                <Input
                  value={newUser.username}
                  onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                  placeholder="Введите имя пользователя"
                />
              </div>
              <div>
                <Label>Роль</Label>
                <Select
                  value={newUser.role}
                  onValueChange={(value: "admin" | "superadmin") => setNewUser({ ...newUser, role: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Администратор</SelectItem>
                    <SelectItem value="superadmin">Супер-администратор</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Пароль</Label>
                <Input
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  placeholder="Введите пароль"
                />
              </div>
              <div>
                <Label>Подтвердите пароль</Label>
                <Input
                  type="password"
                  value={newUser.confirmPassword}
                  onChange={(e) => setNewUser({ ...newUser, confirmPassword: e.target.value })}
                  placeholder="Подтвердите пароль"
                />
              </div>
            </div>
            {newUser.role === "admin" && (
              <div>
                <Label className="text-base font-medium">Права доступа</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-2">
                  {Object.entries(newUser.permissions).map(([permission, hasAccess]) => (
                    <div key={permission} className="flex items-center space-x-2">
                      <Switch
                        checked={hasAccess}
                        onCheckedChange={(checked) =>
                          setNewUser({
                            ...newUser,
                            permissions: { ...newUser.permissions, [permission]: checked },
                          })
                        }
                      />
                      <Label className="text-sm">{permission}</Label>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="flex gap-2">
              <Button onClick={handleAddUser} className="bg-blue-600 hover:bg-blue-700">
                Создать пользователя
              </Button>
              <Button onClick={() => setShowAddUser(false)} variant="outline">
                Отмена
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Форма редактирования пользователя */}
      {editingUser && (
        <Card>
          <CardHeader>
            <CardTitle>Редактировать пользователя</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Имя пользователя</Label>
                <Input
                  value={editingUser.username}
                  onChange={(e) => setEditingUser({ ...editingUser, username: e.target.value })}
                />
              </div>
              <div>
                <Label>Роль</Label>
                <Select
                  value={editingUser.role}
                  onValueChange={(value: "admin" | "superadmin") => setEditingUser({ ...editingUser, role: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Администратор</SelectItem>
                    <SelectItem value="superadmin">Супер-администратор</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            {editingUser.role === "admin" && (
              <div>
                <Label className="text-base font-medium">Права доступа</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-2">
                  {Object.entries(editingUser.permissions).map(([permission, hasAccess]) => (
                    <div key={permission} className="flex items-center space-x-2">
                      <Switch
                        checked={hasAccess}
                        onCheckedChange={(checked) =>
                          setEditingUser({
                            ...editingUser,
                            permissions: { ...editingUser.permissions, [permission]: checked },
                          })
                        }
                      />
                      <Label className="text-sm">{permission}</Label>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="flex gap-2">
              <Button onClick={handleSaveUser} className="bg-blue-600 hover:bg-blue-700">
                Сохранить изменения
              </Button>
              <Button onClick={() => setEditingUser(null)} variant="outline">
                Отмена
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

"use client"
import { useState, useEffect } from "react"
import DashboardLayout from "../../../../components/layout/DashboardLayout"
import SuperAdminNavigation from "../../../../components/navigation/SuperAdminNavigation"
import ProtectedRoute from "../../../../components/auth/ProtectedRoute"
import { useAuth } from "../../../../contexts/AuthContext"
import { Card, CardContent } from "../../../../components/ui/card"
import { Button } from "../../../../components/ui/button"
import { Input } from "../../../../components/ui/input"
import { Label } from "../../../../components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../components/ui/dialog"
import { Badge } from "../../../../components/ui/badge"
import { Plus, Search, Edit, Trash2, Eye, EyeOff } from "lucide-react"

const EmployeesPage = () => {
  const { apiCall } = useAuth()
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRole, setSelectedRole] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)

  const [newEmployee, setNewEmployee] = useState({
    username: "",
    email: "",
    password: "",
    first_name: "",
    last_name: "",
    phone: "",
    role: "teacher",
    is_active: true,
  })

  useEffect(() => {
    fetchEmployees()
  }, [])

  const fetchEmployees = async () => {
    try {
      const response = await apiCall("/accounts/employees/")
      if (response.ok) {
        const data = await response.json()
        setEmployees(data.results || data)
      }
    } catch (error) {
      console.error("Error fetching employees:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddEmployee = async (e) => {
    e.preventDefault()
    try {
      const response = await apiCall("/accounts/employees/", {
        method: "POST",
        body: JSON.stringify(newEmployee),
      })

      if (response.ok) {
        await fetchEmployees()
        setIsAddDialogOpen(false)
        setNewEmployee({
          username: "",
          email: "",
          password: "",
          first_name: "",
          last_name: "",
          phone: "",
          role: "teacher",
          is_active: true,
        })
      }
    } catch (error) {
      console.error("Error adding employee:", error)
    }
  }

  const handleUpdateEmployee = async (id, updates) => {
    try {
      const response = await apiCall(`/accounts/employees/${id}/`, {
        method: "PATCH",
        body: JSON.stringify(updates),
      })

      if (response.ok) {
        await fetchEmployees()
        setEditingEmployee(null)
      }
    } catch (error) {
      console.error("Error updating employee:", error)
    }
  }

  const handleDeleteEmployee = async (id) => {
    if (confirm("Haqiqatan ham bu xodimni o'chirmoqchimisiz?")) {
      try {
        const response = await apiCall(`/accounts/employees/${id}/`, {
          method: "DELETE",
        })

        if (response.ok) {
          await fetchEmployees()
        }
      } catch (error) {
        console.error("Error deleting employee:", error)
      }
    }
  }

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesRole = selectedRole === "all" || employee.role === selectedRole

    return matchesSearch && matchesRole
  })

  const getRoleBadgeColor = (role) => {
    const colors = {
      superadmin: "bg-purple-100 text-purple-800",
      administrator: "bg-blue-100 text-blue-800",
      teacher: "bg-green-100 text-green-800",
      accountant: "bg-orange-100 text-orange-800",
    }
    return colors[role] || "bg-gray-100 text-gray-800"
  }

  const getRoleDisplayName = (role) => {
    const names = {
      superadmin: "Super Admin",
      administrator: "Administrator",
      teacher: "O'qituvchi",
      accountant: "Hisobchi",
    }
    return names[role] || role
  }

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["superadmin"]}>
        <DashboardLayout navigation={<SuperAdminNavigation />} title="Xodimlar">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["superadmin"]}>
      <DashboardLayout navigation={<SuperAdminNavigation />} title="Xodimlar boshqaruvi">
        <div className="space-y-6">
          {/* Header with actions */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Xodimlar</h2>
              <p className="text-muted-foreground">Tizim xodimlarini boshqaring</p>
            </div>

            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Yangi xodim
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Yangi xodim qo'shish</DialogTitle>
                  <DialogDescription>Yangi xodim ma'lumotlarini kiriting</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddEmployee} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="first_name">Ism</Label>
                      <Input
                        id="first_name"
                        value={newEmployee.first_name}
                        onChange={(e) => setNewEmployee({ ...newEmployee, first_name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="last_name">Familiya</Label>
                      <Input
                        id="last_name"
                        value={newEmployee.last_name}
                        onChange={(e) => setNewEmployee({ ...newEmployee, last_name: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="username">Foydalanuvchi nomi</Label>
                    <Input
                      id="username"
                      value={newEmployee.username}
                      onChange={(e) => setNewEmployee({ ...newEmployee, username: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newEmployee.email}
                      onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Telefon</Label>
                    <Input
                      id="phone"
                      value={newEmployee.phone}
                      onChange={(e) => setNewEmployee({ ...newEmployee, phone: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="password">Parol</Label>
                    <Input
                      id="password"
                      type="password"
                      value={newEmployee.password}
                      onChange={(e) => setNewEmployee({ ...newEmployee, password: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="role">Rol</Label>
                    <Select
                      value={newEmployee.role}
                      onValueChange={(value) => setNewEmployee({ ...newEmployee, role: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="administrator">Administrator</SelectItem>
                        <SelectItem value="teacher">O'qituvchi</SelectItem>
                        <SelectItem value="accountant">Hisobchi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Bekor qilish
                    </Button>
                    <Button type="submit">Qo'shish</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex space-x-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Xodim qidirish..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Rol bo'yicha filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Barcha rollar</SelectItem>
                    <SelectItem value="administrator">Administrator</SelectItem>
                    <SelectItem value="teacher">O'qituvchi</SelectItem>
                    <SelectItem value="accountant">Hisobchi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Employees List */}
          <div className="grid gap-4">
            {filteredEmployees.map((employee) => (
              <Card key={employee.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-lg font-semibold">
                          {employee.first_name?.[0]}
                          {employee.last_name?.[0]}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold">
                          {employee.first_name} {employee.last_name}
                        </h3>
                        <p className="text-sm text-muted-foreground">@{employee.username}</p>
                        <p className="text-sm text-muted-foreground">{employee.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <Badge className={getRoleBadgeColor(employee.role)}>{getRoleDisplayName(employee.role)}</Badge>
                        <p className="text-sm text-muted-foreground mt-1">{employee.phone}</p>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleUpdateEmployee(employee.id, { is_active: !employee.is_active })}
                        >
                          {employee.is_active ? (
                            <>
                              <EyeOff className="h-4 w-4 mr-1" />
                              Faolsizlashtirish
                            </>
                          ) : (
                            <>
                              <Eye className="h-4 w-4 mr-1" />
                              Faollashtirish
                            </>
                          )}
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => setEditingEmployee(employee)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDeleteEmployee(employee.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredEmployees.length === 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Hech qanday xodim topilmadi</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

export default EmployeesPage

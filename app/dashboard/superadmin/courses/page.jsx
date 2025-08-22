"use client"
import { useState, useEffect } from "react"
import DashboardLayout from "../../../../components/layout/DashboardLayout"
import SuperAdminNavigation from "../../../../components/navigation/SuperAdminNavigation"
import ProtectedRoute from "../../../../components/auth/ProtectedRoute"
import { useAuth } from "../../../../contexts/AuthContext"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../../components/ui/card"
import { Button } from "../../../../components/ui/button"
import { Input } from "../../../../components/ui/input"
import { Label } from "../../../../components/ui/label"
import { Textarea } from "../../../../components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../components/ui/dialog"
import { Badge } from "../../../../components/ui/badge"
import { Plus, Search, Edit, Trash2, BookOpen } from "lucide-react"

const CoursesPage = () => {
  const { apiCall } = useAuth()
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)

  const [newCourse, setNewCourse] = useState({
    title: "",
    description: "",
    price_monthly: "",
    duration_months: "",
    is_active: true,
  })

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const response = await apiCall("/courses/")
      if (response.ok) {
        const data = await response.json()
        setCourses(data.results || data)
      }
    } catch (error) {
      console.error("Error fetching courses:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddCourse = async (e) => {
    e.preventDefault()
    try {
      const response = await apiCall("/courses/", {
        method: "POST",
        body: JSON.stringify({
          ...newCourse,
          price_monthly: Number.parseFloat(newCourse.price_monthly),
          duration_months: Number.parseInt(newCourse.duration_months),
        }),
      })

      if (response.ok) {
        await fetchCourses()
        setIsAddDialogOpen(false)
        setNewCourse({
          title: "",
          description: "",
          price_monthly: "",
          duration_months: "",
          is_active: true,
        })
      }
    } catch (error) {
      console.error("Error adding course:", error)
    }
  }

  const handleUpdateCourse = async (id, updates) => {
    try {
      const response = await apiCall(`/courses/${id}/`, {
        method: "PATCH",
        body: JSON.stringify(updates),
      })

      if (response.ok) {
        await fetchCourses()
        setEditingCourse(null)
      }
    } catch (error) {
      console.error("Error updating course:", error)
    }
  }

  const handleDeleteCourse = async (id) => {
    if (confirm("Haqiqatan ham bu kursni o'chirmoqchimisiz?")) {
      try {
        const response = await apiCall(`/courses/${id}/`, {
          method: "DELETE",
        })

        if (response.ok) {
          await fetchCourses()
        }
      } catch (error) {
        console.error("Error deleting course:", error)
      }
    }
  }

  const filteredCourses = courses.filter(
    (course) =>
      course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["superadmin"]}>
        <DashboardLayout navigation={<SuperAdminNavigation />} title="Kurslar">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["superadmin"]}>
      <DashboardLayout navigation={<SuperAdminNavigation />} title="Kurslar boshqaruvi">
        <div className="space-y-6">
          {/* Header with actions */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Kurslar</h2>
              <p className="text-muted-foreground">O'quv kurslarini boshqaring</p>
            </div>

            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Yangi kurs
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Yangi kurs qo'shish</DialogTitle>
                  <DialogDescription>Yangi kurs ma'lumotlarini kiriting</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddCourse} className="space-y-4">
                  <div>
                    <Label htmlFor="title">Kurs nomi</Label>
                    <Input
                      id="title"
                      value={newCourse.title}
                      onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Tavsif</Label>
                    <Textarea
                      id="description"
                      value={newCourse.description}
                      onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="price_monthly">Oylik narx (so'm)</Label>
                      <Input
                        id="price_monthly"
                        type="number"
                        value={newCourse.price_monthly}
                        onChange={(e) => setNewCourse({ ...newCourse, price_monthly: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="duration_months">Davomiyligi (oy)</Label>
                      <Input
                        id="duration_months"
                        type="number"
                        value={newCourse.duration_months}
                        onChange={(e) => setNewCourse({ ...newCourse, duration_months: e.target.value })}
                        required
                      />
                    </div>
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

          {/* Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Kurs qidirish..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <BookOpen className="h-8 w-8 text-primary" />
                    <Badge variant={course.is_active ? "default" : "secondary"}>
                      {course.is_active ? "Aktiv" : "Faolsiz"}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Oylik narx:</span>
                      <span className="font-medium">{course.price_monthly?.toLocaleString()} so'm</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Davomiyligi:</span>
                      <span className="font-medium">{course.duration_months} oy</span>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleUpdateCourse(course.id, { is_active: !course.is_active })}
                    >
                      {course.is_active ? "Faolsizlashtirish" : "Faollashtirish"}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setEditingCourse(course)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDeleteCourse(course.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Hech qanday kurs topilmadi</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

export default CoursesPage

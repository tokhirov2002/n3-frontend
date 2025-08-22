"use client"
import { useState, useEffect } from "react"
import DashboardLayout from "../../../../components/layout/DashboardLayout"
import TeacherNavigation from "../../../../components/navigation/TeacherNavigation"
import ProtectedRoute from "../../../../components/auth/ProtectedRoute"
import { useAuth } from "../../../../contexts/AuthContext"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../../components/ui/card"
import { Button } from "../../../../components/ui/button"
import { Badge } from "../../../../components/ui/badge"
import { GraduationCap, Users, Calendar, Clock } from "lucide-react"

const TeacherGroupsPage = () => {
  const { apiCall } = useAuth()
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMyGroups()
  }, [])

  const fetchMyGroups = async () => {
    try {
      const response = await apiCall("/groups/my-groups/")
      if (response.ok) {
        const data = await response.json()
        setGroups(data.results || data)
      }
    } catch (error) {
      console.error("Error fetching groups:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadgeColor = (status) => {
    const colors = {
      planning: "bg-yellow-100 text-yellow-800",
      active: "bg-green-100 text-green-800",
      archived: "bg-gray-100 text-gray-800",
    }
    return colors[status] || "bg-gray-100 text-gray-800"
  }

  const getStatusDisplayName = (status) => {
    const names = {
      planning: "Rejalashtirilmoqda",
      active: "Aktiv",
      archived: "Arxivlangan",
    }
    return names[status] || status
  }

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["teacher"]}>
        <DashboardLayout navigation={<TeacherNavigation />} title="Mening guruhlarim">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["teacher"]}>
      <DashboardLayout navigation={<TeacherNavigation />} title="Mening guruhlarim">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold">Mening guruhlarim</h2>
            <p className="text-muted-foreground">Sizga biriktirilgan guruhlar ro'yxati</p>
          </div>

          {groups.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <GraduationCap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Sizga hali guruh biriktirilmagan</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groups.map((group) => (
                <Card key={group.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <GraduationCap className="h-8 w-8 text-primary" />
                      <Badge className={getStatusBadgeColor(group.status)}>{getStatusDisplayName(group.status)}</Badge>
                    </div>
                    <CardTitle className="text-lg">{group.name}</CardTitle>
                    <CardDescription>{group.course?.title}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{group.student_count || 0} o'quvchi</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          {group.planned_start
                            ? new Date(group.planned_start).toLocaleDateString()
                            : "Sana belgilanmagan"}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{group.course?.duration_months} oy davom etadi</span>
                      </div>

                      {group.room && <div className="text-sm text-muted-foreground">Xona: {group.room.name}</div>}
                    </div>

                    <div className="flex justify-end space-x-2 mt-4">
                      <Button variant="outline" size="sm">
                        Davomat
                      </Button>
                      <Button variant="outline" size="sm">
                        O'quvchilar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

export default TeacherGroupsPage

"use client"
import { useState, useEffect } from "react"
import DashboardLayout from "../../../../components/layout/DashboardLayout"
import TeacherNavigation from "../../../../components/navigation/TeacherNavigation"
import ProtectedRoute from "../../../../components/auth/ProtectedRoute"
import { useAuth } from "../../../../contexts/AuthContext"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../../components/ui/card"
import { Button } from "../../../../components/ui/button"
import { Input } from "../../../../components/ui/input"
import { Label } from "../../../../components/ui/label"
import { Textarea } from "../../../../components/ui/textarea"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../components/ui/tabs"
import { Plus, CheckSquare, Users, FileText } from "lucide-react"

const TeacherTasksPage = () => {
  const { apiCall } = useAuth()
  const [staffTasks, setStaffTasks] = useState([])
  const [studentAssignments, setStudentAssignments] = useState([])
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)
  const [isAddAssignmentOpen, setIsAddAssignmentOpen] = useState(false)

  const [newAssignment, setNewAssignment] = useState({
    title: "",
    description: "",
    group: "",
    due_date: "",
  })

  useEffect(() => {
    fetchMyGroups()
    fetchStaffTasks()
    fetchStudentAssignments()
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
    }
  }

  const fetchStaffTasks = async () => {
    try {
      const response = await apiCall("/tasks/staff-tasks/my-tasks/")
      if (response.ok) {
        const data = await response.json()
        setStaffTasks(data.results || data)
      }
    } catch (error) {
      console.error("Error fetching staff tasks:", error)
    }
  }

  const fetchStudentAssignments = async () => {
    try {
      const response = await apiCall("/tasks/student-assignments/my-assignments/")
      if (response.ok) {
        const data = await response.json()
        setStudentAssignments(data.results || data)
      }
    } catch (error) {
      console.error("Error fetching student assignments:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddAssignment = async (e) => {
    e.preventDefault()
    try {
      const response = await apiCall("/tasks/student-assignments/", {
        method: "POST",
        body: JSON.stringify(newAssignment),
      })

      if (response.ok) {
        await fetchStudentAssignments()
        setIsAddAssignmentOpen(false)
        setNewAssignment({
          title: "",
          description: "",
          group: "",
          due_date: "",
        })
      }
    } catch (error) {
      console.error("Error adding assignment:", error)
    }
  }

  const updateStaffTaskStatus = async (taskId, status) => {
    try {
      const response = await apiCall(`/tasks/staff-tasks/${taskId}/`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      })

      if (response.ok) {
        fetchStaffTasks()
      }
    } catch (error) {
      console.error("Error updating task status:", error)
    }
  }

  const getStatusBadge = (status) => {
    const config = {
      pending: { label: "Kutilmoqda", color: "bg-yellow-100 text-yellow-800" },
      in_progress: { label: "Jarayonda", color: "bg-blue-100 text-blue-800" },
      completed: { label: "Bajarildi", color: "bg-green-100 text-green-800" },
      overdue: { label: "Muddati o'tgan", color: "bg-red-100 text-red-800" },
    }
    return config[status] || { label: status, color: "bg-gray-100 text-gray-800" }
  }

  const getPriorityBadge = (priority) => {
    const config = {
      low: { label: "Past", color: "bg-gray-100 text-gray-800" },
      medium: { label: "O'rta", color: "bg-yellow-100 text-yellow-800" },
      high: { label: "Yuqori", color: "bg-red-100 text-red-800" },
    }
    return config[priority] || { label: priority, color: "bg-gray-100 text-gray-800" }
  }

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["teacher"]}>
        <DashboardLayout navigation={<TeacherNavigation />} title="Vazifalar">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["teacher"]}>
      <DashboardLayout navigation={<TeacherNavigation />} title="Vazifalar boshqaruvi">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold">Vazifalar</h2>
            <p className="text-muted-foreground">Xodim vazifalari va o'quvchi topshiriqlari</p>
          </div>

          <Tabs defaultValue="staff-tasks" className="space-y-4">
            <TabsList>
              <TabsTrigger value="staff-tasks">Xodim vazifalari</TabsTrigger>
              <TabsTrigger value="student-assignments">O'quvchi topshiriqlari</TabsTrigger>
            </TabsList>

            <TabsContent value="staff-tasks" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Menga berilgan vazifalar</CardTitle>
                  <CardDescription>Administrator tomonidan berilgan vazifalar</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {staffTasks.map((task) => {
                      const statusBadge = getStatusBadge(task.status)
                      const priorityBadge = getPriorityBadge(task.priority)
                      return (
                        <div key={task.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h3 className="font-medium">{task.title}</h3>
                              <Badge className={statusBadge.color}>{statusBadge.label}</Badge>
                              <Badge className={priorityBadge.color}>{priorityBadge.label}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{task.description}</p>
                            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                              <span>
                                Beruvchi: {task.assigned_by?.first_name} {task.assigned_by?.last_name}
                              </span>
                              {task.due_date && <span>Muddat: {new Date(task.due_date).toLocaleDateString()}</span>}
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            {task.status === "pending" && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateStaffTaskStatus(task.id, "in_progress")}
                              >
                                Boshlash
                              </Button>
                            )}
                            {task.status === "in_progress" && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateStaffTaskStatus(task.id, "completed")}
                              >
                                Tugatish
                              </Button>
                            )}
                          </div>
                        </div>
                      )
                    })}

                    {staffTasks.length === 0 && (
                      <div className="text-center py-8">
                        <CheckSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Sizga vazifa berilmagan</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="student-assignments" className="space-y-4">
              <div className="flex justify-end">
                <Dialog open={isAddAssignmentOpen} onOpenChange={setIsAddAssignmentOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Yangi topshiriq
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Yangi topshiriq berish</DialogTitle>
                      <DialogDescription>O'quvchilarga topshiriq bering</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleAddAssignment} className="space-y-4">
                      <div>
                        <Label htmlFor="title">Topshiriq nomi</Label>
                        <Input
                          id="title"
                          value={newAssignment.title}
                          onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="description">Tavsif</Label>
                        <Textarea
                          id="description"
                          value={newAssignment.description}
                          onChange={(e) => setNewAssignment({ ...newAssignment, description: e.target.value })}
                          rows={4}
                        />
                      </div>

                      <div>
                        <Label htmlFor="group">Guruh</Label>
                        <Select
                          value={newAssignment.group}
                          onValueChange={(value) => setNewAssignment({ ...newAssignment, group: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Guruhni tanlang" />
                          </SelectTrigger>
                          <SelectContent>
                            {groups.map((group) => (
                              <SelectItem key={group.id} value={group.id.toString()}>
                                {group.name} - {group.course?.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="due_date">Topshirish muddati</Label>
                        <Input
                          id="due_date"
                          type="datetime-local"
                          value={newAssignment.due_date}
                          onChange={(e) => setNewAssignment({ ...newAssignment, due_date: e.target.value })}
                        />
                      </div>

                      <div className="flex justify-end space-x-2">
                        <Button type="button" variant="outline" onClick={() => setIsAddAssignmentOpen(false)}>
                          Bekor qilish
                        </Button>
                        <Button type="submit">Berish</Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="grid gap-4">
                {studentAssignments.map((assignment) => (
                  <Card key={assignment.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <FileText className="h-8 w-8 text-primary" />
                          <div>
                            <CardTitle className="text-lg">{assignment.title}</CardTitle>
                            <CardDescription>
                              {assignment.group?.name} - {assignment.group?.course?.title}
                            </CardDescription>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">
                            Topshirish muddati: {new Date(assignment.due_date).toLocaleDateString()}
                          </p>
                          <Badge className="mt-1">
                            {assignment.submissions_count || 0} / {assignment.group?.student_count || 0} topshirdi
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{assignment.description}</p>
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" size="sm">
                          <Users className="h-4 w-4 mr-1" />
                          Topshiriqlarni ko'rish
                        </Button>
                        <Button variant="outline" size="sm">
                          Tahrirlash
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {studentAssignments.length === 0 && (
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center py-8">
                        <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Hali topshiriq berilmagan</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

export default TeacherTasksPage

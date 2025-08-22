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
import { Plus, Trophy, Edit, Users } from "lucide-react"

const TeacherExamsPage = () => {
  const { apiCall } = useAuth()
  const [exams, setExams] = useState([])
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedExam, setSelectedExam] = useState(null)
  const [examResults, setExamResults] = useState([])

  const [newExam, setNewExam] = useState({
    title: "",
    description: "",
    group: "",
    exam_date: "",
    max_score: "",
    type: "monthly",
  })

  useEffect(() => {
    fetchMyGroups()
    fetchMyExams()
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

  const fetchMyExams = async () => {
    try {
      const response = await apiCall("/exams/my-exams/")
      if (response.ok) {
        const data = await response.json()
        setExams(data.results || data)
      }
    } catch (error) {
      console.error("Error fetching exams:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddExam = async (e) => {
    e.preventDefault()
    try {
      const response = await apiCall("/exams/", {
        method: "POST",
        body: JSON.stringify({
          ...newExam,
          max_score: Number.parseFloat(newExam.max_score),
        }),
      })

      if (response.ok) {
        await fetchMyExams()
        setIsAddDialogOpen(false)
        setNewExam({
          title: "",
          description: "",
          group: "",
          exam_date: "",
          max_score: "",
          type: "monthly",
        })
      }
    } catch (error) {
      console.error("Error adding exam:", error)
    }
  }

  const fetchExamResults = async (examId) => {
    try {
      const response = await apiCall(`/exams/${examId}/results/`)
      if (response.ok) {
        const data = await response.json()
        setExamResults(data.results || data)
      }
    } catch (error) {
      console.error("Error fetching exam results:", error)
    }
  }

  const updateExamResult = async (resultId, score, grade, comment) => {
    try {
      const response = await apiCall(`/exams/results/${resultId}/`, {
        method: "PATCH",
        body: JSON.stringify({
          score: Number.parseFloat(score),
          grade,
          comment,
        }),
      })

      if (response.ok) {
        fetchExamResults(selectedExam.id)
      }
    } catch (error) {
      console.error("Error updating exam result:", error)
    }
  }

  const getExamTypeBadge = (type) => {
    const config = {
      monthly: { label: "Oylik", color: "bg-blue-100 text-blue-800" },
      final: { label: "Yakuniy", color: "bg-green-100 text-green-800" },
      midterm: { label: "Oraliq", color: "bg-orange-100 text-orange-800" },
    }
    return config[type] || { label: type, color: "bg-gray-100 text-gray-800" }
  }

  const calculateGrade = (score, maxScore) => {
    const percentage = (score / maxScore) * 100
    if (percentage >= 90) return "5"
    if (percentage >= 80) return "4"
    if (percentage >= 70) return "3"
    if (percentage >= 60) return "2"
    return "1"
  }

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["teacher"]}>
        <DashboardLayout navigation={<TeacherNavigation />} title="Imtihonlar">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["teacher"]}>
      <DashboardLayout navigation={<TeacherNavigation />} title="Imtihonlar boshqaruvi">
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Imtihonlar</h2>
              <p className="text-muted-foreground">Guruh imtihonlarini boshqaring</p>
            </div>

            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Yangi imtihon
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Yangi imtihon yaratish</DialogTitle>
                  <DialogDescription>Imtihon ma'lumotlarini kiriting</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddExam} className="space-y-4">
                  <div>
                    <Label htmlFor="title">Imtihon nomi</Label>
                    <Input
                      id="title"
                      value={newExam.title}
                      onChange={(e) => setNewExam({ ...newExam, title: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Tavsif</Label>
                    <Textarea
                      id="description"
                      value={newExam.description}
                      onChange={(e) => setNewExam({ ...newExam, description: e.target.value })}
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="group">Guruh</Label>
                    <Select value={newExam.group} onValueChange={(value) => setNewExam({ ...newExam, group: value })}>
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

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="exam_date">Imtihon sanasi</Label>
                      <Input
                        id="exam_date"
                        type="date"
                        value={newExam.exam_date}
                        onChange={(e) => setNewExam({ ...newExam, exam_date: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="max_score">Maksimal ball</Label>
                      <Input
                        id="max_score"
                        type="number"
                        value={newExam.max_score}
                        onChange={(e) => setNewExam({ ...newExam, max_score: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="type">Imtihon turi</Label>
                    <Select value={newExam.type} onValueChange={(value) => setNewExam({ ...newExam, type: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Oylik</SelectItem>
                        <SelectItem value="midterm">Oraliq</SelectItem>
                        <SelectItem value="final">Yakuniy</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Bekor qilish
                    </Button>
                    <Button type="submit">Yaratish</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Exams List */}
          <div className="grid gap-4">
            {exams.map((exam) => {
              const typeBadge = getExamTypeBadge(exam.type)
              return (
                <Card key={exam.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Trophy className="h-8 w-8 text-primary" />
                        <div>
                          <CardTitle className="text-lg">{exam.title}</CardTitle>
                          <CardDescription>
                            {exam.group?.name} - {new Date(exam.exam_date).toLocaleDateString()}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge className={typeBadge.color}>{typeBadge.label}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">{exam.description}</p>
                        <p className="text-sm">
                          Maksimal ball: <span className="font-medium">{exam.max_score}</span>
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedExam(exam)
                            fetchExamResults(exam.id)
                          }}
                        >
                          <Users className="h-4 w-4 mr-1" />
                          Natijalar
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {exams.length === 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Hali imtihon yaratilmagan</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Exam Results Dialog */}
          {selectedExam && (
            <Dialog open={!!selectedExam} onOpenChange={() => setSelectedExam(null)}>
              <DialogContent className="max-w-4xl">
                <DialogHeader>
                  <DialogTitle>{selectedExam.title} - Natijalar</DialogTitle>
                  <DialogDescription>O'quvchilar natijalarini kiriting va tahrirlang</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {examResults.map((result) => (
                    <div key={result.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium">
                          {result.student.first_name} {result.student.last_name}
                        </p>
                        <p className="text-sm text-muted-foreground">{result.student.username}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Input
                          type="number"
                          placeholder="Ball"
                          className="w-20"
                          value={result.score || ""}
                          onChange={(e) => {
                            const score = e.target.value
                            const grade = score ? calculateGrade(Number.parseFloat(score), selectedExam.max_score) : ""
                            updateExamResult(result.id, score, grade, result.comment)
                          }}
                        />
                        <span className="text-sm text-muted-foreground">/ {selectedExam.max_score}</span>
                        <Badge variant={result.grade >= "4" ? "default" : "secondary"}>{result.grade || "-"}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

export default TeacherExamsPage

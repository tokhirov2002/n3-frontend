"use client"
import { useState, useEffect } from "react"
import DashboardLayout from "../../../../components/layout/DashboardLayout"
import TeacherNavigation from "../../../../components/navigation/TeacherNavigation"
import ProtectedRoute from "../../../../components/auth/ProtectedRoute"
import { useAuth } from "../../../../contexts/AuthContext"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../../components/ui/card"
import { Button } from "../../../../components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../components/ui/select"
import { Badge } from "../../../../components/ui/badge"
import { Calendar } from "../../../../components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "../../../../components/ui/popover"
import { CalendarIcon, Check, X, Clock } from "lucide-react"
import { format } from "date-fns"
import { cn } from "../../../../lib/utils"

const TeacherAttendancePage = () => {
  const { apiCall } = useAuth()
  const [groups, setGroups] = useState([])
  const [selectedGroup, setSelectedGroup] = useState("")
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [attendanceSession, setAttendanceSession] = useState(null)
  const [students, setStudents] = useState([])
  const [attendance, setAttendance] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchMyGroups()
  }, [])

  useEffect(() => {
    if (selectedGroup && selectedDate) {
      fetchAttendanceSession()
    }
  }, [selectedGroup, selectedDate])

  const fetchMyGroups = async () => {
    try {
      const response = await apiCall("/groups/my-groups/")
      if (response.ok) {
        const data = await response.json()
        setGroups(data.results || data)
        if (data.length > 0) {
          setSelectedGroup(data[0].id.toString())
        }
      }
    } catch (error) {
      console.error("Error fetching groups:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchAttendanceSession = async () => {
    try {
      const dateStr = format(selectedDate, "yyyy-MM-dd")
      const response = await apiCall(`/attendance/sessions/?group=${selectedGroup}&date=${dateStr}`)

      if (response.ok) {
        const data = await response.json()
        if (data.results && data.results.length > 0) {
          const session = data.results[0]
          setAttendanceSession(session)
          fetchAttendanceRecords(session.id)
        } else {
          setAttendanceSession(null)
          fetchGroupStudents()
        }
      }
    } catch (error) {
      console.error("Error fetching attendance session:", error)
    }
  }

  const fetchAttendanceRecords = async (sessionId) => {
    try {
      const response = await apiCall(`/attendance/records/?session=${sessionId}`)
      if (response.ok) {
        const data = await response.json()
        const attendanceMap = {}
        data.results?.forEach((record) => {
          attendanceMap[record.student.id] = record.status
        })
        setAttendance(attendanceMap)

        // Get students from the records
        const studentsList = data.results?.map((record) => record.student) || []
        setStudents(studentsList)
      }
    } catch (error) {
      console.error("Error fetching attendance records:", error)
    }
  }

  const fetchGroupStudents = async () => {
    try {
      const response = await apiCall(`/groups/${selectedGroup}/students/`)
      if (response.ok) {
        const data = await response.json()
        setStudents(data.results || data)
        // Initialize attendance as empty for new session
        const attendanceMap = {}
        data.results?.forEach((student) => {
          attendanceMap[student.id] = "present"
        })
        setAttendance(attendanceMap)
      }
    } catch (error) {
      console.error("Error fetching group students:", error)
    }
  }

  const createAttendanceSession = async () => {
    try {
      const dateStr = format(selectedDate, "yyyy-MM-dd")
      const response = await apiCall("/attendance/sessions/", {
        method: "POST",
        body: JSON.stringify({
          group: selectedGroup,
          date: dateStr,
        }),
      })

      if (response.ok) {
        const session = await response.json()
        setAttendanceSession(session)
        return session.id
      }
    } catch (error) {
      console.error("Error creating attendance session:", error)
    }
    return null
  }

  const saveAttendance = async () => {
    setSaving(true)
    try {
      let sessionId = attendanceSession?.id

      if (!sessionId) {
        sessionId = await createAttendanceSession()
        if (!sessionId) {
          throw new Error("Failed to create attendance session")
        }
      }

      // Save attendance records
      const records = Object.entries(attendance).map(([studentId, status]) => ({
        session: sessionId,
        student: studentId,
        status: status,
      }))

      const response = await apiCall("/attendance/records/bulk/", {
        method: "POST",
        body: JSON.stringify({ records }),
      })

      if (response.ok) {
        alert("Davomat muvaffaqiyatli saqlandi!")
        fetchAttendanceSession()
      }
    } catch (error) {
      console.error("Error saving attendance:", error)
      alert("Davomat saqlashda xatolik yuz berdi!")
    } finally {
      setSaving(false)
    }
  }

  const updateAttendance = (studentId, status) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: status,
    }))
  }

  const getStatusBadge = (status) => {
    const config = {
      present: { label: "Keldi", color: "bg-green-100 text-green-800" },
      absent_excused: { label: "Sababli", color: "bg-yellow-100 text-yellow-800" },
      absent_unexcused: { label: "Sababsiz", color: "bg-red-100 text-red-800" },
      late: { label: "Kechikdi", color: "bg-orange-100 text-orange-800" },
    }
    return config[status] || { label: status, color: "bg-gray-100 text-gray-800" }
  }

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["teacher"]}>
        <DashboardLayout navigation={<TeacherNavigation />} title="Davomat">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["teacher"]}>
      <DashboardLayout navigation={<TeacherNavigation />} title="Davomat boshqaruvi">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold">Davomat</h2>
            <p className="text-muted-foreground">O'quvchilar davomatini boshqaring</p>
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex space-x-4">
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">Guruh</label>
                  <Select value={selectedGroup} onValueChange={setSelectedGroup}>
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
                  <label className="text-sm font-medium mb-2 block">Sana</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-[240px] justify-start text-left font-normal",
                          !selectedDate && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, "PPP") : <span>Sanani tanlang</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Attendance List */}
          {selectedGroup && students.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>
                  Davomat - {format(selectedDate, "dd.MM.yyyy")}
                  {attendanceSession && <Badge className="ml-2 bg-green-100 text-green-800">Saqlangan</Badge>}
                </CardTitle>
                <CardDescription>O'quvchilar davomatini belgilang</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {students.map((student) => (
                    <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold">
                            {student.first_name?.[0]}
                            {student.last_name?.[0]}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">
                            {student.first_name} {student.last_name}
                          </p>
                          <p className="text-sm text-muted-foreground">{student.username}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button
                          variant={attendance[student.id] === "present" ? "default" : "outline"}
                          size="sm"
                          onClick={() => updateAttendance(student.id, "present")}
                        >
                          <Check className="h-4 w-4 mr-1" />
                          Keldi
                        </Button>
                        <Button
                          variant={attendance[student.id] === "absent_excused" ? "default" : "outline"}
                          size="sm"
                          onClick={() => updateAttendance(student.id, "absent_excused")}
                        >
                          <Clock className="h-4 w-4 mr-1" />
                          Sababli
                        </Button>
                        <Button
                          variant={attendance[student.id] === "absent_unexcused" ? "default" : "outline"}
                          size="sm"
                          onClick={() => updateAttendance(student.id, "absent_unexcused")}
                        >
                          <X className="h-4 w-4 mr-1" />
                          Sababsiz
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end mt-6">
                  <Button onClick={saveAttendance} disabled={saving}>
                    {saving ? "Saqlanmoqda..." : "Davomatni saqlash"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {selectedGroup && students.length === 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Bu guruhda o'quvchilar yo'q</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

export default TeacherAttendancePage

"use client"
import { useState, useEffect } from "react"
import DashboardLayout from "../../../../components/layout/DashboardLayout"
import AccountantNavigation from "../../../../components/navigation/AccountantNavigation"
import ProtectedRoute from "../../../../components/auth/ProtectedRoute"
import { useAuth } from "../../../../contexts/AuthContext"
import { Card, CardContent, CardHeader, CardTitle } from "../../../../components/ui/card"
import { Button } from "../../../../components/ui/button"
import { Input } from "../../../../components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../components/ui/select"
import { Badge } from "../../../../components/ui/badge"
import { Search, Users, CreditCard, AlertTriangle, Eye } from "lucide-react"

const AccountantStudentsPage = () => {
  const { apiCall } = useAuth()
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [studentPayments, setStudentPayments] = useState([])

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      const response = await apiCall("/students/financial-overview/")
      if (response.ok) {
        const data = await response.json()
        setStudents(data.results || data)
      }
    } catch (error) {
      console.error("Error fetching students:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStudentPayments = async (studentId) => {
    try {
      const response = await apiCall(`/payments/?student=${studentId}`)
      if (response.ok) {
        const data = await response.json()
        setStudentPayments(data.results || data)
      }
    } catch (error) {
      console.error("Error fetching student payments:", error)
    }
  }

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.username?.toLowerCase().includes(searchTerm.toLowerCase())

    let matchesStatus = true
    if (selectedStatus === "paid") {
      matchesStatus = student.payment_status === "up_to_date"
    } else if (selectedStatus === "overdue") {
      matchesStatus = student.payment_status === "overdue"
    } else if (selectedStatus === "partial") {
      matchesStatus = student.payment_status === "partial"
    }

    return matchesSearch && matchesStatus
  })

  const getPaymentStatusBadge = (status, debt) => {
    if (debt > 0) {
      return { label: "Qarzdor", color: "bg-red-100 text-red-800" }
    } else if (status === "up_to_date") {
      return { label: "To'langan", color: "bg-green-100 text-green-800" }
    } else if (status === "partial") {
      return { label: "Qisman", color: "bg-yellow-100 text-yellow-800" }
    } else {
      return { label: "Noma'lum", color: "bg-gray-100 text-gray-800" }
    }
  }

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["accountant"]}>
        <DashboardLayout navigation={<AccountantNavigation />} title="O'quvchilar">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["accountant"]}>
      <DashboardLayout navigation={<AccountantNavigation />} title="O'quvchilar (Moliyaviy)">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold">O'quvchilar</h2>
            <p className="text-muted-foreground">O'quvchilarning moliyaviy holati</p>
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex space-x-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="O'quvchi qidirish..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Status bo'yicha filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Barcha statuslar</SelectItem>
                    <SelectItem value="paid">To'langan</SelectItem>
                    <SelectItem value="partial">Qisman to'langan</SelectItem>
                    <SelectItem value="overdue">Qarzdor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Jami o'quvchilar</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{students.length}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">To'lagan o'quvchilar</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {students.filter((s) => s.current_debt === 0).length}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Qarzdor o'quvchilar</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {students.filter((s) => s.current_debt > 0).length}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Jami qarz</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {students.reduce((sum, s) => sum + (s.current_debt || 0), 0).toLocaleString()} so'm
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Students List */}
          <div className="grid gap-4">
            {filteredStudents.map((student) => {
              const statusBadge = getPaymentStatusBadge(student.payment_status, student.current_debt)
              return (
                <Card key={student.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <Users className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">
                            {student.first_name} {student.last_name}
                          </h3>
                          <p className="text-sm text-muted-foreground">@{student.username}</p>
                          <p className="text-sm text-muted-foreground">{student.phone}</p>
                          {student.current_group && (
                            <p className="text-xs text-muted-foreground">
                              Guruh: {student.current_group.name} - {student.current_group.course?.title}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="flex items-center space-x-2 mb-1">
                            <Badge className={statusBadge.color}>{statusBadge.label}</Badge>
                            {student.current_debt > 0 && <AlertTriangle className="h-4 w-4 text-red-500" />}
                          </div>

                          {student.current_debt > 0 ? (
                            <p className="text-lg font-bold text-red-600">
                              -{student.current_debt?.toLocaleString()} so'm
                            </p>
                          ) : (
                            <p className="text-lg font-bold text-green-600">To'langan</p>
                          )}

                          <div className="text-xs text-muted-foreground space-y-1">
                            <div>Jami to'lagan: {student.total_paid?.toLocaleString()} so'm</div>
                            <div>
                              So'nggi to'lov:{" "}
                              {student.last_payment_date
                                ? new Date(student.last_payment_date).toLocaleDateString()
                                : "Hech qachon"}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col space-y-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedStudent(student)
                              fetchStudentPayments(student.id)
                            }}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            To'lovlar
                          </Button>
                          <Button variant="outline" size="sm">
                            <CreditCard className="h-4 w-4 mr-1" />
                            To'lov qabul qilish
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filteredStudents.length === 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Hech qanday o'quvchi topilmadi</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Student Payments Modal */}
          {selectedStudent && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">
                    {selectedStudent.first_name} {selectedStudent.last_name} - To'lovlar tarixi
                  </h3>
                  <Button variant="outline" onClick={() => setSelectedStudent(null)}>
                    Yopish
                  </Button>
                </div>

                <div className="space-y-4">
                  {studentPayments.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{payment.paid_amount?.toLocaleString()} so'm</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(payment.paid_at || payment.created_at).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-muted-foreground capitalize">{payment.method}</p>
                      </div>
                      <div className="text-right">
                        <Badge className={getPaymentStatusBadge(payment.status).color}>
                          {getPaymentStatusBadge(payment.status).label}
                        </Badge>
                        {payment.note && <p className="text-xs text-muted-foreground mt-1">{payment.note}</p>}
                      </div>
                    </div>
                  ))}

                  {studentPayments.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Hech qanday to'lov topilmadi</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

export default AccountantStudentsPage

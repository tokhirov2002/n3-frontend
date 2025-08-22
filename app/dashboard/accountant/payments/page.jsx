"use client"
import { useState, useEffect } from "react"
import DashboardLayout from "../../../../components/layout/DashboardLayout"
import AccountantNavigation from "../../../../components/navigation/AccountantNavigation"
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
import { Plus, Search, CreditCard, Receipt, Calendar } from "lucide-react"

const AccountantPaymentsPage = () => {
  const { apiCall } = useAuth()
  const [payments, setPayments] = useState([])
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isAddPaymentOpen, setIsAddPaymentOpen] = useState(false)

  const [newPayment, setNewPayment] = useState({
    student: "",
    amount: "",
    method: "cash",
    note: "",
  })

  useEffect(() => {
    fetchPayments()
    fetchStudents()
  }, [])

  const fetchPayments = async () => {
    try {
      const response = await apiCall("/payments/")
      if (response.ok) {
        const data = await response.json()
        setPayments(data.results || data)
      }
    } catch (error) {
      console.error("Error fetching payments:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStudents = async () => {
    try {
      const response = await apiCall("/students/")
      if (response.ok) {
        const data = await response.json()
        setStudents(data.results || data)
      }
    } catch (error) {
      console.error("Error fetching students:", error)
    }
  }

  const handleAddPayment = async (e) => {
    e.preventDefault()
    try {
      const response = await apiCall("/payments/", {
        method: "POST",
        body: JSON.stringify({
          ...newPayment,
          paid_amount: Number.parseFloat(newPayment.amount),
        }),
      })

      if (response.ok) {
        await fetchPayments()
        setIsAddPaymentOpen(false)
        setNewPayment({
          student: "",
          amount: "",
          method: "cash",
          note: "",
        })
        alert("To'lov muvaffaqiyatli qabul qilindi!")
      }
    } catch (error) {
      console.error("Error adding payment:", error)
      alert("To'lov qabul qilishda xatolik yuz berdi!")
    }
  }

  const generateReceipt = async (paymentId) => {
    try {
      const response = await apiCall(`/payments/${paymentId}/receipt/`)
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.style.display = "none"
        a.href = url
        a.download = `receipt-${paymentId}.pdf`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
      }
    } catch (error) {
      console.error("Error generating receipt:", error)
    }
  }

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch =
      payment.student?.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.student?.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.student?.username?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = selectedStatus === "all" || payment.status === selectedStatus

    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status) => {
    const config = {
      pending: { label: "Kutilmoqda", color: "bg-yellow-100 text-yellow-800" },
      completed: { label: "To'landi", color: "bg-green-100 text-green-800" },
      failed: { label: "Muvaffaqiyatsiz", color: "bg-red-100 text-red-800" },
      refunded: { label: "Qaytarildi", color: "bg-gray-100 text-gray-800" },
    }
    return config[status] || { label: status, color: "bg-gray-100 text-gray-800" }
  }

  const getMethodBadge = (method) => {
    const config = {
      cash: { label: "Naqd", color: "bg-green-100 text-green-800" },
      card: { label: "Karta", color: "bg-blue-100 text-blue-800" },
      transfer: { label: "O'tkazma", color: "bg-purple-100 text-purple-800" },
      online: { label: "Online", color: "bg-orange-100 text-orange-800" },
    }
    return config[method] || { label: method, color: "bg-gray-100 text-gray-800" }
  }

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["accountant"]}>
        <DashboardLayout navigation={<AccountantNavigation />} title="To'lovlar">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["accountant"]}>
      <DashboardLayout navigation={<AccountantNavigation />} title="To'lovlar boshqaruvi">
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">To'lovlar</h2>
              <p className="text-muted-foreground">O'quvchilar to'lovlarini boshqaring</p>
            </div>

            <Dialog open={isAddPaymentOpen} onOpenChange={setIsAddPaymentOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  To'lov qabul qilish
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Yangi to'lov qabul qilish</DialogTitle>
                  <DialogDescription>To'lov ma'lumotlarini kiriting</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddPayment} className="space-y-4">
                  <div>
                    <Label htmlFor="student">O'quvchi</Label>
                    <Select
                      value={newPayment.student}
                      onValueChange={(value) => setNewPayment({ ...newPayment, student: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="O'quvchini tanlang" />
                      </SelectTrigger>
                      <SelectContent>
                        {students.map((student) => (
                          <SelectItem key={student.id} value={student.id.toString()}>
                            {student.first_name} {student.last_name} - {student.username}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="amount">To'lov miqdori (so'm)</Label>
                    <Input
                      id="amount"
                      type="number"
                      value={newPayment.amount}
                      onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="method">To'lov usuli</Label>
                    <Select
                      value={newPayment.method}
                      onValueChange={(value) => setNewPayment({ ...newPayment, method: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Naqd pul</SelectItem>
                        <SelectItem value="card">Bank kartasi</SelectItem>
                        <SelectItem value="transfer">Bank o'tkazmasi</SelectItem>
                        <SelectItem value="online">Online to'lov</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="note">Izoh</Label>
                    <Input
                      id="note"
                      value={newPayment.note}
                      onChange={(e) => setNewPayment({ ...newPayment, note: e.target.value })}
                      placeholder="Qo'shimcha ma'lumot"
                    />
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setIsAddPaymentOpen(false)}>
                      Bekor qilish
                    </Button>
                    <Button type="submit">To'lovni qabul qilish</Button>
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
                    <SelectItem value="pending">Kutilmoqda</SelectItem>
                    <SelectItem value="completed">To'landi</SelectItem>
                    <SelectItem value="failed">Muvaffaqiyatsiz</SelectItem>
                    <SelectItem value="refunded">Qaytarildi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Payments List */}
          <div className="grid gap-4">
            {filteredPayments.map((payment) => {
              const statusBadge = getStatusBadge(payment.status)
              const methodBadge = getMethodBadge(payment.method)
              return (
                <Card key={payment.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <CreditCard className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">
                            {payment.student?.first_name} {payment.student?.last_name}
                          </h3>
                          <p className="text-sm text-muted-foreground">@{payment.student?.username}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Calendar className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">
                              {new Date(payment.paid_at || payment.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-lg font-bold text-green-600">
                            {payment.paid_amount?.toLocaleString()} so'm
                          </p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={statusBadge.color}>{statusBadge.label}</Badge>
                            <Badge className={methodBadge.color}>{methodBadge.label}</Badge>
                          </div>
                          {payment.note && <p className="text-xs text-muted-foreground mt-1">{payment.note}</p>}
                        </div>

                        <div className="flex flex-col space-y-2">
                          <Button variant="outline" size="sm" onClick={() => generateReceipt(payment.id)}>
                            <Receipt className="h-4 w-4 mr-1" />
                            Kvitansiya
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filteredPayments.length === 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Hech qanday to'lov topilmadi</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

export default AccountantPaymentsPage

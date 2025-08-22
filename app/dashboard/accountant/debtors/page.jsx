"use client"
import { useState, useEffect } from "react"
import DashboardLayout from "../../../../components/layout/DashboardLayout"
import AccountantNavigation from "../../../../components/navigation/AccountantNavigation"
import ProtectedRoute from "../../../../components/auth/ProtectedRoute"
import { useAuth } from "../../../../contexts/AuthContext"
import { Card, CardContent, CardHeader, CardTitle } from "../../../../components/ui/card"
import { Button } from "../../../../components/ui/button"
import { Input } from "../../../../components/ui/input"
import { Badge } from "../../../../components/ui/badge"
import { AlertTriangle, Search, Phone, MessageSquare, Calendar } from "lucide-react"

const AccountantDebtorsPage = () => {
  const { apiCall } = useAuth()
  const [debtors, setDebtors] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [sendingSms, setSendingSms] = useState({})

  useEffect(() => {
    fetchDebtors()
  }, [])

  const fetchDebtors = async () => {
    try {
      const response = await apiCall("/payments/debtors/")
      if (response.ok) {
        const data = await response.json()
        setDebtors(data.results || data)
      }
    } catch (error) {
      console.error("Error fetching debtors:", error)
    } finally {
      setLoading(false)
    }
  }

  const sendDebtorSms = async (studentId) => {
    setSendingSms((prev) => ({ ...prev, [studentId]: true }))
    try {
      const response = await apiCall(`/messaging/send-debtor-sms/${studentId}/`, {
        method: "POST",
      })

      if (response.ok) {
        alert("SMS muvaffaqiyatli yuborildi!")
      } else {
        alert("SMS yuborishda xatolik yuz berdi!")
      }
    } catch (error) {
      console.error("Error sending SMS:", error)
      alert("SMS yuborishda xatolik yuz berdi!")
    } finally {
      setSendingSms((prev) => ({ ...prev, [studentId]: false }))
    }
  }

  const filteredDebtors = debtors.filter(
    (debtor) =>
      debtor.student?.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      debtor.student?.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      debtor.student?.username?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getDebtSeverity = (amount, daysOverdue) => {
    if (daysOverdue > 30 || amount > 1000000) {
      return { level: "critical", color: "bg-red-100 text-red-800 border-red-200" }
    } else if (daysOverdue > 14 || amount > 500000) {
      return { level: "high", color: "bg-orange-100 text-orange-800 border-orange-200" }
    } else {
      return { level: "medium", color: "bg-yellow-100 text-yellow-800 border-yellow-200" }
    }
  }

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["accountant"]}>
        <DashboardLayout navigation={<AccountantNavigation />} title="Qarzdorlar">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["accountant"]}>
      <DashboardLayout navigation={<AccountantNavigation />} title="Qarzdorlar ro'yxati">
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Qarzdorlar</h2>
              <p className="text-muted-foreground">To'lov muddati o'tgan o'quvchilar</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-red-50">
                <AlertTriangle className="h-3 w-3 mr-1" />
                Jami: {debtors.length} qarzdor
              </Badge>
            </div>
          </div>

          {/* Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Qarzdor qidirish..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Jami qarz miqdori</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {debtors.reduce((sum, debtor) => sum + (debtor.total_debt || 0), 0).toLocaleString()} so'm
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Kritik qarzdorlar</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {debtors.filter((d) => getDebtSeverity(d.total_debt, d.days_overdue).level === "critical").length}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">O'rtacha qarz</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {debtors.length > 0
                    ? Math.round(
                        debtors.reduce((sum, debtor) => sum + (debtor.total_debt || 0), 0) / debtors.length,
                      ).toLocaleString()
                    : 0}{" "}
                  so'm
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Debtors List */}
          <div className="grid gap-4">
            {filteredDebtors.map((debtor) => {
              const severity = getDebtSeverity(debtor.total_debt, debtor.days_overdue)
              return (
                <Card key={debtor.id} className={`border-l-4 ${severity.color}`}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                          <AlertTriangle className="h-6 w-6 text-red-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold">
                            {debtor.student?.first_name} {debtor.student?.last_name}
                          </h3>
                          <p className="text-sm text-muted-foreground">@{debtor.student?.username}</p>
                          <div className="flex items-center space-x-4 mt-1">
                            <div className="flex items-center space-x-1">
                              <Phone className="h-3 w-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">{debtor.student?.phone}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">{debtor.days_overdue} kun kechikish</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-lg font-bold text-red-600">{debtor.total_debt?.toLocaleString()} so'm</p>
                          <p className="text-sm text-muted-foreground">
                            So'nggi to'lov:{" "}
                            {debtor.last_payment_date
                              ? new Date(debtor.last_payment_date).toLocaleDateString()
                              : "Hech qachon"}
                          </p>
                          <Badge className={severity.color}>
                            {severity.level === "critical" ? "Kritik" : severity.level === "high" ? "Yuqori" : "O'rta"}{" "}
                            xavf
                          </Badge>
                        </div>

                        <div className="flex flex-col space-y-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => sendDebtorSms(debtor.student.id)}
                            disabled={sendingSms[debtor.student.id]}
                          >
                            <MessageSquare className="h-4 w-4 mr-1" />
                            {sendingSms[debtor.student.id] ? "Yuborilmoqda..." : "SMS yuborish"}
                          </Button>
                          <Button variant="outline" size="sm">
                            <Phone className="h-4 w-4 mr-1" />
                            Qo'ng'iroq qilish
                          </Button>
                        </div>
                      </div>
                    </div>

                    {debtor.overdue_invoices && debtor.overdue_invoices.length > 0 && (
                      <div className="mt-4 pt-4 border-t">
                        <p className="text-sm font-medium mb-2">Muddati o'tgan to'lovlar:</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {debtor.overdue_invoices.map((invoice) => (
                            <div key={invoice.id} className="text-xs p-2 bg-gray-50 rounded">
                              <div className="flex justify-between">
                                <span>#{invoice.id}</span>
                                <span className="font-medium">{invoice.amount?.toLocaleString()} so'm</span>
                              </div>
                              <div className="text-muted-foreground">
                                Muddat: {new Date(invoice.due_date).toLocaleDateString()}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filteredDebtors.length === 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    {debtors.length === 0 ? "Qarzdor o'quvchilar yo'q" : "Hech qanday qarzdor topilmadi"}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

export default AccountantDebtorsPage

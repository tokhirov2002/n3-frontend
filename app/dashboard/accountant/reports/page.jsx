"use client"
import { useState, useEffect } from "react"
import DashboardLayout from "../../../../components/layout/DashboardLayout"
import AccountantNavigation from "../../../../components/navigation/AccountantNavigation"
import ProtectedRoute from "../../../../components/auth/ProtectedRoute"
import { useAuth } from "../../../../contexts/AuthContext"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../../components/ui/card"
import { Button } from "../../../../components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../components/ui/select"
import { Calendar } from "../../../../components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "../../../../components/ui/popover"
import { Badge } from "../../../../components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../components/ui/tabs"
import { CalendarIcon, Download, BarChart3, TrendingUp, TrendingDown } from "lucide-react"
import { format } from "date-fns"
import { cn } from "../../../../lib/utils"

const AccountantReportsPage = () => {
  const { apiCall } = useAuth()
  const [reports, setReports] = useState({
    daily: null,
    monthly: null,
    yearly: null,
  })
  const [loading, setLoading] = useState(true)
  const [selectedPeriod, setSelectedPeriod] = useState("monthly")
  const [dateRange, setDateRange] = useState({
    from: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
    to: new Date(),
  })

  useEffect(() => {
    fetchReports()
  }, [selectedPeriod, dateRange])

  const fetchReports = async () => {
    try {
      const params = new URLSearchParams({
        period: selectedPeriod,
        from_date: format(dateRange.from, "yyyy-MM-dd"),
        to_date: format(dateRange.to, "yyyy-MM-dd"),
      })

      const response = await apiCall(`/payments/reports/?${params}`)
      if (response.ok) {
        const data = await response.json()
        setReports((prev) => ({
          ...prev,
          [selectedPeriod]: data,
        }))
      }
    } catch (error) {
      console.error("Error fetching reports:", error)
    } finally {
      setLoading(false)
    }
  }

  const exportReport = async (format) => {
    try {
      const params = new URLSearchParams({
        period: selectedPeriod,
        from_date: format(dateRange.from, "yyyy-MM-dd"),
        to_date: format(dateRange.to, "yyyy-MM-dd"),
        export_format: format,
      })

      const response = await apiCall(`/payments/reports/export/?${params}`)
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.style.display = "none"
        a.href = url
        a.download = `financial-report-${selectedPeriod}.${format}`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
      }
    } catch (error) {
      console.error("Error exporting report:", error)
    }
  }

  const currentReport = reports[selectedPeriod]

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["accountant"]}>
        <DashboardLayout navigation={<AccountantNavigation />} title="Hisobotlar">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["accountant"]}>
      <DashboardLayout navigation={<AccountantNavigation />} title="Moliyaviy hisobotlar">
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Moliyaviy hisobotlar</h2>
              <p className="text-muted-foreground">To'lovlar va daromadlar statistikasi</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" onClick={() => exportReport("excel")}>
                <Download className="h-4 w-4 mr-1" />
                Excel
              </Button>
              <Button variant="outline" onClick={() => exportReport("pdf")}>
                <Download className="h-4 w-4 mr-1" />
                PDF
              </Button>
            </div>
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex space-x-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Davr</label>
                  <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Kunlik</SelectItem>
                      <SelectItem value="monthly">Oylik</SelectItem>
                      <SelectItem value="yearly">Yillik</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Boshlanish sanasi</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-[240px] justify-start text-left font-normal",
                          !dateRange.from && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange.from ? format(dateRange.from, "PPP") : <span>Sanani tanlang</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={dateRange.from}
                        onSelect={(date) => setDateRange((prev) => ({ ...prev, from: date }))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Tugash sanasi</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-[240px] justify-start text-left font-normal",
                          !dateRange.to && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange.to ? format(dateRange.to, "PPP") : <span>Sanani tanlang</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={dateRange.to}
                        onSelect={(date) => setDateRange((prev) => ({ ...prev, to: date }))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </CardContent>
          </Card>

          {currentReport && (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Jami daromad</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">
                      {currentReport.total_revenue?.toLocaleString()} so'm
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground mt-1">
                      {currentReport.revenue_change > 0 ? (
                        <TrendingUp className="h-3 w-3 mr-1 text-green-600" />
                      ) : (
                        <TrendingDown className="h-3 w-3 mr-1 text-red-600" />
                      )}
                      {Math.abs(currentReport.revenue_change || 0)}% o'tgan davrdan
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">To'lovlar soni</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{currentReport.total_payments || 0}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      O'rtacha: {currentReport.average_payment?.toLocaleString()} so'm
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">To'lov qilgan o'quvchilar</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{currentReport.paying_students || 0}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Jami o'quvchilardan {currentReport.payment_rate || 0}%
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Qarzdorlar</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">
                      {currentReport.total_debt?.toLocaleString()} so'm
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {currentReport.debtors_count || 0} qarzdor o'quvchi
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Tabs defaultValue="overview" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="overview">Umumiy ko'rinish</TabsTrigger>
                  <TabsTrigger value="methods">To'lov usullari</TabsTrigger>
                  <TabsTrigger value="courses">Kurslar bo'yicha</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Kunlik to'lovlar</CardTitle>
                        <CardDescription>So'nggi 30 kun ichidagi to'lovlar</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {currentReport.daily_payments?.slice(0, 10).map((day, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <span className="text-sm">{day.date}</span>
                              <div className="flex items-center space-x-2">
                                <span className="text-sm font-medium">{day.amount?.toLocaleString()} so'm</span>
                                <Badge variant="outline">{day.count} ta</Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Eng faol o'quvchilar</CardTitle>
                        <CardDescription>Eng ko'p to'lov qilgan o'quvchilar</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {currentReport.top_paying_students?.slice(0, 10).map((student, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <div>
                                <span className="text-sm font-medium">
                                  {student.first_name} {student.last_name}
                                </span>
                                <p className="text-xs text-muted-foreground">{student.username}</p>
                              </div>
                              <div className="text-right">
                                <span className="text-sm font-medium">{student.total_paid?.toLocaleString()} so'm</span>
                                <p className="text-xs text-muted-foreground">{student.payments_count} to'lov</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="methods" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>To'lov usullari statistikasi</CardTitle>
                      <CardDescription>Har xil to'lov usullari bo'yicha taqsimot</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {currentReport.payment_methods?.map((method, index) => (
                          <div key={index} className="text-center p-4 border rounded-lg">
                            <div className="text-2xl font-bold">{method.percentage}%</div>
                            <div className="text-sm text-muted-foreground capitalize">{method.method}</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {method.amount?.toLocaleString()} so'm
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="courses" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Kurslar bo'yicha daromad</CardTitle>
                      <CardDescription>Har bir kurs bo'yicha to'lovlar statistikasi</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {currentReport.course_revenues?.map((course, index) => (
                          <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                              <h3 className="font-medium">{course.title}</h3>
                              <p className="text-sm text-muted-foreground">{course.active_students} faol o'quvchi</p>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-green-600">
                                {course.revenue?.toLocaleString()} so'm
                              </div>
                              <div className="text-sm text-muted-foreground">{course.payments_count} to'lov</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </>
          )}

          {!currentReport && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Tanlangan davr uchun ma'lumot topilmadi</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

export default AccountantReportsPage

"use client"
import DashboardLayout from "../../../components/layout/DashboardLayout"
import SuperAdminNavigation from "../../../components/navigation/SuperAdminNavigation"
import ProtectedRoute from "../../../components/auth/ProtectedRoute"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Users, BookOpen, GraduationCap, CreditCard } from "lucide-react"

const SuperAdminDashboard = () => {
  return (
    <ProtectedRoute allowedRoles={["superadmin"]}>
      <DashboardLayout navigation={<SuperAdminNavigation />} title="Super Administrator Dashboard">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Jami xodimlar</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
                <p className="text-xs text-muted-foreground">+2 o'tgan oydan</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Aktiv kurslar</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">+1 yangi kurs</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Aktiv guruhlar</CardTitle>
                <GraduationCap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">45</div>
                <p className="text-xs text-muted-foreground">+3 yangi guruh</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Oylik daromad</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₽45,231</div>
                <p className="text-xs text-muted-foreground">+20.1% o'tgan oydan</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>So'nggi faoliyat</CardTitle>
                <CardDescription>Tizimda so'nggi o'zgarishlar</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Yangi o'quvchi qo'shildi</p>
                      <p className="text-xs text-muted-foreground">5 daqiqa oldin</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">To'lov qabul qilindi</p>
                      <p className="text-xs text-muted-foreground">15 daqiqa oldin</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Yangi guruh yaratildi</p>
                      <p className="text-xs text-muted-foreground">1 soat oldin</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tezkor havolalar</CardTitle>
                <CardDescription>Tez-tez ishlatiladigan funksiyalar</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <button className="p-4 text-left border rounded-lg hover:bg-gray-50">
                    <div className="font-medium">Yangi xodim</div>
                    <div className="text-sm text-muted-foreground">Xodim qo'shish</div>
                  </button>
                  <button className="p-4 text-left border rounded-lg hover:bg-gray-50">
                    <div className="font-medium">Yangi kurs</div>
                    <div className="text-sm text-muted-foreground">Kurs yaratish</div>
                  </button>
                  <button className="p-4 text-left border rounded-lg hover:bg-gray-50">
                    <div className="font-medium">SMS yuborish</div>
                    <div className="text-sm text-muted-foreground">Ommaviy xabar</div>
                  </button>
                  <button className="p-4 text-left border rounded-lg hover:bg-gray-50">
                    <div className="font-medium">Hisobot</div>
                    <div className="text-sm text-muted-foreground">Statistika ko'rish</div>
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

export default SuperAdminDashboard

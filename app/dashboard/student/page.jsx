"use client"
import DashboardLayout from "../../../components/layout/DashboardLayout"
import StudentNavigation from "../../../components/navigation/StudentNavigation"
import ProtectedRoute from "../../../components/auth/ProtectedRoute"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { ClipboardCheck, Trophy, CheckSquare, Calendar } from "lucide-react"

const StudentDashboard = () => {
  return (
    <ProtectedRoute allowedRoles={["student"]}>
      <DashboardLayout navigation={<StudentNavigation />} title="O'quvchi Dashboard">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Davomat</CardTitle>
                <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">92%</div>
                <p className="text-xs text-muted-foreground">Bu oyda qatnashish</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">O'rtacha ball</CardTitle>
                <Trophy className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.7</div>
                <p className="text-xs text-muted-foreground">Barcha imtihonlar bo'yicha</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Vazifalar</CardTitle>
                <CheckSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">Bajarilmagan vazifalar</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Keyingi dars</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Ertaga</div>
                <p className="text-xs text-muted-foreground">14:00 da</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Dars jadvali</CardTitle>
                <CardDescription>Bu haftaning dars jadvali</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Dushanba - React.js</p>
                      <p className="text-sm text-muted-foreground">14:00 - 16:00 | 102-xona</p>
                    </div>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Tugallandi</span>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Chorshanba - JavaScript</p>
                      <p className="text-sm text-muted-foreground">14:00 - 16:00 | 102-xona</p>
                    </div>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Keyingi</span>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Juma - Loyiha ishlash</p>
                      <p className="text-sm text-muted-foreground">14:00 - 16:00 | 102-xona</p>
                    </div>
                    <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">Rejalashtirilgan</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>So'nggi natijalar</CardTitle>
                <CardDescription>Imtihon va vazifa natijalari</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">JavaScript asoslari</p>
                      <p className="text-sm text-muted-foreground">Imtihon</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-green-600">5.0</p>
                      <p className="text-xs text-muted-foreground">A'lo</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">React komponenti</p>
                      <p className="text-sm text-muted-foreground">Vazifa</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-blue-600">4.5</p>
                      <p className="text-xs text-muted-foreground">Yaxshi</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">HTML/CSS loyiha</p>
                      <p className="text-sm text-muted-foreground">Vazifa</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-orange-600">Kutilmoqda</p>
                      <p className="text-xs text-muted-foreground">Tekshirilmoqda</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

export default StudentDashboard

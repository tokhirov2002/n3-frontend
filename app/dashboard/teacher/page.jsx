"use client"
import DashboardLayout from "../../../components/layout/DashboardLayout"
import TeacherNavigation from "../../../components/navigation/TeacherNavigation"
import ProtectedRoute from "../../../components/auth/ProtectedRoute"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { GraduationCap, Users, ClipboardCheck, Trophy } from "lucide-react"

const TeacherDashboard = () => {
  return (
    <ProtectedRoute allowedRoles={["teacher"]}>
      <DashboardLayout navigation={<TeacherNavigation />} title="O'qituvchi Dashboard">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Mening guruhlarim</CardTitle>
                <GraduationCap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">5</div>
                <p className="text-xs text-muted-foreground">Aktiv guruhlar</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Jami o'quvchilar</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">67</div>
                <p className="text-xs text-muted-foreground">Barcha guruhlarda</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Bugungi davomat</CardTitle>
                <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">85%</div>
                <p className="text-xs text-muted-foreground">Qatnashish foizi</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Imtihonlar</CardTitle>
                <Trophy className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">Rejalashtirilgan</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Bugungi darslar</CardTitle>
                <CardDescription>Bugun o'tiladigan darslar jadvali</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Frontend Development - Guruh A</p>
                      <p className="text-sm text-muted-foreground">9:00 - 11:00 | 101-xona</p>
                    </div>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Tugallandi</span>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">React.js - Guruh B</p>
                      <p className="text-sm text-muted-foreground">14:00 - 16:00 | 102-xona</p>
                    </div>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Keyingi</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Vazifalar</CardTitle>
                <CardDescription>Bajarilishi kerak bo'lgan vazifalar</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" className="rounded" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Guruh A uchun imtihon yaratish</p>
                      <p className="text-xs text-muted-foreground">Muddat: Ertaga</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" className="rounded" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">O'tgan hafta davomatini tekshirish</p>
                      <p className="text-xs text-muted-foreground">Muddat: 2 kun</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <div className="flex-1">
                      <p className="text-sm font-medium line-through">Dars rejasini tayyorlash</p>
                      <p className="text-xs text-muted-foreground">Bajarildi</p>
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

export default TeacherDashboard

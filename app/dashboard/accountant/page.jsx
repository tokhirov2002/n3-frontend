"use client"
import DashboardLayout from "../../../components/layout/DashboardLayout"
import AccountantNavigation from "../../../components/navigation/AccountantNavigation"
import ProtectedRoute from "../../../components/auth/ProtectedRoute"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { CreditCard, AlertTriangle, TrendingUp, Users } from "lucide-react"

const AccountantDashboard = () => {
  return (
    <ProtectedRoute allowedRoles={["accountant"]}>
      <DashboardLayout navigation={<AccountantNavigation />} title="Hisobchi Dashboard">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Bugungi to'lovlar</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₽12,450</div>
                <p className="text-xs text-muted-foreground">+15% kechagidan</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Qarzdorlar</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">23</div>
                <p className="text-xs text-muted-foreground">Jami qarzdor o'quvchilar</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Oylik daromad</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₽245,680</div>
                <p className="text-xs text-muted-foreground">+8.2% o'tgan oydan</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">To'lov kutayotganlar</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">45</div>
                <p className="text-xs text-muted-foreground">Bu hafta to'lashi kerak</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>So'nggi to'lovlar</CardTitle>
                <CardDescription>Bugun qabul qilingan to'lovlar</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Aliyev Sardor</p>
                      <p className="text-sm text-muted-foreground">Frontend Development</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-green-600">₽800,000</p>
                      <p className="text-xs text-muted-foreground">10:30</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Karimova Malika</p>
                      <p className="text-sm text-muted-foreground">UI/UX Design</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-green-600">₽750,000</p>
                      <p className="text-xs text-muted-foreground">09:15</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Qarzdorlar ro'yxati</CardTitle>
                <CardDescription>To'lov muddati o'tgan o'quvchilar</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg border-red-200">
                    <div>
                      <p className="font-medium">Toshmatov Jasur</p>
                      <p className="text-sm text-muted-foreground">Backend Development</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-red-600">₽400,000</p>
                      <p className="text-xs text-muted-foreground">5 kun kechikish</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg border-orange-200">
                    <div>
                      <p className="font-medium">Nazarova Dilnoza</p>
                      <p className="text-sm text-muted-foreground">Mobile Development</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-orange-600">₽600,000</p>
                      <p className="text-xs text-muted-foreground">2 kun kechikish</p>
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

export default AccountantDashboard

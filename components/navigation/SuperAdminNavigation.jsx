"use client"
import { useRouter } from "next/navigation"
import { Button } from "../ui/button"
import {
  Users,
  BookOpen,
  Building,
  Calendar,
  GraduationCap,
  CreditCard,
  ClipboardCheck,
  Trophy,
  MessageSquare,
  CheckSquare,
  Settings,
  BarChart3,
  Home,
} from "lucide-react"

const SuperAdminNavigation = () => {
  const router = useRouter()

  const navigationItems = [
    { icon: Home, label: "Bosh sahifa", path: "/dashboard/superadmin" },
    { icon: Users, label: "Xodimlar", path: "/dashboard/superadmin/employees" },
    { icon: BookOpen, label: "Kurslar", path: "/dashboard/superadmin/courses" },
    { icon: Building, label: "Xonalar", path: "/dashboard/superadmin/rooms" },
    { icon: Calendar, label: "Dars jadvali", path: "/dashboard/superadmin/schedule" },
    { icon: GraduationCap, label: "Guruhlar", path: "/dashboard/superadmin/groups" },
    { icon: Users, label: "O'quvchilar", path: "/dashboard/superadmin/students" },
    { icon: CreditCard, label: "To'lovlar", path: "/dashboard/superadmin/payments" },
    { icon: ClipboardCheck, label: "Davomat", path: "/dashboard/superadmin/attendance" },
    { icon: Trophy, label: "Imtihonlar", path: "/dashboard/superadmin/exams" },
    { icon: MessageSquare, label: "Xabarlar", path: "/dashboard/superadmin/messages" },
    { icon: CheckSquare, label: "Vazifalar", path: "/dashboard/superadmin/tasks" },
    { icon: BarChart3, label: "Hisobotlar", path: "/dashboard/superadmin/reports" },
    { icon: Settings, label: "Sozlamalar", path: "/dashboard/superadmin/settings" },
  ]

  return (
    <div className="space-y-2">
      {navigationItems.map((item) => (
        <Button key={item.path} variant="ghost" className="w-full justify-start" onClick={() => router.push(item.path)}>
          <item.icon className="mr-2 h-4 w-4" />
          {item.label}
        </Button>
      ))}
    </div>
  )
}

export default SuperAdminNavigation

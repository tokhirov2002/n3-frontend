"use client"
import { useRouter } from "next/navigation"
import { Button } from "../ui/button"
import { Home, GraduationCap, ClipboardCheck, Trophy, CheckSquare, Users, BarChart3 } from "lucide-react"

const TeacherNavigation = () => {
  const router = useRouter()

  const navigationItems = [
    { icon: Home, label: "Bosh sahifa", path: "/dashboard/teacher" },
    { icon: GraduationCap, label: "Mening guruhlarim", path: "/dashboard/teacher/groups" },
    { icon: ClipboardCheck, label: "Davomat", path: "/dashboard/teacher/attendance" },
    { icon: Trophy, label: "Imtihonlar", path: "/dashboard/teacher/exams" },
    { icon: CheckSquare, label: "Vazifalar", path: "/dashboard/teacher/tasks" },
    { icon: Users, label: "O'quvchilar", path: "/dashboard/teacher/students" },
    { icon: BarChart3, label: "Statistika", path: "/dashboard/teacher/statistics" },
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

export default TeacherNavigation

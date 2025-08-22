"use client"
import { useRouter } from "next/navigation"
import { Button } from "../ui/button"
import { Home, ClipboardCheck, Trophy, CheckSquare, CreditCard, MessageSquare, User } from "lucide-react"

const StudentNavigation = () => {
  const router = useRouter()

  const navigationItems = [
    { icon: Home, label: "Bosh sahifa", path: "/dashboard/student" },
    { icon: ClipboardCheck, label: "Davomat", path: "/dashboard/student/attendance" },
    { icon: Trophy, label: "Imtihon natijalari", path: "/dashboard/student/exams" },
    { icon: CheckSquare, label: "Vazifalar", path: "/dashboard/student/tasks" },
    { icon: CreditCard, label: "To'lovlar", path: "/dashboard/student/payments" },
    { icon: MessageSquare, label: "Xabarlar", path: "/dashboard/student/messages" },
    { icon: User, label: "Profil", path: "/dashboard/student/profile" },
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

export default StudentNavigation

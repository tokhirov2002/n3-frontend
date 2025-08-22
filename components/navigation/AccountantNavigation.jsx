"use client"
import { useRouter } from "next/navigation"
import { Button } from "../ui/button"
import { Home, CreditCard, Users, AlertTriangle, BarChart3, MessageSquare, Settings } from "lucide-react"

const AccountantNavigation = () => {
  const router = useRouter()

  const navigationItems = [
    { icon: Home, label: "Bosh sahifa", path: "/dashboard/accountant" },
    { icon: CreditCard, label: "To'lovlar", path: "/dashboard/accountant/payments" },
    { icon: AlertTriangle, label: "Qarzdorlar", path: "/dashboard/accountant/debtors" },
    { icon: Users, label: "O'quvchilar", path: "/dashboard/accountant/students" },
    { icon: BarChart3, label: "Hisobotlar", path: "/dashboard/accountant/reports" },
    { icon: MessageSquare, label: "SMS xabarlar", path: "/dashboard/accountant/messages" },
    { icon: Settings, label: "Sozlamalar", path: "/dashboard/accountant/settings" },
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

export default AccountantNavigation

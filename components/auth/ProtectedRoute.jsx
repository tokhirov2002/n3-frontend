"use client"
import { useAuth } from "../../contexts/AuthContext"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push("/auth")
        return
      }

      if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
        // Redirect to appropriate dashboard based on user role
        switch (user?.role) {
          case "superadmin":
            router.push("/dashboard/superadmin")
            break
          case "administrator":
            router.push("/dashboard/admin")
            break
          case "teacher":
            router.push("/dashboard/teacher")
            break
          case "accountant":
            router.push("/dashboard/accountant")
            break
          case "student":
            router.push("/dashboard/student")
            break
          default:
            router.push("/auth")
        }
      }
    }
  }, [user, loading, isAuthenticated, allowedRoles, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return null
  }

  return children
}

export default ProtectedRoute

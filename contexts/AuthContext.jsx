"use client"

import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState(null)

  // API base URL - adjust according to your Django backend
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

  useEffect(() => {
    // Check for stored token on app load
    const storedToken = localStorage.getItem("access_token")
    const storedUser = localStorage.getItem("user_data")

    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (username, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || "Login failed")
      }

      const data = await response.json()

      // Store tokens and user data
      localStorage.setItem("access_token", data.access)
      localStorage.setItem("refresh_token", data.refresh)
      localStorage.setItem("user_data", JSON.stringify(data.user))

      setToken(data.access)
      setUser(data.user)

      return { success: true, user: data.user }
    } catch (error) {
      console.error("Login error:", error)
      return { success: false, error: error.message }
    }
  }

  const register = async (userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || "Registration failed")
      }

      const data = await response.json()
      return { success: true, message: data.message }
    } catch (error) {
      console.error("Registration error:", error)
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")
    localStorage.removeItem("user_data")
    setToken(null)
    setUser(null)
  }

  const refreshToken = async () => {
    try {
      const refreshToken = localStorage.getItem("refresh_token")
      if (!refreshToken) {
        throw new Error("No refresh token available")
      }

      const response = await fetch(`${API_BASE_URL}/auth/token/refresh/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ refresh: refreshToken }),
      })

      if (!response.ok) {
        throw new Error("Token refresh failed")
      }

      const data = await response.json()
      localStorage.setItem("access_token", data.access)
      setToken(data.access)

      return data.access
    } catch (error) {
      console.error("Token refresh error:", error)
      logout()
      return null
    }
  }

  // API helper function with automatic token refresh
  const apiCall = async (endpoint, options = {}) => {
    const url = `${API_BASE_URL}${endpoint}`
    const headers = {
      "Content-Type": "application/json",
      ...options.headers,
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    try {
      let response = await fetch(url, {
        ...options,
        headers,
      })

      // If token expired, try to refresh
      if (response.status === 401 && token) {
        const newToken = await refreshToken()
        if (newToken) {
          headers.Authorization = `Bearer ${newToken}`
          response = await fetch(url, {
            ...options,
            headers,
          })
        }
      }

      return response
    } catch (error) {
      console.error("API call error:", error)
      throw error
    }
  }

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    apiCall,
    isAuthenticated: !!user,
    isSuperAdmin: user?.role === "superadmin",
    isAdmin: user?.role === "administrator",
    isTeacher: user?.role === "teacher",
    isAccountant: user?.role === "accountant",
    isStudent: user?.role === "student",
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

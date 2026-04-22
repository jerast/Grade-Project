"use client"

import { createContext, useEffect, useMemo, useState } from "react"

const AUTH_STORAGE_KEY = "aura-admin-auth"
const VALID_EMAIL = "admin@gmail.com"
const VALID_PASSWORD = "admin123"

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    try {
      const storedUser = window.localStorage.getItem(AUTH_STORAGE_KEY)

      if (storedUser) {
        setUser(JSON.parse(storedUser))
      }
    } catch {
      window.localStorage.removeItem(AUTH_STORAGE_KEY)
    } finally {
      setIsHydrated(true)
    }
  }, [])

  function login(email, password) {
    const normalizedEmail = email.trim().toLowerCase()

    if (normalizedEmail !== VALID_EMAIL || password !== VALID_PASSWORD) {
      return false
    }

    const nextUser = {
      email: VALID_EMAIL,
      name: "Administrador",
      initials: "AD",
    }

    setUser(nextUser)
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser))
    return true
  }

  function logout() {
    setUser(null)
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isHydrated,
      login,
      logout,
    }),
    [user, isHydrated]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

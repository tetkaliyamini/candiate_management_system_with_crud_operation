"use client"

import { useState, useCallback, useEffect } from "react"

interface AuthState {
  token: string | null
  email: string | null
  role: string | null
  isLoading: boolean
  error: string | null
}

export function useAuth() {
  const [auth, setAuth] = useState<AuthState>({
    token: null,
    email: null,
    role: null,
    isLoading: true,
    error: null,
  })

  useEffect(() => {
    const stored = localStorage.getItem("auth")
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setAuth((prev) => ({ ...prev, ...parsed, isLoading: false }))
      } catch {
        setAuth((prev) => ({ ...prev, isLoading: false }))
      }
    } else {
      setAuth((prev) => ({ ...prev, isLoading: false }))
    }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    setAuth((prev) => ({ ...prev, isLoading: true, error: null }))
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      if (!res.ok) {
        throw new Error("Login failed")
      }

      const data = await res.json()
      const newAuth = { token: data.token, email: data.email, role: data.role, isLoading: false, error: null }
      setAuth(newAuth)
      localStorage.setItem("auth", JSON.stringify(newAuth))
      return data
    } catch (error: any) {
      setAuth((prev) => ({ ...prev, isLoading: false, error: error.message }))
      throw error
    }
  }, [])

  const register = useCallback(async (email: string, password: string) => {
    setAuth((prev) => ({ ...prev, isLoading: true, error: null }))
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      if (!res.ok) {
        throw new Error("Registration failed")
      }

      const data = await res.json()
      const newAuth = { token: data.token, email: data.email, role: "user", isLoading: false, error: null }
      setAuth(newAuth)
      localStorage.setItem("auth", JSON.stringify(newAuth))
      return data
    } catch (error: any) {
      setAuth((prev) => ({ ...prev, isLoading: false, error: error.message }))
      throw error
    }
  }, [])

  const logout = useCallback(() => {
    setAuth({ token: null, email: null, role: null, isLoading: false, error: null })
    localStorage.removeItem("auth")
  }, [])

  return { ...auth, login, register, logout }
}

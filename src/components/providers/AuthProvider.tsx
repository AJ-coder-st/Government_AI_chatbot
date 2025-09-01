"use client"
import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { api, setToken } from '@/lib/api'

export type User = { name: string; email?: string; phone?: string; aadhaar?: string }

type AuthContextType = {
  user: User | null
  loading: boolean
  login: (payload: { email?: string; password?: string; phone?: string; otp?: string; aadhaar?: string }) => Promise<void>
  signup: (payload: { name: string; email: string; phone?: string; password: string }) => Promise<void>
  reset: (payload: { emailOrPhone: string }) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const login = useCallback(async ({ email, password }: { email?: string; password?: string }) => {
    if (!email || !password) throw new Error('Email and password required')
    setLoading(true)
    try {
      const res = await api.login({ email, password })
      setToken(res.token)
      setUser(res.user)
      router.push('/dashboard')
    } finally {
      setLoading(false)
    }
  }, [router])

  const signup = useCallback(async ({ name, email, password }: { name: string; email: string; password: string }) => {
    setLoading(true)
    try {
      const res = await api.register({ name, email, password })
      setToken(res.token)
      setUser(res.user)
      router.push('/dashboard')
    } finally {
      setLoading(false)
    }
  }, [router])

  const reset = useCallback(async () => {
    // Placeholder: backend reset route not implemented yet
    return Promise.resolve()
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    router.push('/')
  }, [router])

  const value = useMemo(() => ({ user, loading, login, signup, reset, logout }), [user, loading, login, signup, reset, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

import React, { createContext, useContext, useState, useEffect } from 'react'
import * as SecureStore from 'expo-secure-store'
import type { AuthResponse, LoginRequest, RegisterRequest } from '../types'
import client from '../api/client'

interface AuthState {
  token: string | null
  user: AuthResponse | null
  loading: boolean
  login: (data: LoginRequest) => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  logout: () => Promise<void>
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthState | null>(null)

function isAuthResponse(value: unknown): value is AuthResponse {
  if (!value || typeof value !== 'object') return false

  const candidate = value as Partial<AuthResponse>
  return (
    typeof candidate.token === 'string' &&
    typeof candidate.id === 'number' &&
    typeof candidate.name === 'string' &&
    typeof candidate.email === 'string' &&
    (candidate.role === 'STUDENT' || candidate.role === 'MENTOR')
  )
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthResponse | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // Carga inicial de sesión desde SecureStore
  useEffect(() => {
    async function loadAuth() {
      try {
        const storedUser = await SecureStore.getItemAsync('user')
        if (storedUser) {
          const parsed = JSON.parse(storedUser)
          if (isAuthResponse(parsed)) {
            setUser(parsed)
            setToken(parsed.token)
          }
        }
      } catch (e) {
        console.warn('Error al cargar la autenticación guardada', e)
      } finally {
        setLoading(false)
      }
    }
    loadAuth()
  }, [])

  const login = async (data: LoginRequest) => {
    // LLamada a API
    const res = await client.post<AuthResponse>('/auth/login', data)
    const auth = res.data
    
    // Almacenamiento seguro
    await SecureStore.setItemAsync('token', auth.token)
    await SecureStore.setItemAsync('user', JSON.stringify(auth))
    
    setToken(auth.token)
    setUser(auth)
  }

  const register = async (data: RegisterRequest) => {
    // Llamada a API
    await client.post('/auth/register', data)
    // Auto-login tras el registro
    await login({ email: data.email, password: data.password })
  }

  const logout = async () => {
    await SecureStore.deleteItemAsync('token')
    await SecureStore.deleteItemAsync('user')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!token && !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

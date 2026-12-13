import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import { apiClient, TOKEN_STORAGE_KEY } from '../api/client'

export interface AuthUser {
  id: string
  fullName: string
  email: string
  phone?: string | null
  profileImage?: string | null
  role: 'adopter' | 'shelter' | 'admin'
  shelterName?: string | null
  createdAt?: string
  updatedAt?: string
}

export interface RegisterPayload {
  fullName: string
  email: string
  password: string
  phone?: string
  role?: 'adopter' | 'shelter'
  shelterName?: string
}

interface AuthContextType {
  user: AuthUser | null
  token: string | null
  loading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<AuthUser>
  register: (payload: RegisterPayload) => Promise<AuthUser>
  logout: () => void
  refreshUser: () => Promise<AuthUser | null>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_STORAGE_KEY)
  )
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState<boolean>(() => Boolean(token))

  const refreshUser = useCallback(async (): Promise<AuthUser | null> => {
    const activeToken = localStorage.getItem(TOKEN_STORAGE_KEY)

    if (!activeToken) {
      setUser(null)
      setToken(null)
      setLoading(false)
      return null
    }

    try {
      const { data } = await apiClient.get<AuthUser>('/users/me')
      setUser(data)
      setToken(activeToken)
      return data
    } catch {
      localStorage.removeItem(TOKEN_STORAGE_KEY)
      setUser(null)
      setToken(null)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (token) {
      void refreshUser()
    } else {
      setLoading(false)
    }
  }, [token, refreshUser])

  const login = async (email: string, password: string): Promise<AuthUser> => {
    const { data } = await apiClient.post<{
      access_token: string
      user: AuthUser
    }>('/auth/login', { email, password })

    localStorage.setItem(TOKEN_STORAGE_KEY, data.access_token)
    setToken(data.access_token)
    setUser(data.user)
    return data.user
  }

  const register = async (payload: RegisterPayload): Promise<AuthUser> => {
    const { data } = await apiClient.post<{
      message: string
      access_token?: string
      user: AuthUser
    }>('/auth/register', payload)

    if (data.access_token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, data.access_token)
      setToken(data.access_token)
      setUser(data.user)
    }

    return data.user
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY)
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}

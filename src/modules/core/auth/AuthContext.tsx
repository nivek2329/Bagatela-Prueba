import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type UserRole = 'usuario' | 'admin'

export interface UserSession {
  name: string
  email: string
  role: UserRole
}

interface AuthContextValue {
  user: UserSession | null
  isAdmin: boolean
  loginAs: (role: UserRole, customName?: string, customEmail?: string) => void
  logout: () => void
}

const STORAGE_KEY = 'bagatela_session_v1'

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as UserSession) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
      } else {
        localStorage.removeItem(STORAGE_KEY)
      }
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, [user])

  const loginAs = (role: UserRole, customName?: string, customEmail?: string) => {
    if (role === 'admin') {
      setUser({
        name: customName?.trim() || 'Administrador Bagatela',
        email: customEmail?.trim() || 'admin@bagatela.co',
        role: 'admin',
      })
    } else {
      setUser({
        name: customName?.trim() || 'Cliente Bagatela',
        email: customEmail?.trim() || 'cliente@bagatela.co',
        role: 'usuario',
      })
    }
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, isAdmin: user?.role === 'admin', loginAs, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}

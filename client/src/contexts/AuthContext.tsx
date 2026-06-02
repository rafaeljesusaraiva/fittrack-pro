import React, { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../lib/api'

export interface AuthContextType {
  isAuthenticated: boolean
  isLoading: boolean
  pinExists: boolean
  login: (pin: string, isSetup?: boolean) => Promise<boolean>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [pinExists, setPinExists] = useState(false)

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      const status = await api.getAuthStatus()
      setIsAuthenticated(status.isAuthenticated)
      setPinExists(status.hasPin)
    } catch (error) {
      console.error('Error checking auth status:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (pin: string, isSetup = false): Promise<boolean> => {
    try {
      if (isSetup) {
        await api.setupPin(pin)
      } else {
        await api.login(pin)
      }
      setIsAuthenticated(true)
      setPinExists(true)
      return true
    } catch (error) {
      console.error(`Auth error (isSetup=${isSetup}):`, error)
      return false
    }
  }

  const logout = async () => {
    try {
      await api.logout()
      setIsAuthenticated(false)
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, pinExists, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
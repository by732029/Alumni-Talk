import { createContext, useCallback, useEffect, useState } from 'react'
import api from '../services/api'

export const AuthContext = createContext(null)

const TOKEN_KEY = 'alumniTalk.token'
const USER_KEY = 'alumniTalk.user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  // Rehydrate session on page load / refresh.
  useEffect(() => {
    const storedToken = localStorage.getItem(TOKEN_KEY)
    const storedUser = localStorage.getItem(USER_KEY)
    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const persistSession = useCallback((authResponse) => {
    const { token: newToken, ...userInfo } = authResponse
    localStorage.setItem(TOKEN_KEY, newToken)
    localStorage.setItem(USER_KEY, JSON.stringify(userInfo))
    setToken(newToken)
    setUser(userInfo)
  }, [])

  const login = useCallback(async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    persistSession(data)
    return data
  }, [persistSession])

  const register = useCallback(async (payload) => {
    const { data } = await api.post('/auth/register', payload)
    persistSession(data)
    return data
  }, [persistSession])

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setToken(null)
    setUser(null)
  }, [])

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token),
    loading,
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

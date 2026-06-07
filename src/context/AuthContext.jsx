import { createContext, useContext, useState, useEffect } from 'react'
import { USERS } from '../data/dummy'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('edu_user')
    const dark = localStorage.getItem('edu_dark') === 'true'
    if (stored) setUser(JSON.parse(stored))
    if (dark) {
      setDarkMode(true)
      document.documentElement.classList.add('dark')
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    const found = USERS.find(u => u.email === email && u.password === password)
    if (found) {
      const { password: _, ...safeUser } = found
      setUser(safeUser)
      localStorage.setItem('edu_user', JSON.stringify(safeUser))
      return { success: true, user: safeUser }
    }
    return { success: false, message: 'Invalid credentials' }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('edu_user')
  }

  const toggleDark = () => {
    setDarkMode(d => {
      const next = !d
      localStorage.setItem('edu_dark', next)
      document.documentElement.classList.toggle('dark', next)
      return next
    })
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, darkMode, toggleDark }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

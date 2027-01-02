import { useEffect, useState } from 'react'
import {
  fetchCurrentUser,
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from '../services/authService'
import { AuthContext } from './useAuth'

// AuthProvider shares Sanctum login state across the whole React app.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser())

  // Verify saved Sanctum token with backend when the app loads
  useEffect(() => {
    let active = true
    fetchCurrentUser().then((verifiedUser) => {
      if (active) {
        setUser(verifiedUser)
      }
    })
    return () => {
      active = false
    }
  }, [])

  async function login(email, password, rememberMe = true) {
    const loggedInUser = await loginUser(email, password, rememberMe)
    setUser(loggedInUser)
    return loggedInUser
  }

  async function register(formData) {
    const newUser = await registerUser(formData)
    setUser(newUser)
    return newUser
  }

  async function logout() {
    await logoutUser()
    setUser(null)
  }

  const value = {
    user,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

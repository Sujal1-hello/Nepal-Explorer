import { useState } from 'react'
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from '../services/authService'
import { AuthContext } from './useAuth'

// AuthProvider shares login state across the whole React app.
// MOCK ONLY: Currently reads/writes localStorage through authService.js.
// Later, replace authService calls with Laravel Sanctum API requests.
export function AuthProvider({ children }) {
  // Load saved user from localStorage when the app first starts
  const [user, setUser] = useState(() => getCurrentUser())

  // Log in and update React state
  function login(email, password) {
    const loggedInUser = loginUser(email, password)
    setUser(loggedInUser)
    return loggedInUser
  }

  // Register a new user and log them in right away
  function register(formData) {
    const newUser = registerUser(formData)
    setUser(newUser)
    return newUser
  }

  // Log out and clear React state
  function logout() {
    logoutUser()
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

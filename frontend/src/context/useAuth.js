import { createContext, useContext } from 'react'

// Shared context object holding user data and auth functions
export const AuthContext = createContext(null)

// Custom hook so any component can easily access auth state
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider')
  }
  return context
}

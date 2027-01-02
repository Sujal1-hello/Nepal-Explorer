// Real Laravel Sanctum authentication service (WBS 1.3.1.1).
import api, { getAuthToken } from './api'

const TOKEN_KEY = 'nepal_explorer_token'
const USER_KEY = 'nepal_explorer_user'

function saveSession(token, user, rememberMe = true) {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
  sessionStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(USER_KEY)

  const storage = rememberMe ? localStorage : sessionStorage
  storage.setItem(TOKEN_KEY, token)
  storage.setItem(USER_KEY, JSON.stringify(user))
}

function clearSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
  sessionStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(USER_KEY)
}

// Extract a clear user-friendly error message from an Axios/Laravel response
function extractErrorMessage(error, fallbackMessage) {
  const data = error.response?.data
  if (data?.errors) {
    const firstField = Object.keys(data.errors)[0]
    if (firstField && data.errors[firstField]?.[0]) {
      return data.errors[firstField][0]
    }
  }
  if (data?.message) {
    return data.message
  }
  return fallbackMessage
}

// Read cached user on startup if a token is saved
export function getCurrentUser() {
  if (!getAuthToken()) {
    return null
  }
  const raw = localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY)
  if (!raw) {
    return null
  }
  try {
    return JSON.parse(raw)
  } catch {
    clearSession()
    return null
  }
}

// Verify saved Sanctum token with GET /api/user
export async function fetchCurrentUser() {
  if (!getAuthToken()) {
    return null
  }
  try {
    const response = await api.get('/user')
    const user = response.data.user
    const rememberMe = Boolean(localStorage.getItem(TOKEN_KEY))
    saveSession(getAuthToken(), user, rememberMe)
    return user
  } catch {
    clearSession()
    return null
  }
}

// Register a new Tourist or Guide account via POST /api/register
export async function registerUser(formData) {
  try {
    const response = await api.post('/register', formData)
    const { user, token } = response.data
    saveSession(token, user, true)
    return user
  } catch (error) {
    throw new Error(
      extractErrorMessage(error, 'Unable to create account. Please try again.')
    )
  }
}

// Log in via POST /api/login
export async function loginUser(email, password, rememberMe = true) {
  try {
    const response = await api.post('/login', { email, password })
    const { user, token } = response.data
    saveSession(token, user, rememberMe)
    return user
  } catch (error) {
    throw new Error(
      extractErrorMessage(error, 'Invalid email or password.')
    )
  }
}

// Log out via POST /api/logout and clear local token
export async function logoutUser() {
  try {
    if (getAuthToken()) {
      await api.post('/logout')
    }
  } catch {
    // Always clear local session even if server token already expired
  } finally {
    clearSession()
  }
}

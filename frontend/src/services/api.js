import axios from 'axios'

const TOKEN_KEY = 'nepal_explorer_token'

// Read saved Sanctum Bearer token from localStorage or sessionStorage
export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY)
}

// Shared Axios instance for the Laravel 11 REST API
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

// Attach Bearer token automatically on every outgoing request
api.interceptors.request.use((config) => {
  const token = getAuthToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api

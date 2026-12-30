// Authentication service for WBS 1.3.1.1.
// No mock login is active here — replace these functions with real
// Laravel Sanctum API calls later:
// (POST /api/register, POST /api/login, POST /api/logout, GET /api/user).

const SESSION_KEY = 'nepal_explorer_session'

// Always return null and clear any old session saved in localStorage
export function getCurrentUser() {
  localStorage.removeItem(SESSION_KEY)
  return null
}

// Placeholder register function (does not create local mock accounts)
export function registerUser() {
  throw new Error('Unable to create account right now. Please try again later.')
}

// Placeholder login function (does not log anyone in without a backend)
export function loginUser() {
  throw new Error('Invalid email or password.')
}

// Clear saved session
export function logoutUser() {
  localStorage.removeItem(SESSION_KEY)
}

import { createContext, useContext, useState } from 'react'
import {
  clearCurrentUser,
  getCurrentUser,
  getUsers,
  saveCurrentUser,
  saveUsers,
} from '../utils/storage'

const AuthContext = createContext(null)

/**
 * Provides demonstration-only authentication state backed by browser LocalStorage.
 * Not intended as secure real-world authentication or authorization.
 */
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    // Ensure demo accounts exist in LocalStorage on first load
    getUsers()
    return getCurrentUser()
  })

  const registerStudent = ({ name, email, password }) => {
    const trimmedEmail = email.trim().toLowerCase()
    const trimmedName = name.trim()
    const users = getUsers()

    const alreadyExists = users.some((u) => u.email.toLowerCase() === trimmedEmail)
    if (alreadyExists) {
      return { ok: false, message: 'An account with this email already exists.' }
    }

    const newUser = {
      id: `student-${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      password,
      role: 'student',
    }

    const updatedUsers = [...users, newUser]
    saveUsers(updatedUsers)

    const sessionUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    }
    saveCurrentUser(sessionUser)
    setCurrentUser(sessionUser)

    return { ok: true, user: sessionUser }
  }

  const loginUser = ({ email, password }) => {
    const trimmedEmail = email.trim().toLowerCase()
    const users = getUsers()

    const matchedUser = users.find(
      (u) => u.email.toLowerCase() === trimmedEmail && u.password === password
    )

    if (!matchedUser) {
      return { ok: false, message: 'Invalid email or password.' }
    }

    const sessionUser = {
      id: matchedUser.id,
      name: matchedUser.name,
      email: matchedUser.email,
      role: matchedUser.role,
    }
    saveCurrentUser(sessionUser)
    setCurrentUser(sessionUser)

    return { ok: true, user: sessionUser }
  }

  const logoutUser = () => {
    clearCurrentUser()
    setCurrentUser(null)
  }

  const updateCurrentUserName = (newName) => {
    if (!currentUser || !newName?.trim()) return
    const trimmedName = newName.trim()
    const updated = { ...currentUser, name: trimmedName }
    saveCurrentUser(updated)
    setCurrentUser(updated)

    const updatedUsers = getUsers().map((u) =>
      u.id === currentUser.id ? { ...u, name: trimmedName } : u
    )
    saveUsers(updatedUsers)
  }

  const value = {
    currentUser,
    isAuthenticated: Boolean(currentUser),
    isStudent: currentUser?.role === 'student',
    isAdmin: currentUser?.role === 'admin',
    registerStudent,
    loginUser,
    logoutUser,
    updateCurrentUserName,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider')
  }
  return context
}

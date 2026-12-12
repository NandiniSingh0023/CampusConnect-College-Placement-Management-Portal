import { INITIAL_DEMO_USERS } from '../data/demoUsers'

export const STORAGE_KEYS = {
  USERS: 'cc_demo_users',
  CURRENT_USER: 'cc_demo_current_user',
  PROFILES: 'cc_demo_profiles',
  JOBS: 'cc_demo_jobs',
  APPLICATIONS: 'cc_demo_applications',
}

/**
 * Safely read and parse JSON data from browser LocalStorage.
 */
export function readFromStorage(key, fallbackValue) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallbackValue
    return JSON.parse(raw)
  } catch {
    return fallbackValue
  }
}

/**
 * Serialize and save data to browser LocalStorage.
 */
export function writeToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

/**
 * Return all registered demo users, seeding initial demo student & admin if empty.
 */
export function getUsers() {
  const existing = readFromStorage(STORAGE_KEYS.USERS, null)
  if (Array.isArray(existing) && existing.length > 0) {
    return existing
  }
  writeToStorage(STORAGE_KEYS.USERS, INITIAL_DEMO_USERS)
  return INITIAL_DEMO_USERS
}

/**
 * Save the updated list of demo users to LocalStorage.
 */
export function saveUsers(users) {
  writeToStorage(STORAGE_KEYS.USERS, users)
}

/**
 * Get the currently signed-in demo user (or null if logged out).
 */
export function getCurrentUser() {
  return readFromStorage(STORAGE_KEYS.CURRENT_USER, null)
}

/**
 * Save the active signed-in demo user to LocalStorage.
 */
export function saveCurrentUser(user) {
  writeToStorage(STORAGE_KEYS.CURRENT_USER, user)
}

/**
 * Remove the active signed-in user from LocalStorage (demo logout).
 */
export function clearCurrentUser() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER)
}

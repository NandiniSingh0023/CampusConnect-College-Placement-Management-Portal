import { INITIAL_DEMO_USERS } from '../data/demoUsers.js'
import {
  INITIAL_DEMO_PROFILES,
  INITIAL_SAMPLE_APPLICATIONS,
  INITIAL_SAMPLE_JOBS,
} from '../data/sampleJobs.js'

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

/**
 * Return all job listings, seeding 8 initial sample jobs if none exist yet.
 */
export function getJobs() {
  const existing = readFromStorage(STORAGE_KEYS.JOBS, null)
  if (Array.isArray(existing)) {
    return existing
  }
  writeToStorage(STORAGE_KEYS.JOBS, INITIAL_SAMPLE_JOBS)
  return INITIAL_SAMPLE_JOBS
}

/**
 * Save job listings array to LocalStorage.
 */
export function saveJobs(jobs) {
  writeToStorage(STORAGE_KEYS.JOBS, jobs)
}

/**
 * Remove a job listing by ID from LocalStorage and return the remaining jobs.
 */
export function removeJobFromStorage(jobId) {
  const updatedJobs = getJobs().filter((job) => job.id !== jobId)
  saveJobs(updatedJobs)
  return updatedJobs
}

/**
 * Return all job applications, seeding initial demo applications if unset.
 */
export function getApplications() {
  const existing = readFromStorage(STORAGE_KEYS.APPLICATIONS, null)
  if (Array.isArray(existing)) {
    return existing
  }
  writeToStorage(STORAGE_KEYS.APPLICATIONS, INITIAL_SAMPLE_APPLICATIONS)
  return INITIAL_SAMPLE_APPLICATIONS
}

/**
 * Save job applications array to LocalStorage.
 */
export function saveApplications(applications) {
  writeToStorage(STORAGE_KEYS.APPLICATIONS, applications)
}

/**
 * Update a single application's status in LocalStorage and return updated list.
 */
export function updateApplicationStatusInStorage(applicationId, newStatus) {
  const updatedApplications = getApplications().map((app) =>
    app.id === applicationId ? { ...app, status: newStatus } : app
  )
  saveApplications(updatedApplications)
  return updatedApplications
}

/**
 * Return student profiles map keyed by student user ID.
 */
export function getProfiles() {
  const existing = readFromStorage(STORAGE_KEYS.PROFILES, null)
  if (existing && typeof existing === 'object' && !Array.isArray(existing)) {
    return existing
  }
  writeToStorage(STORAGE_KEYS.PROFILES, INITIAL_DEMO_PROFILES)
  return INITIAL_DEMO_PROFILES
}

/**
 * Save student profiles map to LocalStorage.
 */
export function saveProfiles(profiles) {
  writeToStorage(STORAGE_KEYS.PROFILES, profiles)
}

/**
 * Reset all CampusConnect LocalStorage data back to initial demo seed values.
 */
export function resetAllDemoData() {
  writeToStorage(STORAGE_KEYS.USERS, INITIAL_DEMO_USERS)
  writeToStorage(STORAGE_KEYS.JOBS, INITIAL_SAMPLE_JOBS)
  writeToStorage(STORAGE_KEYS.APPLICATIONS, INITIAL_SAMPLE_APPLICATIONS)
  writeToStorage(STORAGE_KEYS.PROFILES, INITIAL_DEMO_PROFILES)
}

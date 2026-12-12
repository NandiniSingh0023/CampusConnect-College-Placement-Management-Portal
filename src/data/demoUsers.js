/**
 * Pre-seeded demonstration accounts for CampusConnect.
 * NOTE: These credentials are stored in browser LocalStorage strictly for
 * frontend demonstration and college viva testing — NOT secure production auth.
 */

export const DEMO_STUDENT_ACCOUNT = {
  id: 'student-demo-1',
  name: 'Aarav Sharma',
  email: 'student@campusconnect.demo',
  password: 'student123',
  role: 'student',
}

export const DEMO_ADMIN_ACCOUNT = {
  id: 'admin-demo-1',
  name: 'Placement Coordinator (Demo)',
  email: 'admin@campusconnect.demo',
  password: 'admin123',
  role: 'admin',
}

export const INITIAL_DEMO_USERS = [DEMO_STUDENT_ACCOUNT, DEMO_ADMIN_ACCOUNT]

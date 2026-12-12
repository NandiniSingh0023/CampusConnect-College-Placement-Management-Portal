# CampusConnect – College Placement Management Portal

## 1. Project Introduction
**CampusConnect** is a beginner-friendly, frontend-only **College Placement Management Portal** built as a Semester 3 web development project using **React**, **Vite**, **React Router DOM**, and **Browser LocalStorage**. It provides an interactive, responsive placement portal where students can explore campus job drives, build their academic profiles, submit job applications, and track outcomes—while a demonstration Placement Coordinator (Admin) workspace allows posting, editing, and deleting job listings and updating application statuses.

> **Important Security Note:** CampusConnect uses browser `localStorage` for authentication, role checks, and data persistence **strictly for academic demonstration**. It does not use a backend server or database and must not be treated as secure production authentication or authorization.

---

## 2. Problem Statement
In many colleges, campus placement updates are shared through scattered notice boards, messaging groups, and spreadsheets. Students struggle to track application deadlines and status updates, while placement coordinators spend manual effort maintaining job lists and applicant records. **CampusConnect** solves this workflow in a single, clean web portal.

---

## 3. Project Objectives
- Build an attractive, responsive placement portal in a blue, white, and purple theme.
- Implement smooth client-side navigation across **13 pages** using React Router DOM.
- Demonstrate complete CRUD workflows (jobs, profiles, applications, status updates) using browser `localStorage` without any backend or external database.
- Provide pre-seeded demo data and a one-click **Reset Demo Data** button for easy testing and college viva demonstrations.
- Deploy cleanly as a Vite Single-Page Application (SPA) on **Vercel**.

---

## 4. Key Features

### Public Pages
- **Home (`/`)**: CampusConnect logo, responsive navigation bar, hero section with live portal highlights, About overview, featured job opportunities, how-it-works workflow, and footer.
- **About (`/about`)**: Explains student and coordinator workflows along with the LocalStorage demo disclaimer.
- **Jobs (`/jobs`)**: Displays 8+ pre-seeded campus job opportunities with live search by **job title**, search by **company**, **category filter**, results count, and one-click **Apply Now**.
- **Job Details (`/jobs/:id`)**: Shows complete job description, required skill tags, company, location, job type, deadline, and duplicate-safe Apply button.
- **Not Found (`*`)**: Clean 404 page with navigation back to Home.

### Demo Authentication
- **Student Registration (`/register`)**: Form validation (required fields, email format, minimum 6-character password, matching confirmation, duplicate email check).
- **Demo Login (`/login`)**: Validates credentials against LocalStorage users, provides one-click quick-fill buttons for Demo Student and Demo Admin, and includes `Reset Demo Data`.
  - **Demo Student**: `student@campusconnect.demo` / `student123`
  - **Demo Admin**: `admin@campusconnect.demo` / `admin123`

### Student Portal (`/student/*`)
- **Student Dashboard (`/student/dashboard`)**: Personalized greeting, Total Available Jobs, Total Applications, Pending Applications, recently added jobs, and profile completion summary.
- **Student Profile (`/student/profile`)**: View, edit, validate, and save name, email, 10-digit phone number, college, course, department, comma-separated skills (with tag preview), and graduation year.
- **My Applications (`/student/applications`)**: Lists applied job title, company name, application date, and status badges (`Pending`, `Accepted`, `Rejected`) with status filter tabs.

### Demo Admin Portal (`/admin/*`)
- **Admin Dashboard (`/admin/dashboard`)**: Total Jobs, Total Applications, Pending Review count, recent student applications table, and Reset Demo Data control.
- **Manage Jobs (`/admin/jobs`)**: Add new job listings, edit existing listings, and delete jobs with inline confirmation.
- **Manage Applications (`/admin/applications`)**: Filter applications by status and update any student's application status between `Pending`, `Accepted`, and `Rejected`.

---

## 5. Technology Stack
**Frontend Only (Zero Backend / Zero Database):**
- **React 19** — component-based UI
- **Vite 6** — fast development server and production bundler
- **JavaScript (ES6+)**, **HTML5**, **CSS3**
- **React Router DOM 7** — client-side routing across all 13 pages
- **Lucide React** — clean, lightweight SVG icons
- **Browser LocalStorage** — client-side persistence
- **Git & GitHub** — version control (~50 genuine incremental commits)
- **Vercel** — static SPA hosting

---

## 6. Folder Structure Explanation
```text
CampusConnect-College-Placement-Management-Portal/
├── public/
│   └── favicon.svg                 # Browser tab icon
├── src/
│   ├── assets/
│   │   └── logo.svg                # CampusConnect navbar SVG logo
│   ├── components/                 # Reusable UI building blocks
│   │   ├── AdminSidebarLayout.jsx  # Sidebar shell for Demo Admin pages
│   │   ├── ApplyFeedbackAlert.jsx  # Dismissible job application alert banner
│   │   ├── DashboardLayout.jsx     # Shared responsive sidebar + main layout
│   │   ├── Footer.jsx              # Global site footer
│   │   ├── JobCard.jsx             # Job summary card for /jobs
│   │   ├── JobForm.jsx             # Add/Edit job form for Demo Admin
│   │   ├── Navbar.jsx              # Sticky responsive top navigation bar
│   │   ├── PageHeader.jsx          # Reusable dashboard/page header
│   │   ├── ProtectedRoute.jsx      # Demo role-based route wrapper
│   │   ├── ResetDemoButton.jsx     # Two-click Reset Demo Data control
│   │   ├── ScrollToTop.jsx         # Resets scroll position on route change
│   │   ├── StatusBadge.jsx         # Pending / Accepted / Rejected pill badge
│   │   └── StudentSidebarLayout.jsx# Sidebar shell for Student pages
│   ├── context/
│   │   ├── AuthContext.jsx         # Demo login, registration, logout state
│   │   └── PlacementContext.jsx    # Jobs, profiles, applications CRUD state
│   ├── data/
│   │   ├── demoUsers.js            # Demo Student & Demo Admin accounts
│   │   └── sampleJobs.js           # 8 sample jobs, applications, and profile seed
│   ├── pages/                      # All 13 application route pages
│   │   ├── About.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── Home.jsx
│   │   ├── JobDetails.jsx
│   │   ├── Jobs.jsx
│   │   ├── Login.jsx
│   │   ├── ManageApplications.jsx
│   │   ├── ManageJobs.jsx
│   │   ├── MyApplications.jsx
│   │   ├── NotFound.jsx
│   │   ├── Register.jsx
│   │   ├── StudentDashboard.jsx
│   │   └── StudentProfile.jsx
│   ├── utils/
│   │   ├── storage.js              # LocalStorage read/write/seed/reset helpers
│   │   └── useJobApply.js          # Shared apply & duplicate-prevention hook
│   ├── App.jsx                     # Routes & app layout shell
│   ├── index.css                   # Blue/white/purple theme & responsive styles
│   └── main.jsx                    # React entry point with BrowserRouter & Providers
├── index.html                      # HTML root template
├── package.json                    # Dependencies and npm scripts
├── vercel.json                     # Vercel SPA rewrite rules
├── vite.config.js                  # Vite configuration (base & dist outDir)
└── README.md                       # Documentation & Viva Q&A
```

---

## 7. Application Workflow
1. **Visitor arrives at Home (`/`)** -> views hero highlights, featured opportunities, and workflow steps.
2. **Student registers (`/register`) or logs in (`/login`)** -> session saved in `cc_demo_current_user`.
3. **Student updates Profile (`/student/profile`)** -> personal, academic, and skills details saved in `cc_demo_profiles`.
4. **Student browses Jobs (`/jobs`)** -> searches by title/company, filters by category, opens `/jobs/:id`, and clicks **Apply Now**.
5. **Application saved (`Pending`)** -> duplicate applications to the same job are blocked; student tracks status on **My Applications (`/student/applications`)**.
6. **Demo Admin logs in (`/login`)** -> visits **Admin Dashboard**, adds/edits/deletes jobs on **Manage Jobs**, and updates application statuses (`Pending` / `Accepted` / `Rejected`) on **Manage Applications**.

---

## 8. LocalStorage Explanation
All data is serialized with `JSON.stringify` and parsed with `JSON.parse` via helper functions in `src/utils/storage.js`:

| Storage Key | Purpose |
| :--- | :--- |
| `cc_demo_users` | Registered student accounts plus demo Student & demo Admin seeds |
| `cc_demo_current_user` | Active logged-in demo user session (cleared on Logout) |
| `cc_demo_profiles` | Map of student profile details keyed by user ID |
| `cc_demo_jobs` | Array of job listings (seeded with 8 sample jobs on first visit) |
| `cc_demo_applications` | Array of student job applications with status and date |

Core functions in `src/utils/storage.js`:
- `saveUsers(users)` / `getUsers()`
- `saveCurrentUser(user)` / `getCurrentUser()` / `clearCurrentUser()`
- `saveProfiles(profiles)` / `getProfiles()`
- `saveJobs(jobs)` / `getJobs()` / `removeJobFromStorage(jobId)`
- `saveApplications(applications)` / `getApplications()` / `updateApplicationStatusInStorage(applicationId, status)`
- `resetAllDemoData()` — restores initial seed data for testing

---

## 9. Local Setup & Running
```bash
# 1. Install dependencies
npm install

# 2. Start local Vite development server
npm run dev

# 3. Build production bundle (outputs to dist/)
npm run build

# 4. Preview production build locally
npm run preview
```

---

## 10. Screenshots Checklist (For Project Report / Submission)
- [ ] Home Page (Desktop & Mobile view)
- [ ] About Page with Demo Notice
- [ ] Student Registration & Login Pages (showing Quick Demo Credentials)
- [ ] Student Dashboard (stat cards & recently added jobs)
- [ ] Student Profile Page (saved details & skill pills)
- [ ] Job Listings Page (search & category filter active)
- [ ] Job Details Page (with Apply confirmation banner)
- [ ] My Applications Page (`Pending`, `Accepted`, `Rejected` badges)
- [ ] Demo Admin Dashboard
- [ ] Manage Jobs Page (Add/Edit Job form & table)
- [ ] Manage Applications Page (changing status dropdown)
- [ ] Live Vercel Deployed URL in browser

---

## 11. Testing Details
- **Production Build Check**: `npm run build` compiles all modules into `dist/` without errors.
- **LocalStorage CRUD Verification**: Verified initial seeding (`8` jobs, `2` demo users, `2` sample applications, `1` demo profile), `saveUsers`, `saveCurrentUser`, `clearCurrentUser`, `saveProfiles`, `saveJobs`, `removeJobFromStorage`, `saveApplications`, `updateApplicationStatusInStorage`, and `resetAllDemoData`.
- **Preview Server Smoke Test**: Verified `vite preview` serves `/` (`HTTP 200`), `/favicon.svg` (`HTTP 200`), and root mount container.
- **Manual Functional Checks**:
  - Refreshing pages keeps logged-in session, profile edits, added jobs, and application statuses intact.
  - Duplicate applications to the same job are prevented.
  - Direct refresh on nested React Router routes works via `vercel.json`.

---

## 12. Vercel Live URL Instructions
1. Push all changes to your GitHub repository (`main` branch).
2. Sign in to [https://vercel.com](https://vercel.com) with GitHub and click **Add New... -> Project**.
3. Import **`CampusConnect-College-Placement-Management-Portal`**.
4. Confirm settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**.
6. Once deployed, copy the live public URL from the **Domains** section of your Vercel project dashboard (e.g., `https://campus-connect-college-placement-mana.vercel.app`) and add it to your **LinkedIn Featured / Projects** section.
7. `vercel.json` is already included at the root so refreshing any route directly works without 404 errors.

---

## 13. Conclusion & Future Scope
**Conclusion:** CampusConnect demonstrates how a clean, responsive, multi-role college placement portal can be built using modern React, Vite, React Router DOM, and browser LocalStorage while keeping the codebase easy to read and explain.

**Future Scope:**
- Connect to a real REST API and database (e.g., Node/Express + PostgreSQL or MongoDB) with hashed passwords and JWT authentication.
- Add resume PDF upload and recruiter company dashboards.
- Send automated email notifications when application statuses change.
- Add eligibility filtering based on CGPA and graduation year.

---

## 14. College Viva Questions & Answers (22 Q&As)

1. **What is CampusConnect?**
   CampusConnect is a frontend-only College Placement Management Portal built with React, Vite, React Router DOM, and browser LocalStorage to help students find campus jobs and track applications.

2. **Why did you use React.js and Vite instead of plain HTML/CSS/JS?**
   React makes it easy to reuse components like `Navbar`, `JobCard`, `StatusBadge`, and `DashboardLayout` across 13 pages, while Vite gives instant local development and an optimized production bundle (`dist/`).

3. **Does this project have a backend or database?**
   No. It is a frontend-only project. All data (users, profiles, jobs, and applications) is stored in the browser's `localStorage` for demonstration purposes.

4. **How does browser `localStorage` work?**
   `localStorage` stores key-value pairs as strings inside the browser. We use `JSON.stringify()` before calling `localStorage.setItem()` and `JSON.parse()` after calling `localStorage.getItem()`.

5. **Does data stay saved if I refresh the browser?**
   Yes. Unlike React `useState` memory (which resets on refresh), `localStorage` persists across page reloads and browser restarts on the same device and browser.

6. **How do jobs appear immediately on the first visit?**
   In `src/utils/storage.js`, `getJobs()` checks if `cc_demo_jobs` exists in `localStorage`. If not, it automatically seeds the 8 initial sample jobs from `src/data/sampleJobs.js`.

7. **What is the purpose of `Reset Demo Data`?**
   During testing or a viva, you might delete jobs or change statuses. Clicking `Reset Demo Data` calls `resetAllDemoData()` to restore the initial 8 jobs, demo accounts, demo profile, and sample applications.

8. **Why do you say the login and admin features are "demonstration-only"?**
   Because passwords and role flags (`student` / `admin`) are stored in client-side `localStorage`, anyone can inspect them in browser DevTools. Real production security requires a backend server, password hashing, and server-side authorization.

9. **What is React Context and why did you use `AuthContext` and `PlacementContext`?**
   React Context lets multiple components access shared state (like `currentUser`, `jobs`, and `applications`) via `useAuth()` and `usePlacement()` without passing props manually through every intermediate component.

10. **How does React Router DOM work in this project?**
    `BrowserRouter` wraps the app in `src/main.jsx`, and `<Routes>` in `src/App.jsx` maps each URL path (like `/jobs`, `/jobs/:id`, `/student/dashboard`) to its page component without reloading the whole HTML page.

11. **What is the difference between `<Link>` and `<NavLink>`?**
    Both navigate between routes without a page reload, but `<NavLink>` also knows whether its route is currently active (`isActive`), which we use to highlight the active tab in the navbar and sidebar.

12. **How does the Job Details page know which job to show?**
    The route is `/jobs/:id`. Inside `JobDetails.jsx`, `useParams()` reads `id` from the URL and searches the `jobs` array with `.find((item) => item.id === id)`.

13. **What happens if someone opens an invalid URL or deleted job ID?**
    Unknown routes hit `path="*"` and render `NotFound.jsx` (404 page), while an invalid job ID in `JobDetails.jsx` shows a friendly "Job Not Found" card with a link back to `/jobs`.

14. **How do search by job title, search by company, and category filtering work together?**
    `Jobs.jsx` keeps `titleQuery`, `companyQuery`, and `selectedCategory` in React state and filters `jobs` using `.filter()` so a job is displayed only when all three conditions match.

15. **How do you prevent a student from applying twice to the same job?**
    `hasAppliedToJob(jobId, studentId)` checks `applications.some(...)` for a matching `jobId` and `studentId`. Both the UI (showing an `Applied` badge) and `applyToJob()` block duplicate submissions.

16. **What are the three application statuses supported?**
    `Pending`, `Accepted`, and `Rejected`, each rendered cleanly by `StatusBadge.jsx` with a matching color and icon.

17. **How does the Demo Admin add, edit, and delete jobs?**
    `ManageJobs.jsx` reuses `JobForm.jsx` for both adding (`addJob`) and editing (`updateJob`), and uses a two-click confirmation before calling `deleteJob(job.id)`.

18. **Why did you create `ProtectedRoute.jsx`?**
    It checks if a demo user is signed in and matches `allowedRole` (`student` or `admin`). If not, it redirects to `/login` or the user's own dashboard so navigation stays clean.

19. **How did you avoid duplicating code between `Jobs.jsx` and `JobDetails.jsx`?**
    We extracted the shared apply/duplicate-check/alert logic into the custom hook `src/utils/useJobApply.js` and the shared alert UI into `src/components/ApplyFeedbackAlert.jsx`.

20. **Why is `ScrollToTop.jsx` included in `App.jsx`?**
    In a Single-Page Application, changing routes does not automatically scroll the window back to the top. `ScrollToTop` uses `useEffect` on `pathname` to run `window.scrollTo(0, 0)`.

21. **Why is `vercel.json` needed when deploying a React + Vite app on Vercel?**
    Refreshing a nested route like `/jobs/job-1` directly asks Vercel for that path on the server. `vercel.json` rewrites `/(.*)` to `/index.html` so React Router loads properly instead of showing a Vercel 404 page.

22. **How did you make the website responsive for mobile and desktop?**
    We used CSS Grid, Flexbox, responsive `overflow-x: auto` table wrappers, a collapsible mobile hamburger menu in `Navbar.jsx`, and `@media` breakpoints (`900px`, `768px`, `600px`) in `src/index.css`.

/**
 * Initial 8 sample campus placement job listings and sample demo applications
 * seeded into browser LocalStorage on first visit.
 */

export const JOB_CATEGORIES = [
  'Software Development',
  'Data & Analytics',
  'Cloud & DevOps',
  'UI/UX Design',
  'Quality Assurance',
  'Core Engineering',
]

export const INITIAL_SAMPLE_JOBS = [
  {
    id: 'job-1',
    title: 'Frontend Developer Intern',
    company: 'TechNova Solutions',
    description:
      'Work closely with our product engineering team to build responsive React dashboards, reusable UI components, and accessible user flows for enterprise web applications.',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Git'],
    category: 'Software Development',
    location: 'Bengaluru (Hybrid)',
    type: 'Internship',
    deadline: '2026-12-30',
    createdAt: '2026-12-12',
  },
  {
    id: 'job-2',
    title: 'Junior Software Engineer',
    company: 'CloudPulse Systems',
    description:
      'Join our core engineering graduate cohort to design, test, and maintain scalable web modules while learning modern agile development practices.',
    skills: ['JavaScript', 'React', 'Java', 'SQL', 'Problem Solving'],
    category: 'Software Development',
    location: 'Pune',
    type: 'Full-Time',
    deadline: '2027-01-05',
    createdAt: '2026-12-11',
  },
  {
    id: 'job-3',
    title: 'Data Analyst Trainee',
    company: 'FinEdge Analytics',
    description:
      'Analyze student and financial datasets, create clear visual reports, and assist senior analysts in turning raw metrics into actionable business insights.',
    skills: ['SQL', 'Python', 'Excel', 'Data Visualization', 'Statistics'],
    category: 'Data & Analytics',
    location: 'Hyderabad',
    type: 'Full-Time',
    deadline: '2027-01-08',
    createdAt: '2026-12-10',
  },
  {
    id: 'job-4',
    title: 'UI/UX Design Intern',
    company: 'PixelCraft Studio',
    description:
      'Design clean wireframes, interactive prototypes, and mobile-first interfaces for education and SaaS platforms alongside our design mentors.',
    skills: ['Figma', 'Wireframing', 'Responsive Design', 'Prototyping'],
    category: 'UI/UX Design',
    location: 'Remote',
    type: 'Internship',
    deadline: '2027-01-12',
    createdAt: '2026-12-09',
  },
  {
    id: 'job-5',
    title: 'Cloud Support Associate',
    company: 'SkyBridge Technologies',
    description:
      'Support cloud deployment pipelines, monitor application uptime, and help engineering teams troubleshoot CI/CD and static hosting setups.',
    skills: ['Linux', 'Git', 'Networking Basics', 'Cloud Fundamentals'],
    category: 'Cloud & DevOps',
    location: 'Chennai',
    type: 'Full-Time',
    deadline: '2027-01-15',
    createdAt: '2026-12-08',
  },
  {
    id: 'job-6',
    title: 'QA & Software Testing Intern',
    company: 'Veritas Softwares',
    description:
      'Write test cases, perform cross-browser manual and automated UI testing, and document bug reports cleanly for sprint releases.',
    skills: ['Manual Testing', 'Test Cases', 'JavaScript', 'Bug Tracking'],
    category: 'Quality Assurance',
    location: 'Noida',
    type: 'Internship',
    deadline: '2027-01-18',
    createdAt: '2026-12-07',
  },
  {
    id: 'job-7',
    title: 'Graduate Business Analyst',
    company: 'MetricWave Consulting',
    description:
      'Collaborate with campus product teams to gather functional requirements, prepare workflow diagrams, and validate reporting dashboards.',
    skills: ['SQL', 'Communication', 'Excel', 'Requirement Analysis'],
    category: 'Data & Analytics',
    location: 'Mumbai',
    type: 'Full-Time',
    deadline: '2027-01-20',
    createdAt: '2026-12-06',
  },
  {
    id: 'job-8',
    title: 'Embedded & IoT Trainee Engineer',
    company: 'NexGen Hardware Labs',
    description:
      'Assist in testing microcontroller firmware, sensor integrations, and companion web monitoring dashboards for smart campus devices.',
    skills: ['C/C++', 'Microcontrollers', 'Python', 'Debugging'],
    category: 'Core Engineering',
    location: 'Bengaluru',
    type: 'Full-Time',
    deadline: '2027-01-25',
    createdAt: '2026-12-05',
  },
]

export const INITIAL_SAMPLE_APPLICATIONS = [
  {
    id: 'app-demo-1',
    jobId: 'job-1',
    studentId: 'student-demo-1',
    studentName: 'Aarav Sharma',
    studentEmail: 'student@campusconnect.demo',
    jobTitle: 'Frontend Developer Intern',
    company: 'TechNova Solutions',
    appliedDate: '2026-12-11',
    status: 'Pending',
  },
  {
    id: 'app-demo-2',
    jobId: 'job-3',
    studentId: 'student-demo-1',
    studentName: 'Aarav Sharma',
    studentEmail: 'student@campusconnect.demo',
    jobTitle: 'Data Analyst Trainee',
    company: 'FinEdge Analytics',
    appliedDate: '2026-12-10',
    status: 'Accepted',
  },
]

export const INITIAL_DEMO_PROFILES = {
  'student-demo-1': {
    name: 'Aarav Sharma',
    email: 'student@campusconnect.demo',
    phone: '9876543210',
    college: 'National Institute of Technology (Demo)',
    course: 'B.Tech',
    department: 'Computer Science & Engineering',
    skills: 'React, JavaScript, HTML, CSS, SQL, Git',
    graduationYear: '2027',
  },
}

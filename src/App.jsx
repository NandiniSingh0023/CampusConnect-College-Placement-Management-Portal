import { GraduationCap } from 'lucide-react'

function App() {
  return (
    <main className="setup-placeholder">
      <div className="setup-card">
        <span className="setup-badge">Phase 1 Ready</span>
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <GraduationCap size={28} />
          CampusConnect
        </h1>
        <p>College Placement Management Portal — React + Vite + Router setup complete.</p>
      </div>
    </main>
  )
}

export default App

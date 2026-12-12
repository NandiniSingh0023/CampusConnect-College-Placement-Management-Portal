import { useState } from 'react'
import { CheckCircle2, RotateCcw } from 'lucide-react'
import { usePlacement } from '../context/PlacementContext'

/**
 * Reusable button allowing testers to reset all LocalStorage demo data
 * back to initial sample jobs, demo users, applications, and profiles.
 */
function ResetDemoButton({ className = 'btn btn-ghost btn-sm' }) {
  const { resetDemoData } = usePlacement()
  const [confirming, setConfirming] = useState(false)
  const [wasReset, setWasReset] = useState(false)

  const handleConfirmReset = () => {
    resetDemoData()
    setConfirming(false)
    setWasReset(true)
  }

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', gap: '0.45rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
        {confirming ? (
          <>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={handleConfirmReset}
            >
              Confirm Reset
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setConfirming(false)}
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            type="button"
            className={className}
            onClick={() => {
              setConfirming(true)
              setWasReset(false)
            }}
          >
            <RotateCcw size={15} />
            Reset Demo Data
          </button>
        )}
      </div>

      {wasReset && (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.82rem',
            color: 'var(--color-success)',
            fontWeight: 600,
          }}
        >
          <CheckCircle2 size={14} />
          Demo data restored to initial sample state.
        </span>
      )}
    </div>
  )
}

export default ResetDemoButton

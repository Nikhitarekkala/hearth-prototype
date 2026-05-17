import { Link, Outlet, useLocation } from 'react-router-dom'
import { FlameMark } from './Icons'
import './OnboardingShell.css'

// Wraps onboarding screens (1-2). Wordmark sits top-left; a step indicator
// (e.g. "1 of 4" + thin progress bar) sits top-right. The step is derived
// from the current route so each onboarding screen stays focused on content.
const STEP_BY_PATH = {
  '/onboarding/income-type':     { step: 1, total: 4 },
  '/onboarding/setup':           { step: 2, total: 4 },
  '/onboarding/forecast':        { step: 3, total: 4 },
  '/onboarding/recommendation':  { step: 4, total: 4 },
}

function StepIndicator({ step, total }) {
  const pct = Math.round((step / total) * 100)
  return (
    <div className="onb-progress" aria-label={`Step ${step} of ${total}`}>
      <span className="onb-progress__label">
        <span className="numeric">{step}</span> of{' '}
        <span className="numeric">{total}</span>
      </span>
      <div className="onb-progress__track" aria-hidden>
        <div
          className="onb-progress__fill"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export default function OnboardingShell() {
  const { pathname } = useLocation()
  const step = STEP_BY_PATH[pathname]

  return (
    <div className="onb">
      <header className="onb__header">
        <Link to="/login" className="onb__brand" aria-label="Hearth — back to start">
          <FlameMark />
          <span className="onb__wordmark">Hearth</span>
        </Link>
        {step && <StepIndicator step={step.step} total={step.total} />}
      </header>
      <div className="onb__stage">
        <Outlet />
      </div>
    </div>
  )
}

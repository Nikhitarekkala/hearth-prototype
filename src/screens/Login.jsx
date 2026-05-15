import { useNavigate } from 'react-router-dom'
import { FlameMark } from '../components/Icons'
import './Login.css'

// Login landing — the true entry to the prototype.
// "Sign up" walks Maya into onboarding. "Log in" jumps to the dashboard,
// which is the demo path you'll usually want to take.

export default function Login() {
  const navigate = useNavigate()

  return (
    <div className="login">
      {/* Soft warm glow behind the centerpiece — visible only in dark mode */}
      <div className="login__glow" aria-hidden />

      <main className="login__frame">
        <div className="login__brand">
          <FlameMark size={68} />
          <span className="login__wordmark">Hearth</span>
        </div>

        <div className="login__hero">
          <span className="t-eyebrow login__eyebrow">Welcome to Hearth</span>
          <h1 className="login__head">A calmer way to manage variable income.</h1>
          <p className="login__sub">
            Hearth plans forward from your pipeline, smooths the lumps with a
            buffer, and tells you each week what you can comfortably spend.
            Built for freelancers, commission earners, and anyone whose
            paycheck isn&rsquo;t the same every month.
          </p>
        </div>

        <div className="login__actions">
          <button
            className="btn btn-primary login__cta"
            onClick={() => navigate('/onboarding/income-type')}
          >
            Sign up
          </button>
          <button
            className="btn btn-ghost login__ghost"
            onClick={() => navigate('/home')}
          >
            Log in
          </button>
        </div>

        <p className="login__footer">
          Designed as a school capstone prototype. All numbers are{' '}
          <span style={{ color: 'var(--ink-soft)' }}>illustrative</span>.
        </p>
      </main>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { IconArrowRight } from '../components/Icons'
import './IncomeType.css'

// Screen 1 — Onboarding: "How do you earn?"
// Maya picks the income shape that best matches her life. "Project-based
// freelance" is pre-selected because that's the persona this prototype targets.

// Inline icons live next to the option they belong to so the visual + copy
// move together when the spec changes.
const Briefcase = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <rect x="3.5" y="7.5" width="17" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M3.5 13.5h17" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

const Handshake = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M3 13l3.5-3.5a2 2 0 0 1 2.8 0L11 11l-1.4 1.4a1.4 1.4 0 0 0 0 2 1.4 1.4 0 0 0 2 0l1.2-1.2 1 1a1.4 1.4 0 0 0 2 0 1.4 1.4 0 0 0 0-2l-1-1 .8-.8a2 2 0 0 1 2.8 0L21 12"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M3 13l1.5 1.5M21 12l-1.5 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

const Layers = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M12 4 3.5 8 12 12l8.5-4L12 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M3.5 12 12 16l8.5-4" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" opacity="0.7" />
    <path d="M3.5 16 12 20l8.5-4" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" opacity="0.4" />
  </svg>
)

const Branches = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <circle cx="5" cy="12" r="1.6" fill="currentColor" />
    <circle cx="19" cy="5" r="1.6" fill="currentColor" />
    <circle cx="19" cy="12" r="1.6" fill="currentColor" />
    <circle cx="19" cy="19" r="1.6" fill="currentColor" />
    <path
      d="M6.5 12c4.5 0 6-7 11-7M6.5 12h11M6.5 12c4.5 0 6 7 11 7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
)

const OPTIONS = [
  {
    id: 'freelance',
    title: 'Project-based freelance',
    subtext: 'I work on contracts or projects, paid on delivery or milestones.',
    icon: <Briefcase />,
  },
  {
    id: 'commission',
    title: 'Commission-based',
    subtext: 'Sales, real estate, or other commission work.',
    icon: <Handshake />,
  },
  {
    id: 'mixed',
    title: 'Mixed income',
    subtext: 'Salary plus side income or commissions.',
    icon: <Layers />,
  },
  {
    id: 'multiple',
    title: 'Multiple streams',
    subtext: 'Several different income sources.',
    icon: <Branches />,
  },
]

export default function IncomeType() {
  // When the user lands here via browser-back from a later screen, the URL
  // still has ?type=X — read it so their previous choice is pre-selected.
  // Defaults to Maya's profile (freelance) when there's no param.
  const [params] = useSearchParams()
  const initial = ['freelance', 'commission', 'mixed', 'multiple']
    .includes(params.get('type'))
    ? params.get('type')
    : 'freelance'
  const [selected, setSelected] = useState(initial)
  const navigate = useNavigate()

  return (
    <div className="onb-frame">
      <div className="onb-heading income-heading">
        <span className="income-heading__welcome">Welcome to Hearth</span>
        <h1 className="income-heading__head">
          Let&rsquo;s set up Hearth for how you actually earn.
        </h1>
        <p className="onb-heading__sub">
          Most budgeting apps assume a steady paycheck. Hearth is built
          differently.
        </p>
      </div>

      <div
        className="income-grid"
        role="radiogroup"
        aria-label="Which best describes your income?"
      >
        {OPTIONS.map((opt) => {
          const active = selected === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={active}
              className={'income-card' + (active ? ' income-card--active' : '')}
              onClick={() => setSelected(opt.id)}
            >
              <span className="income-card__icon">{opt.icon}</span>
              <span className="income-card__body">
                <span className="income-card__title">{opt.title}</span>
                <span className="income-card__desc">{opt.subtext}</span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="onb-actions">
        <button
          className="btn btn-primary"
          disabled={!selected}
          onClick={() => navigate(`/onboarding/setup?type=${selected}`)}
        >
          Continue
          <IconArrowRight />
        </button>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconArrowRight } from '../components/Icons'
import './Range.css'

// Screen 2 — Onboarding: a slow / typical / strong month.
// Three editable amounts seed Hearth's whole planning model.
// Pre-filled with Maya's numbers from the brief.

const FIELDS = [
  {
    id: 'slow',
    eyebrow: 'A slow month',
    label: 'What you might earn in a tough month',
    initial: 6500,
    dot: 'var(--ochre)',
  },
  {
    id: 'typical',
    eyebrow: 'A typical month',
    label: 'What you’d call average',
    initial: 9200,
    dot: 'var(--forest)',
  },
  {
    id: 'strong',
    eyebrow: 'A strong month',
    label: 'What a great month looks like',
    initial: 16000,
    dot: 'var(--terracotta)',
  },
]

// Format a number as currency on every render — input still stores raw digits.
const fmt = (n) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export default function Range() {
  const [values, setValues] = useState({ slow: 6500, typical: 9200, strong: 16000 })
  const navigate = useNavigate()

  const update = (id, raw) => {
    // Strip non-digits as the user types so commas/$ never break the model.
    const n = parseInt(String(raw).replace(/[^0-9]/g, ''), 10) || 0
    setValues((v) => ({ ...v, [id]: n }))
  }

  // Range strip math — slow=0%, typical/strong positioned proportionally.
  const min = values.slow
  const max = values.strong
  const span = Math.max(max - min, 1)
  const typicalPct = Math.max(0, Math.min(100, ((values.typical - min) / span) * 100))

  return (
    <div className="onb-frame">
      <div className="onb-heading">
        <h1 className="t-display">What does a normal range look like?</h1>
        <p className="onb-heading__sub">
          We&rsquo;ll plan around your reality, not a fictional average. You
          can change these anytime.
        </p>
      </div>

      <div className="range-grid">
        {FIELDS.map((f) => (
          <div className="range-card" key={f.id}>
            <div className="range-card__head">
              <span
                className="range-card__dot"
                style={{ background: f.dot }}
                aria-hidden
              />
              <span className="range-card__eyebrow">{f.eyebrow}</span>
            </div>
            <label className="range-card__label" htmlFor={`range-${f.id}`}>
              {f.label}
            </label>
            <div className="range-card__input">
              <span className="range-card__currency">$</span>
              <input
                id={`range-${f.id}`}
                className="range-card__field numeric"
                inputMode="numeric"
                value={values[f.id].toLocaleString('en-US')}
                onChange={(e) => update(f.id, e.target.value)}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="range-strip">
        <div className="range-strip__wrap">
          <div className="range-strip__track">
            <div
              className="range-strip__band"
              style={{
                background:
                  'linear-gradient(90deg, var(--ochre) 0%, var(--forest) ' +
                  typicalPct +
                  '%, var(--terracotta) 100%)',
              }}
            />
            <div className="range-strip__anchor range-strip__anchor--slow">
              <span className="range-strip__value numeric">{fmt(values.slow)}</span>
              <span className="range-strip__dot" style={{ background: 'var(--ochre)' }} />
              <span className="range-strip__caption">slow</span>
            </div>
            <div
              className="range-strip__anchor range-strip__anchor--typical"
              style={{ left: `${typicalPct}%` }}
            >
              <span className="range-strip__value numeric">{fmt(values.typical)}</span>
              <span className="range-strip__dot" style={{ background: 'var(--forest)' }} />
              <span className="range-strip__caption">typical</span>
            </div>
            <div className="range-strip__anchor range-strip__anchor--strong">
              <span className="range-strip__value numeric">{fmt(values.strong)}</span>
              <span className="range-strip__dot" style={{ background: 'var(--terracotta)' }} />
              <span className="range-strip__caption">strong</span>
            </div>
          </div>
        </div>

        <p className="range-strip__caption-text">
          Your monthly range:{' '}
          <span className="numeric">{fmt(values.slow)}</span> —{' '}
          <span className="numeric">{fmt(values.strong)}</span>. We&rsquo;ll
          size your spending plan to your slow month, with room to grow when
          things go well.
        </p>
      </div>

      <div className="onb-actions">
        <button className="btn btn-primary" onClick={() => navigate('/home')}>
          Continue
          <IconArrowRight />
        </button>
      </div>
    </div>
  )
}

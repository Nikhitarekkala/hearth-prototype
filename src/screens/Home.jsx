import { useState } from 'react'
import { FlameGlyph, IconCheck, IconInfo } from '../components/Icons'
import './Home.css'

// Screen 3 — Home Dashboard.
// One hero answer ("$1,840 this week"), three confidence rows that
// explain the answer, and a right rail showing the SMOOTHING BUFFER —
// the product's killer feature.

const fmt = (n) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

// Sparkline — runway over 4 weeks, slight upward drift (42→47).
function RunwaySpark() {
  const points = [42, 43, 45, 47]
  const max = 50, min = 38
  const W = 140, H = 38
  const xs = points.map((_, i) => (i / (points.length - 1)) * W)
  const ys = points.map((v) => H - ((v - min) / (max - min)) * H)
  const d = points.map((_, i) => `${i === 0 ? 'M' : 'L'} ${xs[i]} ${ys[i]}`).join(' ')
  const areaD = `${d} L ${W} ${H} L 0 ${H} Z`
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden>
      <defs>
        <linearGradient id="rwfill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--terracotta)" stopOpacity="0.20" />
          <stop offset="100%" stopColor="var(--terracotta)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill="url(#rwfill)" />
      <path d={d} stroke="var(--terracotta)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// The hero buffer chart: raw monthly income (jagged ink-faint) vs. the
// Hearth-smoothed "salary" line (flat terracotta). The gap IS the value prop.
const SALARY_RAW = [9000, 11500, 7200, 13500, 6500, 16000] // Nov..Apr
const SALARY_FLAT = 9800
const SALARY_LABELS = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr']

function SalaryChart() {
  const W = 280, H = 110, padX = 8, padT = 12, padB = 22
  const max = 17000, min = 5000
  const yOf = (v) => padT + (H - padT - padB) * (1 - (v - min) / (max - min))
  const xs = SALARY_RAW.map((_, i) => padX + (i / (SALARY_RAW.length - 1)) * (W - padX * 2))
  const ysRaw = SALARY_RAW.map(yOf)

  const rawPath = ysRaw
    .map((y, i) => `${i === 0 ? 'M' : 'L'} ${xs[i]} ${y}`)
    .join(' ')

  const flatY = yOf(SALARY_FLAT)

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} className="home-salary__chart" aria-hidden>
      {/* Raw jagged line */}
      <path
        d={rawPath}
        stroke="var(--ink-faint)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Subtle dots on raw line */}
      {ysRaw.map((y, i) => (
        <circle key={i} cx={xs[i]} cy={y} r="2" fill="var(--ink-faint)" />
      ))}
      {/* Hearth salary — flat terracotta */}
      <line
        x1={padX}
        x2={W - padX}
        y1={flatY}
        y2={flatY}
        stroke="var(--terracotta)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* X-axis month labels */}
      {SALARY_LABELS.map((m, i) => (
        <text
          key={m}
          x={xs[i]}
          y={H - 6}
          textAnchor="middle"
          className="home-salary__chart-label"
        >
          {m}
        </text>
      ))}
    </svg>
  )
}

// Card C — Expected in May: four small probability-colored dots.
const MAY_EVENTS = [
  { client: 'Maple',      prob: 95 },
  { client: 'Lighthouse', prob: 95 },
  { client: 'Acme',       prob: 85 },
  { client: 'Northbound', prob: 40 },
]
function probColor(p) {
  if (p > 80) return 'var(--forest)'
  if (p >= 50) return 'var(--ochre)'
  return 'var(--clay)'
}

export default function Home() {
  const [mathOpen, setMathOpen] = useState(false)
  const [whyOpen, setWhyOpen]   = useState(false)

  return (
    <div className="home">
      <div className="home__grid">
        {/* Row 1 — Hero card (8 cols) */}
        <section className="home-hero card">
          <span className="t-label home-hero__eyebrow">
            This week, you can comfortably spend
          </span>
          <h2 className="t-hero numeric home-hero__amount">$1,840</h2>
          <p className="home-hero__sub">
            Based on your current pipeline and 47 days of runway, after taxes,
            retainers, and goals.
          </p>

          <div className="home-hero__rule" />

          <ul className="home-confidence">
            <li className="home-confidence__row">
              <span className="home-confidence__dot" style={{ background: 'var(--forest)' }} />
              <span className="home-confidence__text">
                If Acme closes on time — spendable rises to{' '}
                <span className="numeric home-confidence__amount">$2,100</span>/wk
              </span>
            </li>
            <li className="home-confidence__row">
              <span className="home-confidence__dot" style={{ background: 'var(--ochre)' }} />
              <span className="home-confidence__text">
                If Acme slips 30 days — spendable drops to{' '}
                <span className="numeric home-confidence__amount">$1,520</span>/wk
              </span>
            </li>
            <li className="home-confidence__row">
              <span className="home-confidence__dot" style={{ background: 'var(--clay)' }} />
              <span className="home-confidence__text">
                If Acme falls through — you&rsquo;d tap savings in week 5
              </span>
            </li>
          </ul>

          <div className="home-hero__footer">
            <button
              className="home-math-link"
              onClick={() => setMathOpen((v) => !v)}
              aria-expanded={mathOpen}
            >
              <IconInfo width={16} height={16} />
              See the math →
            </button>
          </div>

          {mathOpen && (
            <div className="home-math">
              <div className="home-math__row">
                <span>Weighted income, next 6 weeks</span>
                <span className="numeric">$26,440</span>
              </div>
              <div className="home-math__row">
                <span>− Tax reserve (28%)</span>
                <span className="numeric">−$7,403</span>
              </div>
              <div className="home-math__row">
                <span>− Fixed costs (rent, retainers out)</span>
                <span className="numeric">−$9,600</span>
              </div>
              <div className="home-math__row">
                <span>− Goal funding (Italy)</span>
                <span className="numeric">−$1,080</span>
              </div>
              <div className="home-math__row home-math__row--total">
                <span>Available, divided across 4.5 weeks</span>
                <span className="numeric">$1,840 / wk</span>
              </div>
            </div>
          )}
        </section>

        {/* Row 1 — Hearth Salary (4 cols) — THE BUFFER FEATURE */}
        <aside className="home-salary card">
          <span className="t-label">Your Hearth salary</span>
          <span className="numeric home-salary__amount">$9,800<span className="home-salary__per">/mo</span></span>
          <p className="home-salary__sub">
            Paid from your buffer — the same every month.
          </p>
          <SalaryChart />
          <p className="home-salary__caption">
            Your buffer has <span className="numeric">$5,400</span> set aside.
            You&rsquo;re stable through July 12 even with no new income.
          </p>
        </aside>

        {/* Row 2 — Three metric cards */}
        <section className="home-metric card">
          <span className="t-label">Runway</span>
          <div className="home-metric__main">
            <span className="numeric home-metric__num">47 days</span>
            <RunwaySpark />
          </div>
          <span className="home-metric__caption">at current spending</span>
        </section>

        <section className="home-metric card">
          <span className="t-label">Tax reserve</span>
          <span className="numeric home-metric__num">$8,400</span>
          <span className="home-metric__check">
            <span className="home-metric__check-icon">
              <IconCheck width={14} height={14} />
            </span>
            On track for Q2
          </span>
          <span className="home-metric__caption">auto-skimmed at 28% of deposits</span>
        </section>

        <section className="home-metric card">
          <span className="t-label">Expected in May</span>
          <span className="numeric home-metric__num">$18,300</span>
          <span className="home-metric__caption">weighted by confidence</span>
          <div className="home-metric__dots" aria-hidden>
            {MAY_EVENTS.map((e, i) => (
              <span
                key={i}
                className="home-metric__dot"
                style={{ background: probColor(e.prob) }}
                title={`${e.client} · ${e.prob}%`}
              />
            ))}
            <span className="home-metric__dots-label">4 upcoming</span>
          </div>
        </section>

        {/* Row 3 — Insight strip, full width */}
        <section className="home-insight">
          <span className="home-insight__icon">
            <FlameGlyph size={20} />
          </span>
          <p className="home-insight__text">
            Acme moved your kickoff to next Tuesday — your spendable went up{' '}
            <span className="numeric">$120</span>/week.
          </p>
          <button
            className="home-insight__why"
            onClick={() => setWhyOpen((v) => !v)}
            aria-expanded={whyOpen}
          >
            {whyOpen ? 'Hide' : 'Why?'} →
          </button>
        </section>

        {whyOpen && (
          <section className="home-why">
            <span className="t-label">Why this number changed</span>
            <ul className="home-why__list">
              <li>
                Acme kickoff shifted from <span className="numeric">May 8</span> to{' '}
                <span className="numeric">May 12</span> — the same {' '}
                <span className="numeric">$12,000</span> still arrives, but
                later in your forecast window.
              </li>
              <li>
                That pushes <span className="numeric">$480</span> of weighted
                income into the next 4-week period, raising the weekly
                spendable by <span className="numeric">$120</span>.
              </li>
              <li>
                Your buffer wasn’t touched. Nothing else moved.
              </li>
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}

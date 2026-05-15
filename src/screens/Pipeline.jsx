import { useState } from 'react'
import {
  IconPlus,
  IconRecurring,
  IconDragHandle,
  IconInfo,
} from '../components/Icons'
import './Pipeline.css'

// Screen 4 — Income Pipeline.
// Hero: a horizontal timeline of expected income from late April through mid-July.
// Each card sits on the timeline at its date, color-coded by probability.
// Below: a weekly weighted-expected-income area chart.
// Right: a static slide-over for Acme.

// Timeline span: Apr 27 (today) → Jul 20. 84 days.
const TIMELINE_START = new Date(2026, 3, 27) // Apr 27
const TIMELINE_DAYS = 84

function dayOffset(dateStr) {
  // dateStr like "May 1 2026"
  const d = new Date(dateStr)
  return Math.round((d - TIMELINE_START) / (1000 * 60 * 60 * 24))
}

function pctOf(dateStr) {
  return (dayOffset(dateStr) / TIMELINE_DAYS) * 100
}

const fmt = (n) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

// Events.  Lane 0 = Maple (recurring), 1 = Lighthouse (recurring), 2 = one-offs.
const EVENTS = [
  { client: 'Maple Studios',    amount: 3500,  date: 'May 1 2026',  label: 'May 1',  prob: 95, recurring: true,  lane: 0 },
  { client: 'Lighthouse PR',    amount: 2800,  date: 'May 1 2026',  label: 'May 1',  prob: 95, recurring: true,  lane: 1 },
  { client: 'Acme Brand Refresh', amount: 12000, date: 'May 8 2026', label: 'May 8',  prob: 85, recurring: false, lane: 2, active: true },
  { client: 'Northbound pitch', amount: 7500,  date: 'May 25 2026', label: 'May 25', prob: 40, recurring: false, lane: 2 },
  { client: 'Maple Studios',    amount: 3500,  date: 'Jun 1 2026',  label: 'Jun 1',  prob: 95, recurring: true,  lane: 0 },
  { client: 'Lighthouse PR',    amount: 2800,  date: 'Jun 1 2026',  label: 'Jun 1',  prob: 95, recurring: true,  lane: 1 },
  { client: 'Foster & Co. estimate', amount: 4200, date: 'Jun 18 2026', label: 'Jun 18', prob: 60, recurring: false, lane: 2 },
  { client: 'Maple Studios',    amount: 3500,  date: 'Jul 1 2026',  label: 'Jul 1',  prob: 95, recurring: true,  lane: 0 },
  { client: 'Lighthouse PR',    amount: 2800,  date: 'Jul 1 2026',  label: 'Jul 1',  prob: 95, recurring: true,  lane: 1 },
]

function probColor(p) {
  if (p > 80) return 'var(--forest)'
  if (p >= 50) return 'var(--ochre)'
  return 'var(--clay)'
}
function probBg(p) {
  if (p > 80) return 'rgba(107, 184, 154, 0.16)'
  if (p >= 50) return 'rgba(232, 184, 107, 0.16)'
  return 'rgba(201, 123, 92, 0.16)'
}

// Month columns for the time axis.
const MONTHS = [
  { label: 'May 2026', start: 'May 1 2026',  end: 'May 31 2026' },
  { label: 'June 2026', start: 'Jun 1 2026',  end: 'Jun 30 2026' },
  { label: 'July 2026', start: 'Jul 1 2026',  end: 'Jul 20 2026' },
]

// 12-week raw-weighted-income vs. smoothed cash flow.
// Raw values are tuned to swing between $1,200 and $4,800 per week so the
// caption matches what Maya sees. Smoothed stays flat at $2,450 — that gap
// is the value Hearth's buffer delivers.
const WEEKS = [
  { label: 'Apr 27', raw: 4400 },
  { label: 'May 4',  raw: 4800 },
  { label: 'May 11', raw: 1200 },
  { label: 'May 18', raw: 1500 },
  { label: 'May 25', raw: 2800 },
  { label: 'Jun 1',  raw: 4400 },
  { label: 'Jun 8',  raw: 1200 },
  { label: 'Jun 15', raw: 2400 },
  { label: 'Jun 22', raw: 1300 },
  { label: 'Jun 29', raw: 4400 },
  { label: 'Jul 6',  raw: 1200 },
  { label: 'Jul 13', raw: 1500 },
]
const SMOOTHED = 2450

function WeightedChart() {
  const W = 880, H = 220, padL = 56, padR = 16, padT = 16, padB = 40
  const max = 5200
  const xStep = (W - padL - padR) / (WEEKS.length - 1)

  const rawPts = WEEKS.map((w, i) => [
    padL + i * xStep,
    padT + (H - padT - padB) * (1 - w.raw / max),
  ])
  const smoothY = padT + (H - padT - padB) * (1 - SMOOTHED / max)

  const rawLine = rawPts
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`)
    .join(' ')
  const rawArea = `${rawLine} L ${W - padR} ${H - padB} L ${padL} ${H - padB} Z`

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="pipe-chart" aria-hidden>
      <defs>
        <linearGradient id="areafill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--terracotta)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--terracotta)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Baseline */}
      <line x1={padL} x2={W - padR} y1={H - padB} y2={H - padB} stroke="var(--rule)" strokeWidth="1" />
      <text x={padL - 8} y={padT + 6} textAnchor="end" className="pipe-chart__axis">
        {fmt(max)}
      </text>
      <text x={padL - 8} y={H - padB + 4} textAnchor="end" className="pipe-chart__axis">$0</text>

      {/* RAW: jagged terracotta area + line */}
      <path d={rawArea} fill="url(#areafill)" />
      <path d={rawLine} fill="none" stroke="var(--terracotta)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {rawPts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.5" fill="var(--terracotta)" />
      ))}

      {/* SMOOTHED: flat forest line on top */}
      <line
        x1={padL}
        x2={W - padR}
        y1={smoothY}
        y2={smoothY}
        stroke="var(--forest)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <text x={W - padR - 4} y={smoothY - 8} textAnchor="end" className="pipe-chart__smooth">
        Hearth-smoothed · {fmt(SMOOTHED)}/wk
      </text>

      {/* X labels */}
      {WEEKS.map((w, i) => (
        <text
          key={w.label}
          x={padL + i * xStep}
          y={H - 12}
          textAnchor="middle"
          className="pipe-chart__week"
        >
          {w.label}
        </text>
      ))}
    </svg>
  )
}

export default function Pipeline() {
  const [view, setView] = useState('timeline')
  const [confidence, setConfidence] = useState(85)

  // Live preview math: each 1% delta on a $12K event = $120 of weighted income;
  // dividing across ~6.5 weeks gives ≈ $18/wk per percentage point.
  const delta = confidence - 85
  const weeklyDelta = Math.round((delta * 120) / 6.5)

  return (
    <div className="pipe">
      {/* Top strip — toggle + + Add income */}
      <div className="pipe__strip">
        <div className="pipe__toggle">
          <button
            className={'pipe__toggle-btn' + (view === 'timeline' ? ' pipe__toggle-btn--active' : '')}
            onClick={() => setView('timeline')}
          >
            Timeline
          </button>
          <button
            className={'pipe__toggle-btn' + (view === 'list' ? ' pipe__toggle-btn--active' : '')}
            onClick={() => setView('list')}
          >
            List
          </button>
        </div>
        <button className="btn btn-primary pipe__add">
          <IconPlus width={16} height={16} />
          Add income
        </button>
      </div>

      <div className="pipe__main">
        <div className="pipe__canvas">
          {/* Timeline */}
          <div className="pipe-timeline card">
            <div className="pipe-timeline__axis">
              <div className="pipe-timeline__today">
                <span className="pipe-timeline__today-line" />
                <span className="pipe-timeline__today-label">Today · Apr 27</span>
              </div>
              {MONTHS.map((m) => (
                <div
                  key={m.label}
                  className="pipe-timeline__month"
                  style={{
                    left: `${pctOf(m.start)}%`,
                    width: `${pctOf(m.end) - pctOf(m.start)}%`,
                  }}
                >
                  <span className="pipe-timeline__month-label">{m.label}</span>
                </div>
              ))}
            </div>

            <div className="pipe-timeline__lanes">
              {EVENTS.map((e, i) => (
                <article
                  key={i}
                  className={'pipe-event' + (e.active ? ' pipe-event--active' : '')}
                  style={{
                    left: `${pctOf(e.date)}%`,
                    top: e.lane * 100 + 12 + 'px',
                    borderLeftColor: probColor(e.prob),
                  }}
                >
                  <span className="pipe-event__drag" aria-hidden>
                    <IconDragHandle width={14} height={14} />
                  </span>
                  <div className="pipe-event__head">
                    <span className="pipe-event__client">{e.client}</span>
                    {e.recurring && (
                      <span className="pipe-event__recurring" title="Recurring">
                        <IconRecurring width={13} height={13} />
                      </span>
                    )}
                  </div>
                  <span className="numeric pipe-event__amount">{fmt(e.amount)}</span>
                  <span className="pipe-event__meta">
                    {e.label} ·{' '}
                    <span style={{ color: probColor(e.prob), fontWeight: 600 }}>
                      {e.prob}%
                    </span>
                  </span>
                </article>
              ))}
            </div>
          </div>

          {/* Raw-vs-smoothed area chart — the buffer's signature visual */}
          <section className="pipe-chart-card card">
            <div className="pipe-chart-card__head">
              <span className="t-label">Income forecast — raw vs. smoothed</span>
              <div className="pipe-chart-legend">
                <span className="pipe-chart-legend__item">
                  <span className="pipe-chart-legend__swatch pipe-chart-legend__swatch--raw" />
                  Raw weighted income
                </span>
                <span className="pipe-chart-legend__item">
                  <span className="pipe-chart-legend__swatch pipe-chart-legend__swatch--smooth" />
                  Hearth-smoothed
                </span>
              </div>
            </div>
            <WeightedChart />
            <p className="pipe-chart-card__caption">
              Your raw income swings between{' '}
              <span className="numeric">$1,200</span> and{' '}
              <span className="numeric">$4,800</span> per week. Hearth&rsquo;s
              buffer smooths this into a steady{' '}
              <span className="numeric">$2,450</span>/week — so your spending
              plan doesn&rsquo;t have to swing with it.
            </p>
          </section>

          {/* Teaching nudge */}
          <div className="pipe-nudge">
            <span className="pipe-nudge__icon"><IconInfo width={18} height={18} /></span>
            <p className="pipe-nudge__text">
              Try lowering Northbound&rsquo;s confidence to{' '}
              <span className="numeric">20%</span> — see how your spendable
              adjusts on the Home page.
            </p>
          </div>
        </div>

        {/* Slide-over panel (static example: Acme) */}
        <aside className="pipe-slideover">
          <div className="pipe-slideover__head">
            <span className="t-label">Income detail</span>
            <button className="pipe-slideover__close" aria-label="Close">×</button>
          </div>

          <div className="pipe-slideover__body">
            <span className="t-eyebrow">Client</span>
            <h3 className="pipe-slideover__client">Acme Co.</h3>

            <div className="pipe-slideover__row">
              <span className="t-eyebrow">Amount</span>
              <span className="numeric pipe-slideover__amount">$12,000</span>
            </div>

            <div className="pipe-slideover__row">
              <span className="t-eyebrow">Expected</span>
              <span className="pipe-slideover__val">May 8, 2026</span>
            </div>

            <div className="pipe-slideover__field">
              <div className="pipe-slideover__field-head">
                <span className="t-eyebrow">Confidence</span>
                <span className="numeric pipe-slideover__field-val">{confidence}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={confidence}
                onChange={(e) => setConfidence(parseInt(e.target.value, 10))}
                className="pipe-slideover__slider"
              />
              <span className="pipe-slideover__hint">
                At <span className="numeric">{confidence}%</span> confidence,
                this counts as{' '}
                <span className="numeric" style={{ fontWeight: 600, color: 'var(--terracotta)' }}>
                  {fmt(Math.round(12000 * (confidence / 100)))}
                </span>{' '}
                in your weighted forecast.
              </span>
            </div>

            <div className="pipe-slideover__row">
              <span className="t-eyebrow">Status</span>
              <span className="pipe-slideover__status-pill">
                <span className="pipe-slideover__status-dot" />
                Invoice sent April 22
              </span>
            </div>

            <div className="pipe-slideover__field">
              <span className="t-eyebrow">Notes</span>
              <textarea
                className="pipe-slideover__notes"
                rows="3"
                placeholder="Kickoff moved to Tuesday. Discovery deck due May 6."
                defaultValue="Kickoff moved to Tuesday. Discovery deck due May 6."
              />
            </div>
          </div>

          <div className="pipe-slideover__foot">
            <button className="btn btn-ghost">Cancel</button>
            <button className="btn btn-primary">Save</button>
          </div>
        </aside>
      </div>
    </div>
  )
}

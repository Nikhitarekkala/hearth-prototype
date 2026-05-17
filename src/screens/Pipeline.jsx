import { useEffect, useMemo, useState } from 'react'
import {
  IconPlus,
  IconRecurring,
  IconDragHandle,
  IconInfo,
} from '../components/Icons'
import './Pipeline.css'

// Screen 4 — Income.
// Timeline (or List) of expected income. Clicking a card loads it into
// the slide-over on the right. The slider edits its confidence; Save
// commits to events state, which updates the card color, the timeline
// position lane, and the dual-line chart below.

const TIMELINE_START = new Date(2026, 3, 27) // Apr 27
const TIMELINE_DAYS = 84

const dayOffset = (dateStr) =>
  Math.round((new Date(dateStr) - TIMELINE_START) / (1000 * 60 * 60 * 24))
const pctOf = (dateStr) => (dayOffset(dateStr) / TIMELINE_DAYS) * 100

const fmt = (n) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

const INITIAL_EVENTS = [
  { id: 'maple-may',      client: 'Maple Studios',        amount: 3500,  date: 'May 1 2026',  label: 'May 1',  prob: 95, recurring: true,  lane: 0, notes: '' },
  { id: 'lighthouse-may', client: 'Lighthouse PR',        amount: 2800,  date: 'May 1 2026',  label: 'May 1',  prob: 95, recurring: true,  lane: 1, notes: '' },
  { id: 'acme',           client: 'Acme Brand Refresh',   amount: 12000, date: 'May 8 2026',  label: 'May 8',  prob: 85, recurring: false, lane: 2, notes: 'Kickoff moved to Tuesday. Discovery deck due May 6.', status: 'Invoice sent April 22' },
  { id: 'northbound',     client: 'Northbound pitch',     amount: 7500,  date: 'May 25 2026', label: 'May 25', prob: 40, recurring: false, lane: 2, notes: 'Pitch deck delivered. Awaiting decision.', status: 'Pitch sent April 18' },
  { id: 'maple-jun',      client: 'Maple Studios',        amount: 3500,  date: 'Jun 1 2026',  label: 'Jun 1',  prob: 95, recurring: true,  lane: 0, notes: '' },
  { id: 'lighthouse-jun', client: 'Lighthouse PR',        amount: 2800,  date: 'Jun 1 2026',  label: 'Jun 1',  prob: 95, recurring: true,  lane: 1, notes: '' },
  { id: 'foster',         client: 'Foster & Co. estimate',amount: 4200,  date: 'Jun 18 2026', label: 'Jun 18', prob: 60, recurring: false, lane: 2, notes: 'Estimate accepted, contract pending signature.', status: 'Estimate sent April 25' },
  { id: 'maple-jul',      client: 'Maple Studios',        amount: 3500,  date: 'Jul 1 2026',  label: 'Jul 1',  prob: 95, recurring: true,  lane: 0, notes: '' },
  { id: 'lighthouse-jul', client: 'Lighthouse PR',        amount: 2800,  date: 'Jul 1 2026',  label: 'Jul 1',  prob: 95, recurring: true,  lane: 1, notes: '' },
]

const probColor = (p) =>
  p > 80 ? 'var(--forest)' : p >= 50 ? 'var(--ochre)' : 'var(--clay)'

// Week-buckets for the chart: derived from current events state so the
// chart updates as you commit confidence changes.
const WEEK_LABELS = [
  'Apr 27','May 4','May 11','May 18','May 25','Jun 1','Jun 8','Jun 15','Jun 22','Jun 29','Jul 6','Jul 13',
]
const SMOOTHED = 2450

function computeWeeks(events) {
  // Bucket weighted amounts into 12 weekly slots based on date offset.
  const buckets = new Array(12).fill(0)
  for (const e of events) {
    const wk = Math.min(11, Math.max(0, Math.floor(dayOffset(e.date) / 7)))
    buckets[wk] += e.amount * (e.prob / 100)
  }
  return WEEK_LABELS.map((label, i) => ({ label, raw: buckets[i] }))
}

function WeightedChart({ weeks }) {
  const W = 880, H = 220, padL = 56, padR = 16, padT = 16, padB = 40
  const max = Math.max(5200, ...weeks.map((w) => w.raw)) * 1.05
  const xStep = (W - padL - padR) / (weeks.length - 1)

  const rawPts = weeks.map((w, i) => [
    padL + i * xStep,
    padT + (H - padT - padB) * (1 - w.raw / max),
  ])
  const smoothY = padT + (H - padT - padB) * (1 - SMOOTHED / max)
  const rawLine = rawPts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ')
  const rawArea = `${rawLine} L ${W - padR} ${H - padB} L ${padL} ${H - padB} Z`

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="pipe-chart" aria-hidden>
      <defs>
        <linearGradient id="areafill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--terracotta)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--terracotta)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1={padL} x2={W - padR} y1={H - padB} y2={H - padB} stroke="var(--rule)" strokeWidth="1" />
      <text x={padL - 8} y={padT + 6} textAnchor="end" className="pipe-chart__axis">{fmt(Math.round(max))}</text>
      <text x={padL - 8} y={H - padB + 4} textAnchor="end" className="pipe-chart__axis">$0</text>

      <path d={rawArea} fill="url(#areafill)" />
      <path d={rawLine} fill="none" stroke="var(--terracotta)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {rawPts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.5" fill="var(--terracotta)" />)}

      <line x1={padL} x2={W - padR} y1={smoothY} y2={smoothY} stroke="var(--forest)" strokeWidth="2.5" strokeLinecap="round" />
      <text x={W - padR - 4} y={smoothY - 8} textAnchor="end" className="pipe-chart__smooth">
        Hearth-smoothed · {fmt(SMOOTHED)}/wk
      </text>

      {weeks.map((w, i) => (
        <text key={w.label} x={padL + i * xStep} y={H - 12} textAnchor="middle" className="pipe-chart__week">
          {w.label}
        </text>
      ))}
    </svg>
  )
}

const MONTHS = [
  { label: 'May 2026',  start: 'May 1 2026',  end: 'May 31 2026' },
  { label: 'June 2026', start: 'Jun 1 2026',  end: 'Jun 30 2026' },
  { label: 'July 2026', start: 'Jul 1 2026',  end: 'Jul 20 2026' },
]

export default function Pipeline() {
  const [events, setEvents]       = useState(INITIAL_EVENTS)
  const [view, setView]           = useState('timeline')   // 'timeline' | 'list'
  const [activeId, setActiveId]   = useState('acme')       // null = slide-over closed
  const [draftConf, setDraftConf] = useState(85)           // slider working value
  const [draftNotes, setDraftNotes] = useState('')

  // Sync draft state to whichever event is active.
  const active = useMemo(() => events.find((e) => e.id === activeId) || null, [events, activeId])
  useEffect(() => {
    if (active) {
      setDraftConf(active.prob)
      setDraftNotes(active.notes || '')
    }
  }, [activeId, active])

  const weeks = useMemo(() => computeWeeks(events), [events])

  // Live preview math for the slider.
  const weeklyDelta = active
    ? Math.round((draftConf - active.prob) * active.amount / 100 / 6.5)
    : 0
  const weightedAt = active
    ? Math.round(active.amount * (draftConf / 100))
    : 0

  const openCard  = (id) => setActiveId(id)
  const closeSlide = () => setActiveId(null)
  const cancelEdit = () => {
    if (!active) return
    setDraftConf(active.prob)
    setDraftNotes(active.notes || '')
  }
  const saveEdit = () => {
    if (!active) return
    setEvents((evs) =>
      evs.map((e) => (e.id === active.id ? { ...e, prob: draftConf, notes: draftNotes } : e))
    )
  }

  const addIncome = () => {
    const id = 'new-' + Date.now()
    const stub = {
      id,
      client: 'New income',
      amount: 2500,
      date: 'May 15 2026',
      label: 'May 15',
      prob: 60,
      recurring: false,
      lane: 2,
      notes: '',
      status: 'Just added',
    }
    setEvents((evs) => [...evs, stub])
    setActiveId(id)
  }

  // Nudge button — sets Northbound's confidence to 20% and opens it.
  const tryNudge = () => {
    setEvents((evs) =>
      evs.map((e) => (e.id === 'northbound' ? { ...e, prob: 20 } : e))
    )
    setActiveId('northbound')
  }

  return (
    <div className="pipe">
      {/* Top strip */}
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
        <button className="btn btn-primary pipe__add" onClick={addIncome}>
          <IconPlus width={16} height={16} />
          Add income
        </button>
      </div>

      <div className="pipe__main">
        <div className="pipe__canvas">
          {view === 'timeline' ? (
            <Timeline events={events} activeId={activeId} onSelect={openCard} />
          ) : (
            <ListView events={events} activeId={activeId} onSelect={openCard} />
          )}

          {/* Chart re-computes from events state */}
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
            <WeightedChart weeks={weeks} />
            <p className="pipe-chart-card__caption">
              Your raw income swings between{' '}
              <span className="numeric">$1,200</span> and{' '}
              <span className="numeric">$4,800</span> per week. Hearth&rsquo;s
              buffer smooths this into a steady{' '}
              <span className="numeric">$2,450</span>/week — so your spending
              plan doesn&rsquo;t have to swing with it.
            </p>
          </section>

          {/* Teaching nudge — now clickable */}
          <button className="pipe-nudge" onClick={tryNudge}>
            <span className="pipe-nudge__icon"><IconInfo width={18} height={18} /></span>
            <p className="pipe-nudge__text">
              Try lowering Northbound&rsquo;s confidence to{' '}
              <span className="numeric">20%</span> — see how your spendable
              adjusts on the Home page.
            </p>
            <span className="pipe-nudge__cta">Try it →</span>
          </button>
        </div>

        {/* ===== Slide-over panel ===== */}
        {active ? (
          <aside className="pipe-slideover">
            <div className="pipe-slideover__head">
              <span className="t-label">Income detail</span>
              <button
                className="pipe-slideover__close"
                aria-label="Close"
                onClick={closeSlide}
              >×</button>
            </div>

            <div className="pipe-slideover__body">
              <span className="t-eyebrow">Client</span>
              <h3 className="pipe-slideover__client">{active.client}</h3>

              <div className="pipe-slideover__row">
                <span className="t-eyebrow">Amount</span>
                <span className="numeric pipe-slideover__amount">{fmt(active.amount)}</span>
              </div>

              <div className="pipe-slideover__row">
                <span className="t-eyebrow">Expected</span>
                <span className="pipe-slideover__val">{active.label}, 2026</span>
              </div>

              <div className="pipe-slideover__field">
                <div className="pipe-slideover__field-head">
                  <span className="t-eyebrow">Confidence</span>
                  <span className="numeric pipe-slideover__field-val">{draftConf}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={draftConf}
                  onChange={(e) => setDraftConf(parseInt(e.target.value, 10))}
                  className="pipe-slideover__slider"
                />
                <span className="pipe-slideover__hint">
                  At <span className="numeric">{draftConf}%</span>, this counts as{' '}
                  <span className="numeric" style={{ fontWeight: 600, color: 'var(--terracotta)' }}>
                    {fmt(weightedAt)}
                  </span>{' '}
                  in your weighted forecast.
                  {draftConf !== active.prob && (
                    <>
                      {' '}<span style={{ color: weeklyDelta >= 0 ? 'var(--forest)' : 'var(--clay)' }}>
                        ({weeklyDelta >= 0 ? '+' : '−'}<span className="numeric">${Math.abs(weeklyDelta)}</span>/wk spendable)
                      </span>
                    </>
                  )}
                </span>
              </div>

              {active.status && (
                <div className="pipe-slideover__row">
                  <span className="t-eyebrow">Status</span>
                  <span className="pipe-slideover__status-pill">
                    <span className="pipe-slideover__status-dot" />
                    {active.status}
                  </span>
                </div>
              )}

              <div className="pipe-slideover__field">
                <span className="t-eyebrow">Notes</span>
                <textarea
                  className="pipe-slideover__notes"
                  rows="3"
                  placeholder="Add a note about this income…"
                  value={draftNotes}
                  onChange={(e) => setDraftNotes(e.target.value)}
                />
              </div>
            </div>

            <div className="pipe-slideover__foot">
              <button className="btn btn-ghost" onClick={cancelEdit}>Cancel</button>
              <button className="btn btn-primary" onClick={saveEdit}>Save</button>
            </div>
          </aside>
        ) : (
          <aside className="pipe-slideover pipe-slideover--empty">
            <p className="pipe-slideover__empty">
              Select an income event on the left to edit it.
            </p>
          </aside>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────
function Timeline({ events, activeId, onSelect }) {
  return (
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
        {events.map((e) => (
          <article
            key={e.id}
            className={'pipe-event' + (activeId === e.id ? ' pipe-event--active' : '')}
            style={{
              left: `${pctOf(e.date)}%`,
              top: e.lane * 100 + 12 + 'px',
              borderLeftColor: probColor(e.prob),
            }}
            onClick={() => onSelect(e.id)}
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
  )
}

// ─────────────────────────────────────────────────────────────────────
function ListView({ events, activeId, onSelect }) {
  // Sort by date for the list
  const sorted = [...events].sort((a, b) => new Date(a.date) - new Date(b.date))
  return (
    <div className="pipe-list card">
      <div className="pipe-list__head">
        <span>Date</span>
        <span>Client</span>
        <span>Amount</span>
        <span>Confidence</span>
        <span>Weighted</span>
      </div>
      {sorted.map((e) => (
        <button
          key={e.id}
          type="button"
          className={'pipe-list__row' + (activeId === e.id ? ' pipe-list__row--active' : '')}
          onClick={() => onSelect(e.id)}
          style={{ borderLeftColor: probColor(e.prob) }}
        >
          <span className="pipe-list__date">{e.label}</span>
          <span className="pipe-list__client">
            {e.client}
            {e.recurring && (
              <span className="pipe-list__recur" title="Recurring">
                <IconRecurring width={12} height={12} />
              </span>
            )}
          </span>
          <span className="numeric pipe-list__amount">{fmt(e.amount)}</span>
          <span className="numeric pipe-list__prob" style={{ color: probColor(e.prob) }}>
            {e.prob}%
          </span>
          <span className="numeric pipe-list__weighted">
            {fmt(Math.round(e.amount * (e.prob / 100)))}
          </span>
        </button>
      ))}
    </div>
  )
}

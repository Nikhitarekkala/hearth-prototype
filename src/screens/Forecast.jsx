import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { IconArrowRight, FlameGlyph } from '../components/Icons'
import { getVariant } from '../data/incomeTypes'
import './Forecast.css'

// Screen 3 — Forecast preview. The chart changes per type. The freelance
// branch's highlight is a button that simulates the Acme slip — the bar
// shifts and the highlight copy swaps to reflect the new world.

export default function Forecast() {
  const [params] = useSearchParams()
  const type = params.get('type') || 'freelance'
  const variant = getVariant(type)
  const navigate = useNavigate()

  // Only the freelance branch's highlight is interactive ("Tap to simulate").
  const [slipped, setSlipped] = useState(false)
  const canSimulate = type === 'freelance'

  const highlightText = canSimulate && slipped
    ? 'Acme slipped 30 days. Your June spendable drops by $620/wk, but your buffer keeps you on the August trip.'
    : variant.forecast.highlight

  return (
    <div className="onb-frame forecast">
      <div className="onb-heading forecast__heading">
        <span className="t-eyebrow">{variant.label}</span>
        <h1 className="forecast__head">{variant.forecast.headline}</h1>
        <p className="onb-heading__sub">{variant.forecast.sub}</p>
      </div>

      <div className="forecast-card card">
        <ChartFor type={variant.forecast.chart} slipped={slipped} />
      </div>

      {canSimulate ? (
        <button
          className={'forecast-highlight forecast-highlight--button' + (slipped ? ' forecast-highlight--on' : '')}
          onClick={() => setSlipped((v) => !v)}
          aria-pressed={slipped}
        >
          <span className="forecast-highlight__icon"><FlameGlyph size={18} /></span>
          <p className="forecast-highlight__text">{highlightText}</p>
          <span className="forecast-highlight__cta">
            {slipped ? 'Reset →' : 'Tap to simulate →'}
          </span>
        </button>
      ) : (
        <div className="forecast-highlight">
          <span className="forecast-highlight__icon"><FlameGlyph size={18} /></span>
          <p className="forecast-highlight__text">{highlightText}</p>
        </div>
      )}

      <div className="onb-actions">
        <button
          className="btn btn-primary"
          onClick={() => navigate(`/onboarding/recommendation?type=${type}`)}
        >
          Continue
          <IconArrowRight />
        </button>
      </div>
    </div>
  )
}

function ChartFor({ type, slipped }) {
  switch (type) {
    case 'gantt':       return <GanttChart slipped={slipped} />
    case 'fan':         return <FanChart />
    case 'stackedBar':  return <StackedBarChart />
    case 'stackedArea': return <StackedAreaChart />
    default:            return null
  }
}

// ─────────────────────────────────────────────────────────────────────
// 1) GANTT — Project-based freelance
// Horizontal bars for each project across the next 90 days.
// ─────────────────────────────────────────────────────────────────────
function GanttChart({ slipped = false }) {
  const W = 880, padL = 180, padR = 24, padT = 32, padB = 36, rowH = 56
  // Days 0-89 from today. When slipped, Acme shifts 30 days right.
  const slip = slipped ? 30 : 0
  const PROJECTS = [
    { client: 'Acme Co.',      project: 'Website redesign',  start: 0 + slip,  end: 32 + slip, amount: '$8,500',    status: 'active',    color: slipped ? 'var(--ochre)' : 'var(--forest)' },
    { client: 'Maple Studios', project: 'Brand retainer',    start: 0,         end: 89,         amount: '$3,500/mo', status: 'recurring', color: 'var(--terracotta)' },
    { client: 'Foster & Co.',  project: 'Logo + identity',   start: 18,        end: 35,         amount: '$4,200',    status: 'pending',   color: 'var(--ochre)' },
  ]
  const H = padT + PROJECTS.length * rowH + padB
  const xFor = (d) => padL + ((W - padL - padR) * d) / 89

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="forecast-chart" aria-hidden>
      {/* Today marker */}
      <line x1={xFor(0)} x2={xFor(0)} y1={padT - 8} y2={H - padB + 4}
            stroke="var(--terracotta)" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />
      <text x={xFor(0) + 6} y={padT - 12} className="forecast-chart__today">
        TODAY · MAY 14
      </text>

      {/* Month dividers + labels */}
      {[
        { d: 17, label: 'Jun 1' },
        { d: 48, label: 'Jul 1' },
        { d: 78, label: 'Aug 1' },
      ].map((m) => (
        <g key={m.label}>
          <line x1={xFor(m.d)} x2={xFor(m.d)} y1={padT - 4} y2={H - padB}
                stroke="var(--rule)" strokeWidth="1" strokeDasharray="2 4" />
          <text x={xFor(m.d)} y={H - padB + 18} textAnchor="middle"
                className="forecast-chart__axis">{m.label}</text>
        </g>
      ))}

      {/* Project lanes */}
      {PROJECTS.map((p, i) => {
        const y = padT + i * rowH + 12
        const barY = y + 8
        const barW = xFor(p.end) - xFor(p.start)
        return (
          <g key={p.client}>
            {/* Client + project name (left rail) */}
            <text x={16} y={y + 14} className="forecast-chart__rail-client">
              {p.client}
            </text>
            <text x={16} y={y + 30} className="forecast-chart__rail-project">
              {p.project}
            </text>

            {/* Lane background */}
            <rect x={padL} y={barY} width={W - padL - padR} height="20"
                  fill="var(--bg)" rx="6" />

            {/* The bar */}
            <rect x={xFor(p.start)} y={barY} width={barW} height="20"
                  fill={p.color} rx="6" opacity="0.85" />

            {/* Amount label (right end of bar) */}
            <text
              x={xFor(p.end) - 8}
              y={barY + 14}
              textAnchor="end"
              className="forecast-chart__bar-label"
            >
              {p.amount}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

// ─────────────────────────────────────────────────────────────────────
// 2) FAN — Commission-based: worst / expected / best
// Three cumulative income lines fanning across 12 weeks.
// ─────────────────────────────────────────────────────────────────────
function FanChart() {
  const W = 880, H = 320, padL = 56, padR = 24, padT = 24, padB = 44
  const weeks = 12
  const max = 36000
  const xFor = (w) => padL + ((W - padL - padR) * w) / weeks
  const yFor = (v) => padT + (H - padT - padB) * (1 - v / max)

  // Cumulative running totals.  Deal closes step up the line.
  // Best: deal 1 (week 7), deal 2 (week 10), deal 3 (week 12)
  // Expected: deal 1 (week 8), deal 2 (week 11), deal 3 misses
  // Worst: deal 1 (week 9), deals 2 & 3 miss
  const seriesBest     = [0, 0, 0, 0, 0, 0, 0, 14000, 14000, 14000, 25500, 25500, 33700]
  const seriesExpected = [0, 0, 0, 0, 0, 0, 0, 0,     14000, 14000, 14000, 25500, 25500]
  const seriesWorst    = [0, 0, 0, 0, 0, 0, 0, 0,     0,     14000, 14000, 14000, 14000]

  const pathFor = (s) =>
    s.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i)} ${yFor(v)}`).join(' ')

  const areaBetween = (top, bot) => {
    const topD = top.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i)} ${yFor(v)}`).join(' ')
    const botD = bot
      .slice()
      .reverse()
      .map((v, i) => `L ${xFor(bot.length - 1 - i)} ${yFor(v)}`)
      .join(' ')
    return `${topD} ${botD} Z`
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="forecast-chart" aria-hidden>
      <defs>
        <linearGradient id="fanFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--terracotta)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--terracotta)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Baseline */}
      <line x1={padL} x2={W - padR} y1={H - padB} y2={H - padB}
            stroke="var(--rule)" strokeWidth="1" />

      {/* Y-axis labels */}
      <text x={padL - 8} y={padT + 6} textAnchor="end" className="forecast-chart__axis">
        $36K
      </text>
      <text x={padL - 8} y={H - padB + 4} textAnchor="end" className="forecast-chart__axis">$0</text>

      {/* Filled spread between worst and best (the "fan") */}
      <path d={areaBetween(seriesBest, seriesWorst)} fill="url(#fanFill)" />

      {/* The three lines */}
      <path d={pathFor(seriesBest)}     fill="none" stroke="var(--terracotta)" strokeWidth="2"   strokeLinecap="round" strokeLinejoin="round" />
      <path d={pathFor(seriesExpected)} fill="none" stroke="var(--ochre)"      strokeWidth="2"   strokeLinecap="round" strokeLinejoin="round" />
      <path d={pathFor(seriesWorst)}    fill="none" stroke="var(--clay)"       strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 4" />

      {/* End labels */}
      <text x={xFor(weeks) + 4} y={yFor(seriesBest[weeks])} className="forecast-chart__end forecast-chart__end--best">
        Best · $33.7K
      </text>
      <text x={xFor(weeks) + 4} y={yFor(seriesExpected[weeks])} className="forecast-chart__end forecast-chart__end--exp">
        Expected · $25.5K
      </text>
      <text x={xFor(weeks) + 4} y={yFor(seriesWorst[weeks])} className="forecast-chart__end forecast-chart__end--worst">
        Worst · $14K
      </text>

      {/* X-axis week markers */}
      {[0, 4, 8, 12].map((w) => (
        <text key={w} x={xFor(w)} y={H - 14} textAnchor="middle" className="forecast-chart__axis">
          {w === 0 ? 'Today' : `Wk ${w}`}
        </text>
      ))}
    </svg>
  )
}

// ─────────────────────────────────────────────────────────────────────
// 3) STACKED BAR — Mixed: fixed base + variable on top
// ─────────────────────────────────────────────────────────────────────
function StackedBarChart() {
  const W = 880, H = 300, padL = 56, padR = 24, padT = 24, padB = 44
  const months = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr']
  const base = 5200
  const variable = [800, 1400, 500, 1200, 600, 1100]
  const max = 7000
  const gap = 22
  const barW = (W - padL - padR - gap * (months.length - 1)) / months.length
  const xFor = (i) => padL + i * (barW + gap)
  const yFor = (v) => padT + (H - padT - padB) * (1 - v / max)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="forecast-chart" aria-hidden>
      {/* Baseline */}
      <line x1={padL} x2={W - padR} y1={H - padB} y2={H - padB}
            stroke="var(--rule)" strokeWidth="1" />

      {/* Y-axis labels */}
      <text x={padL - 8} y={padT + 6} textAnchor="end" className="forecast-chart__axis">$7K</text>
      <text x={padL - 8} y={yFor(base) + 4} textAnchor="end" className="forecast-chart__axis">$5.2K</text>
      <text x={padL - 8} y={H - padB + 4} textAnchor="end" className="forecast-chart__axis">$0</text>

      {/* "Salary baseline" guide */}
      <line x1={padL} x2={W - padR} y1={yFor(base)} y2={yFor(base)}
            stroke="var(--forest)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />

      {/* Stacked bars */}
      {months.map((m, i) => {
        const baseTop = yFor(base)
        const varTop = yFor(base + variable[i])
        const x = xFor(i)
        return (
          <g key={m}>
            {/* Base (forest) */}
            <rect x={x} y={baseTop} width={barW} height={H - padB - baseTop}
                  fill="var(--forest)" opacity="0.85" rx="3" />
            {/* Variable (terracotta) on top */}
            <rect x={x} y={varTop} width={barW} height={baseTop - varTop}
                  fill="var(--terracotta)" opacity="0.85" rx="3" />
            {/* Month label */}
            <text x={x + barW / 2} y={H - 14} textAnchor="middle" className="forecast-chart__axis">{m}</text>
          </g>
        )
      })}

      {/* Legend */}
      <g transform={`translate(${W - padR - 200}, ${padT})`}>
        <rect width="10" height="10" fill="var(--terracotta)" opacity="0.85" rx="2" />
        <text x="18" y="9" className="forecast-chart__legend">Variable</text>
        <rect y="18" width="10" height="10" fill="var(--forest)" opacity="0.85" rx="2" />
        <text x="18" y="27" className="forecast-chart__legend">Base salary</text>
      </g>
    </svg>
  )
}

// ─────────────────────────────────────────────────────────────────────
// 4) STACKED AREA — Multiple streams
// ─────────────────────────────────────────────────────────────────────
function StackedAreaChart() {
  const W = 880, H = 320, padL = 56, padR = 24, padT = 24, padB = 44
  const months = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr']
  // Per-stream values per month
  const streams = [
    { name: 'YouTube AdSense',   data: [1100, 1250, 1180, 1320, 1290, 1420], color: 'var(--terracotta)' },
    { name: 'Newsletter sponsors', data: [400,  500,  650,  700,  900,  1100], color: 'var(--ochre)' },
    { name: 'Consulting',        data: [2200, 2800, 1600, 3100, 1800, 2700], color: 'var(--forest)' },
    { name: 'Etsy shop',         data: [780,  820,  760,  810,  790,  830],  color: 'var(--clay)' },
  ]
  const max = 6500
  const xFor = (i) => padL + ((W - padL - padR) * i) / (months.length - 1)
  const yFor = (v) => padT + (H - padT - padB) * (1 - v / max)

  // Build cumulative stack
  const cumulative = months.map((_, i) =>
    streams.reduce((acc, s, idx) => {
      acc.push((acc[idx - 1] || 0) + s.data[i])
      return acc
    }, [])
  )

  // For each stream, build top + bottom paths and combine into an area
  const areas = streams.map((s, sIdx) => {
    const topPts = months.map((_, i) => [xFor(i), yFor(cumulative[i][sIdx])])
    const botPts = months.map((_, i) => [
      xFor(i),
      sIdx === 0 ? yFor(0) : yFor(cumulative[i][sIdx - 1]),
    ])
    const topD = topPts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ')
    const botD = botPts
      .slice()
      .reverse()
      .map(([x, y]) => `L ${x} ${y}`)
      .join(' ')
    return { d: `${topD} ${botD} Z`, color: s.color, name: s.name }
  })

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="forecast-chart" aria-hidden>
      {/* Baseline */}
      <line x1={padL} x2={W - padR} y1={H - padB} y2={H - padB}
            stroke="var(--rule)" strokeWidth="1" />

      {/* Y-axis labels */}
      <text x={padL - 8} y={padT + 6} textAnchor="end" className="forecast-chart__axis">$6.5K</text>
      <text x={padL - 8} y={H - padB + 4} textAnchor="end" className="forecast-chart__axis">$0</text>

      {/* Stacked areas */}
      {areas.map((a) => (
        <path key={a.name} d={a.d} fill={a.color} opacity="0.8" />
      ))}

      {/* Month labels */}
      {months.map((m, i) => (
        <text key={m} x={xFor(i)} y={H - 14} textAnchor="middle" className="forecast-chart__axis">
          {m}
        </text>
      ))}

      {/* Legend on the right */}
      <g transform={`translate(${W - padR - 200}, ${padT})`}>
        {streams.map((s, i) => (
          <g key={s.name} transform={`translate(0, ${i * 18})`}>
            <rect width="10" height="10" fill={s.color} opacity="0.85" rx="2" />
            <text x="18" y="9" className="forecast-chart__legend">{s.name}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}

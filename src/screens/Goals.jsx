import { IconPlus, IconInfo } from '../components/Icons'
import './Goals.css'

// Screen 6 — Goals & Buffer.
// Section 1: THE BUFFER hero (full-width, the smoothing engine explained).
// Section 2: Italy trip with progress ring + adaptive funding plan.
// Section 3: Sensitivity card.

// 6-month raw vs. smoothed series for the buffer hero chart. Same shape
// as the Home salary chart but bigger and annotated with the absorb/payout
// moments that prove the buffer is doing work.
const BUFFER_MONTHS = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr']
const BUFFER_RAW    = [9000, 11500, 7200, 13500, 6500, 16000]
const BUFFER_FLAT   = 9800

function BufferChart() {
  const W = 520, H = 220, padL = 28, padR = 24, padT = 28, padB = 36
  const max = 17500, min = 5000
  const yOf = (v) => padT + (H - padT - padB) * (1 - (v - min) / (max - min))
  const xs = BUFFER_RAW.map((_, i) => padL + (i / (BUFFER_RAW.length - 1)) * (W - padL - padR))
  const ysRaw = BUFFER_RAW.map(yOf)

  const rawLine = ysRaw
    .map((y, i) => `${i === 0 ? 'M' : 'L'} ${xs[i]} ${y}`)
    .join(' ')
  const rawArea = `${rawLine} L ${xs[xs.length - 1]} ${H - padB} L ${xs[0]} ${H - padB} Z`
  const flatY = yOf(BUFFER_FLAT)

  // Indices for the annotated months
  const marchI = 4, aprilI = 5

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="goal-buffer__chart" aria-hidden>
      <defs>
        <linearGradient id="bufferfill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--terracotta)" stopOpacity="0.20" />
          <stop offset="100%" stopColor="var(--terracotta)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Baseline */}
      <line x1={padL} x2={W - padR} y1={H - padB} y2={H - padB}
            stroke="var(--rule)" strokeWidth="1" />

      {/* Raw jagged income */}
      <path d={rawArea}  fill="url(#bufferfill)" />
      <path d={rawLine}  stroke="var(--terracotta)" strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {ysRaw.map((y, i) => (
        <circle key={i} cx={xs[i]} cy={y} r="2.5" fill="var(--terracotta)" />
      ))}

      {/* Smoothed flat forest line on top */}
      <line x1={padL} x2={W - padR} y1={flatY} y2={flatY}
            stroke="var(--forest)" strokeWidth="2.5" strokeLinecap="round" />

      {/* Annotation lines — March absorb, April payout */}
      <line x1={xs[marchI]} x2={xs[marchI]} y1={ysRaw[marchI]} y2={flatY}
            stroke="var(--ochre)" strokeWidth="1" strokeDasharray="2 3" />
      <line x1={xs[aprilI]} x2={xs[aprilI]} y1={ysRaw[aprilI]} y2={flatY}
            stroke="var(--forest)" strokeWidth="1" strokeDasharray="2 3" />

      {/* Annotation labels */}
      <text x={xs[marchI] - 6} y={ysRaw[marchI] + 18}
            textAnchor="end" className="goal-buffer__annot goal-buffer__annot--ochre">
        Mar: +$8,200 absorbed
      </text>
      <text x={xs[aprilI] - 6} y={ysRaw[aprilI] - 8}
            textAnchor="end" className="goal-buffer__annot goal-buffer__annot--forest">
        Apr: −$3,300 paid out
      </text>

      {/* X labels */}
      {BUFFER_MONTHS.map((m, i) => (
        <text key={m} x={xs[i]} y={H - 12} textAnchor="middle"
              className="goal-buffer__chart-label">{m}</text>
      ))}
    </svg>
  )
}

// Italy goal ring — pure SVG.
function Ring({ pct = 62, size = 200, stroke = 14 }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c * (1 - pct / 100)
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
      <circle cx={size / 2} cy={size / 2} r={r}
              stroke="var(--rule)" strokeWidth={stroke} fill="none" />
      <circle cx={size / 2} cy={size / 2} r={r}
              stroke="var(--terracotta)" strokeWidth={stroke} fill="none"
              strokeLinecap="round"
              strokeDasharray={c} strokeDashoffset={offset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              style={{ transition: 'stroke-dashoffset 600ms cubic-bezier(.22,.61,.36,1)' }} />
    </svg>
  )
}

export default function Goals() {
  return (
    <div className="goals">
      <div className="goals__strip">
        <button className="btn btn-ghost goals__add">
          <IconPlus width={14} height={14} />
          Add goal
        </button>
      </div>

      {/* ----- SECTION 1 — THE BUFFER (the killer feature) ----- */}
      <section className="goal-buffer card">
        <div className="goal-buffer__left">
          <span className="t-label">Your smoothing buffer</span>
          <h2 className="goal-buffer__head">
            Turns lumpy income into a steady salary.
          </h2>
          <span className="numeric goal-buffer__num">$5,400</span>
          <span className="goal-buffer__num-sub">currently held in buffer</span>

          <ul className="goal-buffer__stats">
            <li>
              <span className="numeric goal-buffer__stat-num">$9,800/mo</span>
              <span className="goal-buffer__stat-label">salary it can sustain</span>
            </li>
            <li>
              <span className="numeric goal-buffer__stat-num">$14,200</span>
              <span className="goal-buffer__stat-label">smoothed YTD into your spending plan</span>
            </li>
            <li>
              <span className="goal-buffer__stat-num goal-buffer__stat-num--text">
                Through July 12
              </span>
              <span className="goal-buffer__stat-label">runway from buffer alone</span>
            </li>
          </ul>

          <button className="goal-buffer__how">
            <IconInfo width={14} height={14} />
            How the buffer works →
          </button>
        </div>

        <div className="goal-buffer__right">
          <BufferChart />
          <div className="goal-buffer__legend">
            <span className="goal-buffer__legend-item">
              <span className="goal-buffer__legend-swatch goal-buffer__legend-swatch--raw" />
              Raw income
            </span>
            <span className="goal-buffer__legend-item">
              <span className="goal-buffer__legend-swatch goal-buffer__legend-swatch--smooth" />
              Your Hearth salary
            </span>
          </div>
        </div>
      </section>

      {/* ----- SECTION 2 — Italy trip ----- */}
      <section className="goal-italy card">
        <div className="goal-italy__head">
          <span className="t-label">Goal</span>
          <h2 className="goal-italy__name">Italy trip · August 2026</h2>
          <div className="goal-italy__meta">
            <div className="goal-italy__target">
              <span className="t-eyebrow">Target</span>
              <span className="numeric goal-italy__target-val">$4,200</span>
            </div>
            <span className="goal-pill">
              <span className="goal-pill__dot" />
              On track — Projected Aug 12
            </span>
          </div>
        </div>

        <div className="goal-italy__body">
          <div className="goal-italy__ring">
            <Ring pct={62} />
            <div className="goal-italy__ring-inner">
              <span className="numeric goal-italy__ring-num">$2,604</span>
              <span className="goal-italy__ring-sub">of $4,200</span>
            </div>
          </div>

          <div className="goal-italy__plan">
            <span className="t-label">How Hearth is funding this</span>
            <ul className="goal-fund">
              <li className="goal-fund__row">
                <span className="goal-fund__dot" style={{ background: 'var(--forest)' }} />
                <span className="goal-fund__head">Strong months</span>
                <span className="goal-fund__text">
                  <span className="numeric">8%</span> of overage flows here automatically
                </span>
              </li>
              <li className="goal-fund__row">
                <span className="goal-fund__dot" style={{ background: 'var(--ochre)' }} />
                <span className="goal-fund__head">Typical months</span>
                <span className="goal-fund__text">
                  <span className="numeric">$180</span>/week from your spending plan
                </span>
              </li>
              <li className="goal-fund__row">
                <span className="goal-fund__dot" style={{ background: 'var(--clay)' }} />
                <span className="goal-fund__head">Slow months</span>
                <span className="goal-fund__text">
                  Funding pauses. We don&rsquo;t break your plan to chase a goal.
                </span>
              </li>
            </ul>
            <p className="goal-fund__caption">
              This is why your goal didn&rsquo;t break when March was slow.
            </p>
          </div>
        </div>
      </section>

      {/* ----- SECTION 3 — Sensitivity ----- */}
      <section className="goal-card card">
        <span className="t-label">What would move this</span>
        <ul className="goal-sens">
          <li className="goal-sens__row">
            <span className="goal-sens__cond">If Northbound closes</span>
            <span className="goal-sens__sep">→</span>
            <span className="goal-sens__outcome">
              You&rsquo;d hit your goal 3 weeks early ({" "}
              <span className="goal-sens__date">July 22</span>{" "})
            </span>
          </li>
          <li className="goal-sens__row">
            <span className="goal-sens__cond">
              If you land one more <span className="numeric">$2K</span> project
            </span>
            <span className="goal-sens__sep">→</span>
            <span className="goal-sens__outcome">
              On track for{' '}
              <span className="goal-sens__date">July 28</span>
            </span>
          </li>
        </ul>
      </section>
    </div>
  )
}

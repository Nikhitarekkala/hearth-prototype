import { useState } from 'react'
import { IconCheck, IconArrowDown } from '../components/Icons'
import './Decisions.css'

// Screen 5 — Decisions: "Can I afford this?"
// The screen that proves Hearth is an advisor, not a dashboard.
// Left rail: the question. Right card: the verdict, reasoning, and "what would make this a clear yes".

const QUESTION_CHIPS = [
  { id: 'italy',    label: 'Take the Italy trip ($4,200)' },
  { id: 'lease',    label: 'Sign a $2,400/mo lease' },
  { id: 'macbook',  label: 'Buy a new MacBook ($2,800)' },
  { id: 'pause',    label: 'Pause work for September' },
]

const RECENT = [
  { label: '$1,200 dental work — March 12',          verdict: 'Yes, easily',       tone: 'forest' },
  { label: 'Quarterly tax payment — March 31',       verdict: 'On time',           tone: 'forest' },
  { label: '$8K equipment upgrade — Feb 10',         verdict: 'Yes, with caveats', tone: 'ochre' },
  { label: 'Take fewer projects in summer — Feb 1',  verdict: 'Not yet',           tone: 'clay'  },
]

// Stylized 2-line down-sparkline for the runway impact tile.
function ImpactSpark() {
  return (
    <svg width="80" height="24" viewBox="0 0 80 24" fill="none" aria-hidden>
      <path
        d="M0 6 C 18 8, 28 10, 40 14 S 65 21, 80 22"
        stroke="var(--ochre)"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

export default function Decisions() {
  const [selectedChip, setSelectedChip] = useState('italy')
  const [question, setQuestion] = useState('Can I afford the Italy trip in August?')

  return (
    <div className="dec">
      <p className="dec__subtitle">The question you actually ask yourself.</p>

      <div className="dec__grid">
        {/* ----- LEFT: Ask Hearth + recent decisions ----- */}
        <aside className="dec-left">
          <span className="t-label">Ask Hearth</span>

          <textarea
            className="dec-ask"
            rows="3"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Try: 'Can I afford the Italy trip in August?'"
          />

          <div className="dec-chips">
            {QUESTION_CHIPS.map((c) => (
              <button
                key={c.id}
                className={
                  'dec-chip' + (selectedChip === c.id ? ' dec-chip--active' : '')
                }
                onClick={() => setSelectedChip(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="dec-recent">
            <span className="t-label">Recent decisions</span>
            <ul className="dec-recent__list">
              {RECENT.map((r) => (
                <li className="dec-recent__row" key={r.label}>
                  <span className="dec-recent__label">{r.label}</span>
                  <span className={`dec-pill dec-pill--${r.tone}`}>
                    {r.verdict}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* ----- RIGHT: Hearth's Take ----- */}
        <section className="dec-take">
          <span className="t-label">Hearth&rsquo;s take</span>
          <h2 className="dec-take__question">
            The Italy trip — <span className="numeric">$4,200</span>, August 2026
          </h2>

          {/* Verdict block */}
          <div className="dec-verdict">
            <span className="dec-verdict__label">Yes, with caveats</span>
            <div className="dec-verdict__conf">
              <span className="dec-verdict__conf-label">
                <span className="numeric">82%</span> confident
              </span>
              <div className="dec-verdict__bar">
                <div className="dec-verdict__bar-fill" style={{ width: '82%' }} />
              </div>
            </div>
          </div>

          <div className="dec-rule" />

          {/* Reasoning */}
          <div className="dec-reasoning">
            <span className="t-label">How Hearth sees it</span>
            <p className="dec-reasoning__p">
              Your weighted pipeline carries you through August with{' '}
              <span className="numeric">$3,200</span> of cushion. The Acme
              close on May 8 is the load-bearing event — if it slips past
              June, you&rsquo;d be funding the trip from your buffer, which is
              fine but tighter. The Northbound pitch is upside, not budgeted.
            </p>
          </div>

          {/* Impact tiles */}
          <div className="dec-impact">
            <article className="dec-impact__tile">
              <span className="t-label">Runway</span>
              <div className="dec-impact__row">
                <span className="numeric dec-impact__num">47 → 32 days</span>
                <ImpactSpark />
              </div>
              <span className="dec-impact__note" style={{ color: 'var(--ochre)' }}>
                <IconArrowDown width={12} height={12} />
                Tightens, still safe
              </span>
            </article>

            <article className="dec-impact__tile">
              <span className="t-label">Buffer health</span>
              <span className="numeric dec-impact__num">$5,400 → $3,100</span>
              <span className="dec-impact__note" style={{ color: 'var(--ochre)' }}>
                <IconArrowDown width={12} height={12} />
                Below comfort line
              </span>
            </article>

            <article className="dec-impact__tile">
              <span className="t-label">Goal timing</span>
              <span className="numeric dec-impact__num dec-impact__num--text">
                Trip funded
              </span>
              <span className="dec-impact__note" style={{ color: 'var(--forest)' }}>
                <span className="dec-impact__check">
                  <IconCheck width={11} height={11} />
                </span>
                August trip on schedule
              </span>
            </article>
          </div>

          {/* What would make this a clear yes */}
          <div className="dec-clearyes">
            <span className="t-label">What would make this a clear yes</span>
            <ul className="dec-clearyes__list">
              <li className="dec-clearyes__row">
                <span className="dec-clearyes__bullet" />
                Northbound says yes (decision due Friday)
              </li>
              <li className="dec-clearyes__row">
                <span className="dec-clearyes__bullet" />
                Move Italy to September — adds{' '}
                <span className="numeric">$1,800</span> buffer
              </li>
              <li className="dec-clearyes__row">
                <span className="dec-clearyes__bullet" />
                Cut discretionary by <span className="numeric">$120</span>
                /wk through July
              </li>
            </ul>
          </div>

          <div className="dec-actions">
            <button className="btn btn-primary">
              I&rsquo;m doing it — adjust my plan
            </button>
            <button className="btn btn-ghost">Save for later</button>
            <button className="btn btn-ghost">See alternative scenarios</button>
          </div>
        </section>
      </div>
    </div>
  )
}

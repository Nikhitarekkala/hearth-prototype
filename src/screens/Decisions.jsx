import { useState, useMemo } from 'react'
import { IconCheck, IconArrowDown } from '../components/Icons'
import { DECISIONS, RECENT_DECISIONS, RECENT_DETAIL } from '../data/decisions'
import './Decisions.css'

// Screen 5 — Decisions: "Can I afford this?"
// Chips and recent rows both drive the right side. Bottom actions trigger
// real state changes — applying a plan, saving for later, or cycling
// alternatives that swap the verdict and confidence numbers.

const ALL_CHIPS = Object.values(DECISIONS).map((d) => ({ id: d.id, label: d.chip }))

// Stylized down-sparkline for the runway impact tile.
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
  // Active source: 'chip:italy' / 'recent:dental'. Knowing the source lets us
  // surface the right copy and pull from the right detail bag.
  const [active, setActive] = useState('chip:italy')

  // Cycle index for "See alternatives" — counts within the current decision.
  const [altIndex, setAltIndex] = useState(0)

  // Per-decision "applied" / "saved" states so the actions feel real.
  const [appliedSet, setAppliedSet]   = useState(new Set())
  const [savedItems, setSavedItems]   = useState([])   // dynamic recent list

  // Resolve the active decision detail.
  const detail = useMemo(() => {
    const [src, id] = active.split(':')
    if (src === 'chip')   return { kind: 'chip',   ...DECISIONS[id], _id: id }
    if (src === 'recent') return { kind: 'recent', ...(RECENT_DETAIL[id] || {}), _id: id }
    return null
  }, [active])

  // Allow "See alternatives" to swap verdict for the chip-mode flow.
  const altList = detail?.alternatives || []
  const showingAlt = detail?.kind === 'chip' && altList.length > 0 && altIndex > 0
  const verdict =
    showingAlt
      ? { label: altList[altIndex - 1].verdict, tone: altList[altIndex - 1].tone, confidence: altList[altIndex - 1].confidence }
      : detail?.verdict

  const applied = detail && appliedSet.has(detail._id)

  const onSelectChip = (id) => {
    setActive(`chip:${id}`)
    setAltIndex(0)
  }
  const onSelectRecent = (id) => {
    setActive(`recent:${id}`)
    setAltIndex(0)
  }
  const onApply = () => {
    if (!detail || detail.kind !== 'chip') return
    setAppliedSet((s) => new Set(s).add(detail._id))
  }
  const onSaveForLater = () => {
    if (!detail || detail.kind !== 'chip') return
    if (savedItems.find((s) => s.id === detail._id)) return
    setSavedItems((prev) => [
      { id: detail._id, label: detail.title, verdict: 'Saved', tone: 'ochre' },
      ...prev,
    ])
  }
  const onCycleAlternatives = () => {
    if (!detail?.alternatives?.length) return
    setAltIndex((i) => (i + 1) % (detail.alternatives.length + 1))
  }

  // Combine the static + dynamic recent rows.
  const recentList = [...savedItems, ...RECENT_DECISIONS]

  return (
    <div className="dec">
      <p className="dec__subtitle">The question you actually ask yourself.</p>

      <div className="dec__grid">
        {/* ===== LEFT ===== */}
        <aside className="dec-left">
          <span className="t-label">Ask Hearth</span>

          <textarea
            className="dec-ask"
            rows="3"
            value={detail?.title || ''}
            readOnly
          />

          <div className="dec-chips">
            {ALL_CHIPS.map((c) => (
              <button
                key={c.id}
                className={
                  'dec-chip' + (active === `chip:${c.id}` ? ' dec-chip--active' : '')
                }
                onClick={() => onSelectChip(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="dec-recent">
            <span className="t-label">Recent decisions</span>
            <ul className="dec-recent__list">
              {recentList.map((r) => (
                <li key={r.id}>
                  <button
                    type="button"
                    className={
                      'dec-recent__row' +
                      (active === `recent:${r.id}` ? ' dec-recent__row--active' : '')
                    }
                    onClick={() => onSelectRecent(r.id)}
                  >
                    <span className="dec-recent__label">{r.label}</span>
                    <span className={`dec-pill dec-pill--${r.tone}`}>{r.verdict}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* ===== RIGHT — Hearth's Take ===== */}
        <section className="dec-take">
          <span className="t-label">Hearth&rsquo;s take</span>
          <h2 className="dec-take__question">{detail?.title}</h2>

          {/* Verdict block — re-renders when alternatives are cycled */}
          <div className="dec-verdict">
            <span
              className="dec-verdict__label"
              style={{ color: `var(--${verdict?.tone || 'ochre'})` }}
            >
              {verdict?.label}
            </span>
            <div className="dec-verdict__conf">
              <span className="dec-verdict__conf-label">
                <span className="numeric">{verdict?.confidence}%</span> confident
              </span>
              <div className="dec-verdict__bar">
                <div
                  className="dec-verdict__bar-fill"
                  style={{
                    width: `${verdict?.confidence || 0}%`,
                    background: `var(--${verdict?.tone || 'ochre'})`,
                  }}
                />
              </div>
            </div>

            {showingAlt && (
              <span className="dec-verdict__alt-tag">
                Showing alternative · {altList[altIndex - 1].label}
              </span>
            )}
          </div>

          <div className="dec-rule" />

          {/* Reasoning */}
          <div className="dec-reasoning">
            <span className="t-label">How Hearth sees it</span>
            <p className="dec-reasoning__p">{detail?.reasoning}</p>
          </div>

          {/* Impact tiles — fully data-driven */}
          <div className="dec-impact">
            {detail?.impact?.map((tile, i) => (
              <article className="dec-impact__tile" key={tile.label}>
                <span className="t-label">{tile.label}</span>
                <div className="dec-impact__row">
                  <span
                    className={
                      'numeric dec-impact__num' +
                      (tile.value.match(/^\D/) ? ' dec-impact__num--text' : '')
                    }
                  >
                    {tile.value}
                  </span>
                  {i === 0 && tile.tone === 'ochre' && <ImpactSpark />}
                </div>
                <span
                  className="dec-impact__note"
                  style={{ color: `var(--${tile.tone})` }}
                >
                  {tile.tone === 'forest' ? (
                    <span className="dec-impact__check">
                      <IconCheck width={11} height={11} />
                    </span>
                  ) : (
                    <IconArrowDown width={12} height={12} />
                  )}
                  {tile.note}
                </span>
              </article>
            ))}
          </div>

          {/* Clear-yes block — only when chip-mode and items exist */}
          {detail?.kind === 'chip' && detail.clearYes?.length > 0 && (
            <div className="dec-clearyes">
              <span className="t-label">What would make this a clear yes</span>
              <ul className="dec-clearyes__list">
                {detail.clearYes.map((item, i) => (
                  <li className="dec-clearyes__row" key={i}>
                    <span className="dec-clearyes__bullet" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Applied confirmation */}
          {applied && (
            <div className="dec-applied">
              <span className="dec-applied__icon">
                <IconCheck width={14} height={14} />
              </span>
              Plan applied. Your Home screen has updated to reflect this choice.
            </div>
          )}

          {/* Actions — only for chip mode (recent is read-only) */}
          {detail?.kind === 'chip' && (
            <div className="dec-actions">
              <button
                className="btn btn-primary"
                onClick={onApply}
                disabled={applied}
              >
                {applied ? 'Applied' : 'I’m doing it — adjust my plan'}
              </button>
              <button className="btn btn-ghost" onClick={onSaveForLater}>
                Save for later
              </button>
              {altList.length > 0 && (
                <button className="btn btn-ghost" onClick={onCycleAlternatives}>
                  {altIndex === 0 ? 'See alternatives' : `Alternative ${altIndex} of ${altList.length}`}
                </button>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { IconArrowRight, FlameGlyph } from '../components/Icons'
import { getVariant } from '../data/incomeTypes'
import './Recommendation.css'

// Screen 4 — Recommendation. "Adjust this" cycles through alt scenarios
// (configured per income type) — the amount, unit, and reasoning all swap.

export default function Recommendation() {
  const [params] = useSearchParams()
  const type = params.get('type') || 'freelance'
  const variant = getVariant(type)
  const navigate = useNavigate()

  // Index 0 = primary recommendation. >0 = alternatives.
  const [altIdx, setAltIdx] = useState(0)
  const alts = variant.recommendation.alts || []

  // Compose the current "view" from base + alt overlay.
  const isPrimary = altIdx === 0
  const view = isPrimary
    ? variant.recommendation
    : {
        ...variant.recommendation,
        amount:     alts[altIdx - 1].amount,
        amountUnit: alts[altIdx - 1].amountUnit,
        reason:     alts[altIdx - 1].reason,
      }

  const cycle = () => {
    if (!alts.length) return
    setAltIdx((i) => (i + 1) % (alts.length + 1))
  }

  return (
    <div className="onb-frame rec">
      <div className="onb-heading rec__heading">
        <span className="t-eyebrow">{variant.label}</span>
        <h1 className="rec__head">Here&rsquo;s what Hearth would do.</h1>
        <p className="onb-heading__sub">
          One suggestion to start — you&rsquo;re always in control.
        </p>
      </div>

      <article className="rec-card card">
        <div className="rec-card__mark"><FlameGlyph size={22} /></div>

        <span className="t-label rec-card__eyebrow">{view.eyebrow}</span>
        <h2 className="rec-card__title">{view.title}</h2>

        <div className="rec-card__amount-row">
          <span className="numeric rec-card__amount">{view.amount}</span>
          <span className="rec-card__unit">{view.amountUnit}</span>
        </div>

        {!isPrimary && (
          <span className="rec-card__alt-tag">
            Alternative {altIdx} of {alts.length}
          </span>
        )}

        <div className="rec-card__rule" />

        <p className="rec-card__reason">{view.reason}</p>
        <p className="rec-card__foot">{view.foot}</p>
      </article>

      <div className="onb-actions rec__actions">
        {alts.length > 0 && (
          <button className="btn btn-ghost rec__adjust" onClick={cycle}>
            {isPrimary ? 'Adjust this' : `Try another (${altIdx}/${alts.length})`}
          </button>
        )}
        <button className="btn btn-primary" onClick={() => navigate('/home')}>
          Continue to Hearth
          <IconArrowRight />
        </button>
      </div>
    </div>
  )
}

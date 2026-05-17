import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { IconArrowRight, IconPlus } from '../components/Icons'
import { getVariant } from '../data/incomeTypes'
import './Setup.css'

// Screen 2 — Income Setup. The form's title, columns, and prefilled rows
// all change based on ?type= from Screen 1.

export default function Setup() {
  const [params] = useSearchParams()
  const type = params.get('type') || 'freelance'
  const variant = getVariant(type)
  const navigate = useNavigate()

  // Editable rows. Reset when the type changes (e.g. user goes back and
  // re-picks) so the demo always reflects the chosen branch.
  const [rows, setRows] = useState(variant.setup.rows)
  useEffect(() => { setRows(variant.setup.rows) }, [type]) // eslint-disable-line

  const fields = variant.setup.fields

  const updateCell = (rowIdx, colIdx, val) => {
    setRows((r) => {
      const next = r.map((row) => row.slice())
      next[rowIdx][colIdx] = val
      return next
    })
  }

  const addRow = () => setRows((r) => [...r, fields.map(() => '')])

  return (
    <div className="onb-frame setup">
      <div className="onb-heading setup__heading">
        <span className="t-eyebrow">{variant.label}</span>
        <h1 className="setup__head">{variant.setup.title}</h1>
        <p className="onb-heading__sub">{variant.setup.sub}</p>
      </div>

      <div className="setup-table card">
        <div
          className="setup-table__head"
          style={{ gridTemplateColumns: `repeat(${fields.length}, 1fr) 28px` }}
        >
          {fields.map((f) => (
            <span key={f} className="setup-table__col">{f}</span>
          ))}
          <span className="setup-table__col" />
        </div>

        {rows.map((row, ri) => (
          <div
            key={ri}
            className="setup-table__row"
            style={{ gridTemplateColumns: `repeat(${fields.length}, 1fr) 28px` }}
          >
            {row.map((cell, ci) => (
              <input
                key={ci}
                className={
                  'setup-table__cell' +
                  (ci === 0 ? ' setup-table__cell--lead' : '') +
                  (ci === row.length - 1 ? ' setup-table__cell--tag' : '')
                }
                value={cell}
                onChange={(e) => updateCell(ri, ci, e.target.value)}
              />
            ))}
            <button
              type="button"
              className="setup-table__remove"
              aria-label="Remove row"
              onClick={() =>
                setRows((r) => (r.length > 1 ? r.filter((_, i) => i !== ri) : r))
              }
            >
              ×
            </button>
          </div>
        ))}

        <button type="button" className="setup-table__add" onClick={addRow}>
          <IconPlus width={14} height={14} />
          {variant.setup.addLabel}
        </button>
      </div>

      <div className="onb-actions">
        <button
          className="btn btn-primary"
          onClick={() => navigate(`/onboarding/forecast?type=${type}`)}
        >
          Continue
          <IconArrowRight />
        </button>
      </div>
    </div>
  )
}

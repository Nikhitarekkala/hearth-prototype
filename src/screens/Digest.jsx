import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FlameGlyph } from '../components/Icons'
import './Digest.css'

// Screen 7 — Sunday Digest. Editorial column.
// "Adjust digest preferences" expands an inline form with real controls.
// "Learn how" expands a privacy explainer.

export default function Digest() {
  const navigate = useNavigate()
  const [prefsOpen, setPrefsOpen]   = useState(false)
  const [learnOpen, setLearnOpen]   = useState(false)
  const [cadence,   setCadence]     = useState('weekly')
  const [topics,    setTopics]      = useState({
    income: true,
    spending: true,
    goals: true,
    taxes: false,
  })

  const toggleTopic = (k) => setTopics((t) => ({ ...t, [k]: !t[k] }))

  // Count of "considered" sections that the digest will include
  const topicCount = Object.values(topics).filter(Boolean).length

  return (
    <article className="digest">
      <div className="digest__meta">
        Sunday Digest · April 27, 2026 · 2 min read
      </div>

      <h1 className="digest__head">Good week, Maya.</h1>

      <section className="digest__section">
        <span className="t-eyebrow">What happened</span>
        <p className="digest__p">
          Acme&rsquo;s invoice cleared —{' '}
          <span className="numeric">$12,000</span> hit your account Wednesday.
          Your buffer absorbed{' '}
          <span className="numeric">$5,200</span> of that, which means your
          June and July are now fully covered even if no new work comes in.
          Your tax reserve auto-topped by{' '}
          <span className="numeric">$3,000</span>. You&rsquo;re ahead of pace
          for Q2.
        </p>
      </section>

      <section className="digest__section">
        <span className="t-eyebrow">What&rsquo;s coming</span>
        <p className="digest__p">
          Northbound said they&rsquo;d decide by Friday. If they say yes, your
          August trip moves up three weeks. If not, you&rsquo;re still on
          track — your buffer makes the difference. Either way, no action
          needed this week.
        </p>
      </section>

      <section className="digest__section">
        <span className="t-eyebrow">One thing to consider</span>
        <p className="digest__p">
          You&rsquo;ve been spending about{' '}
          <span className="numeric">$220</span>/week on dining out, up from{' '}
          <span className="numeric">$140</span> last month. Worth noticing as
          your slow stretch starts in June. Not a problem yet — just something
          to watch.
        </p>
      </section>

      <div className="digest__divider" aria-hidden>
        <span className="digest__divider-rule" />
        <span className="digest__divider-mark"><FlameGlyph size={18} /></span>
        <span className="digest__divider-rule" />
      </div>

      <div className="digest__cta">
        <button className="btn btn-primary" onClick={() => navigate('/home')}>
          Plan next week →
        </button>
        <button
          className="btn btn-ghost digest__ghost"
          onClick={() => setPrefsOpen((v) => !v)}
          aria-expanded={prefsOpen}
        >
          {prefsOpen ? 'Hide preferences' : 'Adjust digest preferences'}
        </button>
      </div>

      {/* Expanded preferences panel */}
      {prefsOpen && (
        <section className="digest-prefs">
          <span className="t-label">Digest preferences</span>

          <div className="digest-prefs__row">
            <span className="digest-prefs__label">Cadence</span>
            <div className="digest-prefs__seg">
              {['weekly', 'biweekly', 'monthly'].map((c) => (
                <button
                  key={c}
                  className={
                    'digest-prefs__seg-btn' +
                    (cadence === c ? ' digest-prefs__seg-btn--active' : '')
                  }
                  onClick={() => setCadence(c)}
                >
                  {c[0].toUpperCase() + c.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="digest-prefs__row">
            <span className="digest-prefs__label">Sections to include</span>
            <div className="digest-prefs__topics">
              {[
                { k: 'income',   label: 'Income & pipeline' },
                { k: 'spending', label: 'Spending patterns' },
                { k: 'goals',    label: 'Goals & buffer' },
                { k: 'taxes',    label: 'Tax reserve' },
              ].map((t) => (
                <button
                  key={t.k}
                  className={
                    'digest-prefs__topic' +
                    (topics[t.k] ? ' digest-prefs__topic--on' : '')
                  }
                  onClick={() => toggleTopic(t.k)}
                  aria-pressed={topics[t.k]}
                >
                  {topics[t.k] ? '✓ ' : ''}
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <p className="digest-prefs__sum">
            Your next digest will be{' '}
            <span style={{ color: 'var(--terracotta)', fontWeight: 600 }}>
              {cadence}
            </span>{' '}
            and include{' '}
            <span className="numeric" style={{ fontWeight: 600 }}>{topicCount}</span> of 4
            sections.
          </p>
        </section>
      )}

      <p className="digest__footer">
        Hearth digests are written from your real data. We never share your
        numbers.{' '}
        <a
          className="digest__footer-link"
          onClick={() => setLearnOpen((v) => !v)}
        >
          {learnOpen ? 'Hide' : 'Learn how'} →
        </a>
      </p>

      {learnOpen && (
        <div className="digest__learn">
          <p>
            Every word in your digest is generated locally from numbers in
            your Hearth account — no copy is written by a human, and your
            data never leaves the device unencrypted.
          </p>
          <p>
            The language model that drafts these summaries runs against an
            anonymized snapshot. Account identifiers, client names, and
            personal details are stripped before any external call is made.
          </p>
        </div>
      )}
    </article>
  )
}

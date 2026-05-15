import { useNavigate } from 'react-router-dom'
import { FlameGlyph } from '../components/Icons'
import './Digest.css'

// Screen 7 — Sunday Digest.
// A narrow editorial column. Reads like an in-app letter, not a dashboard.
// The buffer story is woven into Sections 1 and 2.

export default function Digest() {
  const navigate = useNavigate()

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

      {/* Divider with a centered terracotta flame mark. */}
      <div className="digest__divider" aria-hidden>
        <span className="digest__divider-rule" />
        <span className="digest__divider-mark"><FlameGlyph size={18} /></span>
        <span className="digest__divider-rule" />
      </div>

      <div className="digest__cta">
        <button className="btn btn-primary" onClick={() => navigate('/home')}>
          Plan next week →
        </button>
        <button className="btn btn-ghost digest__ghost">
          Adjust digest preferences
        </button>
      </div>

      <p className="digest__footer">
        Hearth digests are written from your real data. We never share your
        numbers. <a className="digest__footer-link">Learn how →</a>
      </p>
    </article>
  )
}

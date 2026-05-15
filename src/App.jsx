import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import OnboardingShell from './components/OnboardingShell'
import AppLayout from './components/AppLayout'
import Login from './screens/Login'
import IncomeType from './screens/IncomeType'
import Range from './screens/Range'
import Home from './screens/Home'
import Pipeline from './screens/Pipeline'
import Decisions from './screens/Decisions'
import Goals from './screens/Goals'
import Digest from './screens/Digest'

// Placeholder for routes that exist in the spec but aren't part of the
// 7 prototype screens (Insights and Settings just point back to /digest
// and /home respectively for now).
function Placeholder({ name }) {
  return (
    <div style={{ padding: '32px 0' }}>
      <p className="t-eyebrow" style={{ marginBottom: 12 }}>
        Coming next
      </p>
      <h2 className="t-display">{name}</h2>
      <p style={{ color: 'var(--ink-soft)', marginTop: 12 }}>
        Not part of the seven prototype screens.
      </p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Landing — login / signup */}
        <Route path="/login" element={<Login />} />

        {/* Onboarding (no sidebar) */}
        <Route element={<OnboardingShell />}>
          <Route path="/onboarding/income-type" element={<IncomeType />} />
          <Route path="/onboarding/range" element={<Range />} />
        </Route>

        {/* App (sidebar) */}
        <Route element={<AppLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/pipeline" element={<Pipeline />} />
          <Route path="/decisions" element={<Decisions />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/insights" element={<Digest />} />
          <Route path="/digest" element={<Digest />} />
          <Route path="/settings" element={<Placeholder name="Settings" />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

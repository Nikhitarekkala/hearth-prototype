import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import OnboardingShell from './components/OnboardingShell'
import AppLayout from './components/AppLayout'
import Login from './screens/Login'
import Signup from './screens/Signup'
import IncomeType from './screens/IncomeType'
import Setup from './screens/Setup'
import Forecast from './screens/Forecast'
import Recommendation from './screens/Recommendation'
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

        {/* Signup + Onboarding (no sidebar, shares the centered shell) */}
        <Route element={<OnboardingShell />}>
          <Route path="/signup" element={<Signup />} />
          <Route path="/onboarding/income-type"    element={<IncomeType />} />
          <Route path="/onboarding/setup"          element={<Setup />} />
          <Route path="/onboarding/forecast"       element={<Forecast />} />
          <Route path="/onboarding/recommendation" element={<Recommendation />} />
        </Route>

        {/* App (sidebar) */}
        <Route element={<AppLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/income" element={<Pipeline />} />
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

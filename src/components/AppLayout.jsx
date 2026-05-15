import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import './AppLayout.css'

// Per-route metadata for the top context strip: the page title and an
// optional subtitle (date label for Home, "Sunday Digest" for Insights).
const VIEW_META = {
  '/home':      { title: 'Home',           sub: 'Monday, April 27' },
  '/pipeline':  { title: 'Pipeline' },
  '/decisions': { title: 'Decisions' },
  '/goals':     { title: 'Goals & Buffer' },
  '/insights':  { title: 'Insights',       sub: 'Sunday Digest' },
  '/digest':    { title: 'Insights',       sub: 'Sunday Digest' },
  '/settings':  { title: 'Settings' },
}

export default function AppLayout() {
  const { pathname } = useLocation()
  const meta = VIEW_META[pathname] || { title: '' }

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-layout__main">
        <header className="app-layout__topstrip">
          <div className="app-layout__heading">
            <span className="app-layout__title">{meta.title}</span>
            {meta.sub && (
              <span className="app-layout__sub">· {meta.sub}</span>
            )}
          </div>
          <div className="app-layout__avatar" aria-label="Maya Chen">M</div>
        </header>
        <div className="app-layout__content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

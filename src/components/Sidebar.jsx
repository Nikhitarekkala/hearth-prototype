import { Link, NavLink } from 'react-router-dom'
import {
  FlameMark,
  IconHome,
  IconPipeline,
  IconScenarios,
  IconGoals,
  IconInsights,
  IconSettings,
} from './Icons'
import './Sidebar.css'

const PRIMARY_NAV = [
  { to: '/home', label: 'Home', icon: IconHome },
  { to: '/pipeline', label: 'Pipeline', icon: IconPipeline },
  { to: '/decisions', label: 'Decisions', icon: IconScenarios },
  { to: '/goals', label: 'Goals & Buffer', icon: IconGoals },
  { to: '/insights', label: 'Insights', icon: IconInsights },
]

function NavItem({ to, label, icon: Icon }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        'sidebar-item' + (isActive ? ' sidebar-item--active' : '')
      }
    >
      <span className="sidebar-item__icon">
        <Icon />
      </span>
      <span className="sidebar-item__label">{label}</span>
    </NavLink>
  )
}

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <Link to="/home" className="sidebar__brand" aria-label="Hearth — home">
        <FlameMark />
        <span className="sidebar__wordmark">Hearth</span>
      </Link>

      <nav className="sidebar__nav">
        {PRIMARY_NAV.map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
      </nav>

      <div className="sidebar__footer">
        <NavItem to="/settings" label="Settings" icon={IconSettings} />
      </div>
    </aside>
  )
}

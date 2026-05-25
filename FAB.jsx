import { NavLink } from 'react-router-dom';
import './BottomNavBar.css';

const navItems = [
  { to: '/dashboard', icon: '🏠', label: 'בית' },
  { to: '/trip/1/flow', icon: '🗓️', label: 'מסלול' },
  { to: '/trip/1/builder', icon: '🔍', label: 'חיפוש' },
  { to: '/trip/1/map', icon: '🗺️', label: 'מפה' },
  { to: '/profile', icon: '👤', label: 'פרופיל' },
];

export default function BottomNavBar() {
  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-inner">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `bottom-nav-item ${isActive ? 'active' : ''}`
            }
          >
            <span className="bottom-nav-icon">{item.icon}</span>
            <span className="bottom-nav-label">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

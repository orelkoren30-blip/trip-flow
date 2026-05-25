import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ title, showBack = false }) {
  const navigate = useNavigate();
  return (
    <header className="navbar">
      <div className="navbar-inner">
        {showBack ? (
          <button className="navbar-back" onClick={() => navigate(-1)}>
            &#8592;
          </button>
        ) : (
          <Link to="/dashboard" className="navbar-logo">
            <span className="navbar-logo-icon">✈️</span>
            <span className="navbar-logo-text">TripFlow</span>
          </Link>
        )}
        <h1 className="navbar-title">{title || 'TripFlow'}</h1>
        <div className="navbar-spacer" />
      </div>
    </header>
  );
}

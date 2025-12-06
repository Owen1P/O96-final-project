// src/components/layout/Navbar.jsx
import { Link } from "react-router-dom";

const Navbar = ({ onLogout }) => {
  return (
    <nav
      aria-label="Main navigation"
      className="navbar"
    >
      <div className="navbar-brand">
        <span aria-label="Application title">O96</span>
        <span className="navbar-brand-badge" aria-hidden="true">
          GenAI
        </span>
      </div>
      <div
        className="navbar-links"
        role="menubar"
        aria-label="Main menu"
      >
        <Link className="nav-link" role="menuitem" to="/dashboard">
          Dashboard
        </Link>
        <Link className="nav-link" role="menuitem" to="/summary">
          Summary
        </Link>
        <Link className="nav-link" role="menuitem" to="/reports">
          Reports
        </Link>
        <button
          type="button"
          className="nav-button"
          onClick={onLogout}
          aria-label="Logout"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

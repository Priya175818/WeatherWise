
import { NavLink, Link } from "react-router-dom";

function Navbar({ theme, toggleTheme }) {
  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link className="brand" to="/">
          <span className="brand-icon">☀</span>
          <span>WeatherWise</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }>
            Home
          </NavLink>

          <NavLink to="/about" className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }>
            About
          </NavLink>

          <NavLink to="/contact" className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }>
            Contact
          </NavLink>

          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

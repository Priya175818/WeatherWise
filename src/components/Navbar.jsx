
import { NavLink, Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link className="brand" to="/">
          <span className="brand-icon">☀</span>
          WeatherWise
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
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

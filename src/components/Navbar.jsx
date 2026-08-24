import { NavLink } from 'react-router-dom';

export default function Navbar() {
  // TODO 7 (done): every <a href> became a <NavLink to>. NavLink is a
  // special version of Link that knows whether its own route is the
  // currently active one, so we can style it differently (the little
  // pink pill) via the isActive flag in the className function.
  const linkClass = ({ isActive }) => (isActive ? 'active' : '');

  return (
    <div className="navbar-wrap">
      <nav className="navbar">
        <NavLink to="/" className="brand">
          🎀 mika.dev
        </NavLink>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects" className={linkClass}>
              Projects
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}

import { NavLink } from 'react-router-dom';

export default function Navbar({ registrationCount }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          TechFest 2026
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#reactNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="reactNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-2">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Events &amp; Register
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/registrations">
                Attendees{' '}
                <span className="badge bg-primary rounded-pill">
                  {registrationCount}
                </span>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

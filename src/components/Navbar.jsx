
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="brand">
        <div className="brand-icon">ET</div>

        <div>
          <h2>EduTrack</h2>
          <small>Academic Management System</small>
        </div>
      </div>

      <div className="nav-links">
        <NavLink to="/" end>
          Dashboard
        </NavLink>

        <NavLink to="/courses">
          Courses
        </NavLink>
      </div>

    </nav>
  );
}

export default Navbar;

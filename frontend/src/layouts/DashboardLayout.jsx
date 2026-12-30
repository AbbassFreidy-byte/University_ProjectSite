import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./DashboardLayout.css";

const links = [
  ["/student", "Dashboard"],
  ["/student/courses", "My courses"],
  ["/student/schedule", "Schedule"],
  ["/student/grades", "Grades"],
  ["/student/profile", "Profile"],
];

export default function DashboardLayout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="portal">

      <nav className="portal__side" aria-label="Student navigation">

        <div className="portal__brand">
          <span className="portal__brand-icon"></span>

          <div>
            <strong>University</strong>
            <small> Student Portal</small>
          </div>
        </div>

        <div className="portal__nav-links">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/student"}
              className={({ isActive }) =>
                `portal__nav-link ${isActive ? "active" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          className="portal__logout"
          onClick={logout}
        >
          Log out
        </button>

      </nav>

      <main className="portal__content">
        <Outlet />
      </main>

    </div>
  );
}
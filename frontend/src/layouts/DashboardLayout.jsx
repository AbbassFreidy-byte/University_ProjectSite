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
      <nav className="portal__side" aria-label="Student">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end>{label}</NavLink>
        ))}
        <button type="button" onClick={logout}>Log out</button>
      </nav>
      <div className="portal__content">
        <Outlet />
      </div>
    </div>
  );
}

import { NavLink, Outlet } from "react-router-dom";
import "./styles/Admin.css";

export default function AdminLayout() {
  return (
    <div className="admin">
      <aside className="admin-side">
        <p>ADMIN PANEL</p>
        <NavLink to="/admin" end>Dashboard</NavLink>
        <NavLink to="/admin/applications">Applications</NavLink>
        <NavLink to="/admin/courses">Courses</NavLink>
        <NavLink to="/admin/users">Users</NavLink>
      </aside>
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
}

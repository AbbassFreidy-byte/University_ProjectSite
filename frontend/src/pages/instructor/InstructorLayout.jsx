import { NavLink, Link } from "react-router-dom";
import { clearSession } from "../../api";
import "./styles/InstructorLayout.css";

export default function InstructorLayout({ title, children }) {
  return (
    <div className="ins">
      <aside className="ins-side">
        <h2>Instructor Portal</h2>
        <NavLink to="/instructor" end>Dashboard</NavLink>
        <NavLink to="/instructor/classes">My classes</NavLink>
        <NavLink to="/instructor/grades">Enter grades</NavLink>
        <Link to="/login" className="ins-logout" onClick={clearSession}>Log out</Link>
      </aside>
      <div className="ins-main">
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  );
}

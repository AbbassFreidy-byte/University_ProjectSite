import { Link } from "react-router-dom";
import { applications, courses, users } from "./adminData";
import "./styles/Admin.css";

export default function AdminDashboard() {
  const pending = applications.filter((a) => a.status === "Pending");
  const stats = [
    ["Applications", applications.length],
    ["Pending", pending.length],
    ["Courses", courses.length],
    ["Users", users.length],
  ];

  return (
    <>
      <h1>Dashboard</h1>
      <div className="admin-stats">
        {stats.map(([label, value]) => (
          <div className="admin-card" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <h2>Waiting for review</h2>
        {pending.map((a) => (
          <p className="admin-row" key={a.id}>
            <span>{a.name}</span>
            <span>{a.program}</span>
          </p>
        ))}
        <Link to="/admin/applications">Review applications →</Link>
      </div>
    </>
  );
}

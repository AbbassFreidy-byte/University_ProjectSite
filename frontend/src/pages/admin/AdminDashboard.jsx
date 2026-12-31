import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../../api";
import "./styles/Admin.css";

const getJson = async (path) => {
  const res = await apiFetch(path);
  if (!res.ok) throw new Error();
  return res.json();
};

export default function AdminDashboard() {
  const [applications, setApplications] = useState([]);
  const [courses, setCourses] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  // Load now, then every 10 seconds so new signups appear without a refresh
  useEffect(() => {
    const load = () =>
      Promise.all([getJson("/applications"), getJson("/courses"), getJson("/users")])
        .then(([a, c, u]) => {
          setApplications(a);
          setCourses(c);
          setUsers(u);
          setError("");
        })
        .catch(() => setError("Cannot load the dashboard."));
    load();
    const timer = setInterval(load, 10000);
    return () => clearInterval(timer);
  }, []);

  const pending = applications.filter((a) => a.status === "Pending");
  const stats = [
    ["Applications", applications.length],
    ["Pending", pending.length],
    ["Courses", new Set(courses.map((c) => c.code)).size], // one row per section
    ["Users", users.length],
  ];

  return (
    <>
      <h1>Dashboard</h1>
      {error && <p>{error}</p>}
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
            <span>{a.name} ({a.role})</span>
            <span>{a.major}</span>
          </p>
        ))}
        {!pending.length && <p>Nothing is waiting.</p>}
        <Link to="/admin/applications">Review applications →</Link>
      </div>
    </>
  );
}

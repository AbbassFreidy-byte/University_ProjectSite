
import { Link } from "react-router-dom";
import "./styles/StudentDashboard.css";

const items = [
  ["My courses", "3", "/student/courses"],
  ["Average grade", "84", "/student/grades"],
  ["Classes this week", "5", "/student/schedule"],
];

export default function StudentDashboard() {
  return (
    <div className="st-dash">
      <h1>Welcome back</h1>
      <div className="grid">
        {items.map(([title, value, to]) => (
          <div className="card" key={title}>
            <span>{title}</span>
            <strong>{value}</strong>
            <Link to={to}>Open →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

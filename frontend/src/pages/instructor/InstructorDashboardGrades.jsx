import { Link } from "react-router-dom";
import "./styles/InstructorDashboardGrades.css";

const items = [
  ["My classes", "3", "/instructor/classes"],
  ["Grades to enter", "12", "/instructor/grades"],
];



export default function InstructorDashboardGrades() {
  return (
    <div className="in-dash">
      <h1>Instructor dashboard</h1>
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

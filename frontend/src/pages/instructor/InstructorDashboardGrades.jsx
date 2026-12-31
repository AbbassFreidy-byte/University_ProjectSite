import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import InstructorLayout from "./InstructorLayout";

const API = "http://localhost:5000/api";

export default function InstructorDashboardGrades() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/summary`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setData)
      .catch(() => setError("Cannot reach the server."));
  }, []);

  return (
    <InstructorLayout title="Instructor dashboard">
      {error && <p>{error}</p>}
      {data && (
        <div className="ins-grid">
          <div className="ins-card">
            <span>My classes</span>
            <strong>{data.classes}</strong>
            <Link to="/instructor/classes">Open →</Link>
          </div>
          <div className="ins-card">
            <span>Grades to enter</span>
            <strong>{data.missing}</strong>
            <Link to="/instructor/grades">Open →</Link>
          </div>
        </div>
      )}
    </InstructorLayout>
  );
}

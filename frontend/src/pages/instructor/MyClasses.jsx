import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import InstructorLayout from "./InstructorLayout";

const API = "http://localhost:5000/api";

export default function MyClasses() {
  const [classes, setClasses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/classes`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setClasses)
      .catch(() => setError("Cannot reach the server."));
  }, []);

  return (
    <InstructorLayout title="My classes">
      {error && <p>{error}</p>}
      <div className="ins-table">
        <table>
          <thead><tr><th>Code</th><th>Class</th><th>Students</th><th>Time</th></tr></thead>
          <tbody>
            {classes.map((c) => (
              <tr key={c.code}>
                <td>{c.code}</td><td>{c.name}</td><td>{c.students}</td><td>{c.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p><Link to="/instructor/grades">Enter grades →</Link></p>
    </InstructorLayout>
  );
}

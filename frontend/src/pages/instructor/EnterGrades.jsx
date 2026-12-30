import { useState } from "react";
import "./styles/EnterGrades.css";

export default function EnterGrades() {
  // sample students
  const students = [[1, "Sara Haddad"], [2, "Omar Khalil"], [3, "Lina Nassar"]];
  const [course, setCourse] = useState("CS101");
  const [grades, setGrades] = useState({});
  const [message, setMessage] = useState("");

  function change(id, value) {
    setGrades({ ...grades, [course + id]: value });
    setMessage("");
  }

  function save(e) {
    e.preventDefault();
    setMessage("Grades checked. They are not stored until a backend is connected.");
  }

  return (
    <div className="in-grades">
      <h1>Enter grades</h1>
      <select aria-label="Class" value={course} onChange={(e) => { setCourse(e.target.value); setMessage(""); }}>
        <option>CS101</option>
        <option>CS201</option>
        <option>CS305</option>
      </select>
      <form onSubmit={save}>
        <table>
          <thead><tr><th>Student</th><th>Grade (0-100)</th></tr></thead>
          <tbody>
            {students.map(([id, name]) => (
              <tr key={id}>
                <td>{name}</td>
                <td>
                  <input type="number" min="0" max="100" aria-label={name}
                    value={grades[course + id] || ""} onChange={(e) => change(id, e.target.value)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button type="submit">Check grades</button>
      </form>
      <p role="status">{message}</p>
    </div>
  );
}

import { useEffect, useState } from "react";
import InstructorLayout from "./InstructorLayout";

const API = "http://localhost:5000/api";
const getJson = (url) => fetch(url).then((res) => (res.ok ? res.json() : Promise.reject()));

export default function EnterGrades() {
  const [classes, setClasses] = useState([]);
  const [code, setCode] = useState("");
  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState("");

  // load the class list once
  useEffect(() => {
    getJson(`${API}/classes`)
      .then((rows) => {
        setClasses(rows);
        if (rows.length) setCode(rows[0].code);
      })
      .catch(() => setMessage("Cannot reach the server."));
  }, []);

  // load students when the class changes
  useEffect(() => {
    if (!code) return;
    let current = true;
    setStudents([]);
    setMessage("");
    getJson(`${API}/classes/${code}/students`)
      .then((rows) => current && setStudents(rows))
      .catch(() => current && setMessage("Cannot load students."));
    return () => { current = false; };
  }, [code]);

  function change(id, value) {
    const grade = value === "" ? null : Number(value);
    setStudents(students.map((s) => (s.id === id ? { ...s, grade } : s)));
    setMessage("");
  }

  async function save(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/classes/${code}/grades`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grades: students }),
      });
      setMessage(res.ok ? "Grades saved." : "Could not save. Use whole numbers 0 to 100.");
    } catch {
      setMessage("Cannot reach the server.");
    }
  }

  return (
    <InstructorLayout title="Enter grades">
      <select aria-label="Class" value={code} onChange={(e) => setCode(e.target.value)}>
        {classes.map((c) => <option key={c.code} value={c.code}>{c.code} - {c.name}</option>)}
      </select>
      <form onSubmit={save}>
        <div className="ins-table">
        <table>
          <thead><tr><th>Student</th><th>Grade (0-100)</th></tr></thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>
                  <input type="number" min="0" max="100" aria-label={s.name}
                    value={s.grade ?? ""} onChange={(e) => change(s.id, e.target.value)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        <button type="submit">Save grades</button>
      </form>
      <p role="status">{message}</p>
    </InstructorLayout>
  );
}

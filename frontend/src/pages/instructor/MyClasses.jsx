import { Link } from "react-router-dom";
import "./styles/MyClasses.css";

const classes = [
  ["CS101", "Programming I", 32, "Mon 09:00"],
  ["CS201", "Data Structures", 27, "Tue 11:00"],
  ["CS305", "Databases", 24, "Thu 14:00"],
];



export default function MyClasses() {
  return (
    <div className="in-classes">
      <h1>My classes</h1>
      <div className="scroll">
        <table>
          <thead><tr><th>Code</th><th>Class</th><th>Students</th><th>Time</th></tr></thead>
          <tbody>
            {classes.map((r) => (
              <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p><Link to="/instructor/grades">Enter grades →</Link></p>
    </div>
  );
}

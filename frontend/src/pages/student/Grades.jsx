import "./styles/Grade.css";

const grades = [
  ["Programming I", 82, 90],
  ["Data Structures", 75, 80],
  ["Databases", 88, 91],
];


export default function Grades() {
  return (
    <div className="st-grades">
      <h1>My grades</h1>
      <div className="scroll">
        <table>
          <thead><tr><th>Course</th><th>Midterm</th><th>Final</th><th>Average</th></tr></thead>
          <tbody>
            {grades.map((r) => (
              <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{Math.round((r[1] + r[2]) / 2)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

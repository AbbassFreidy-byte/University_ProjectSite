import { courses, total, grade, gpa } from "../../data/sampleData";
import "../../layouts/DashboardLayout.css";
export default function Grades() {
  return (
    <>
      <h1>My grades</h1>
      <div className="portal__grid">
        <div className="portal__card"><p>GPA (out of 4)</p><strong>{gpa}</strong></div>
        <div className="portal__card"><p>Credits this semester</p><strong>{courses.reduce((n, c) => n + c.credits, 0)}</strong></div>
      </div>
      <h2>By course</h2>
      <div className="portal__scroll">
        <table>
          <thead><tr><th>Course</th><th>Quizzes</th><th>Assignments</th><th>Midterm</th><th>Final</th><th>Total</th><th>Grade</th></tr></thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.code}>
                <td>{c.name}</td><td>{c.scores.quiz}</td><td>{c.scores.assignments}</td>
                <td>{c.scores.midterm}</td><td>{c.scores.final}</td>
                <td>{total(c.scores)}</td><td>{grade(total(c.scores))[0]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

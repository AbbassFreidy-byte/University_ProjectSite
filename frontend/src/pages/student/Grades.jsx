import useApi from "../../useApi";

export default function Grades() {
  const { data, error } = useApi("/my-courses");
  return (
    <>
      <h1>My grades</h1>
      {error && <p>{error}</p>}
      <div className="portal__scroll">
        <table>
          <thead><tr><th>Course</th><th>Quiz</th><th>Assignment</th><th>Midterm</th><th>Final</th></tr></thead>
          <tbody>
            {data?.courses.map((c) => (
              <tr key={c.code}>
                <td>{c.name}</td>
                {["Quiz", "Assignment", "Midterm", "Final"].map((exam) => (
                  <td key={exam}>{data.grades.find((g) => g.course_code === c.code && g.exam === exam)?.score ?? "No grade yet"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data?.past.length > 0 && (
        <>
          <h2>Previous semesters</h2>
          <div className="portal__scroll">
            <table>
              <thead><tr><th>Course</th><th>Total</th><th>Result</th></tr></thead>
              <tbody>
                {data.past.map((c) => <tr key={c.code}><td>{c.name}</td><td>{c.total}</td><td>{c.total >= 60 ? "Passed" : "Failed"}</td></tr>)}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}

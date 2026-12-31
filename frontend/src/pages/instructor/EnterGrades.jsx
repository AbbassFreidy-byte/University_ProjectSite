import { useState } from "react";
import InstructorLayout from "./InstructorLayout";
import useApi from "../../useApi";
import { apiFetch } from "../../api";

const exams = ["Quiz", "Assignment", "Midterm", "Final"];

export default function EnterGrades() {
  const { data, error, reload } = useApi("/teaching");
  const [picked, setPicked] = useState("");
  const [exam, setExam] = useState("Quiz");
  const [message, setMessage] = useState("");
  const course = picked || data?.courses[0]?.code;

  async function save(e, studentId) {
    e.preventDefault();
    const score = Number(new FormData(e.currentTarget).get("score"));
    const res = await apiFetch("/grades", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId, course, exam, score }),
    });
    setMessage(res.ok ? "Grade saved." : (await res.json()).error);
    if (res.ok) reload();
  }

  return (
    <InstructorLayout title="Enter grades">
      {error && <p>{error}</p>}
      {data && (
        <>
          <select aria-label="Course" value={course} onChange={(e) => { setPicked(e.target.value); setMessage(""); }}>
            {[...new Map(data.courses.map((c) => [c.code, c])).values()].map((c) => <option key={c.code} value={c.code}>{c.code} - {c.name}</option>)}
          </select>{" "}
          <select aria-label="Exam type" value={exam} onChange={(e) => { setExam(e.target.value); setMessage(""); }}>
            {exams.map((x) => <option key={x}>{x}</option>)}
          </select>
          <div className="ins-table">
            <table>
              <thead><tr><th>Student</th><th>{exam} grade (0-100)</th></tr></thead>
              <tbody>
                {data.students.filter((s) => s.course_code === course).map((s) => {
                  const saved = data.grades.find((g) => g.student_id === s.id && g.course_code === course && g.exam === exam);
                  return (
                    <tr key={`${s.id}-${course}-${exam}`}>
                      <td>{s.name}</td>
                      <td>
                        <form onSubmit={(e) => save(e, s.id)}>
                          <input name="score" type="number" min="0" max="100" required placeholder="No grade yet"
                            aria-label={s.name} defaultValue={saved?.score ?? ""} />{" "}
                          <button type="submit">Save</button>
                        </form>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {!data.students.some((s) => s.course_code === course) && <p>No students registered in this course yet.</p>}
          <p role="status">{message}</p>
        </>
      )}
    </InstructorLayout>
  );
}

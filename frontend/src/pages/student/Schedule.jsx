import { courses, schedule } from "../../data/sampleData";
import "../../layouts/DashboardLayout.css";
export default function Schedule() {
  return (
    <>
      <h1>My schedule</h1>
      <div className="portal__scroll">
        <table>
          <thead><tr><th>Day</th><th>Time</th><th>Course</th><th>Type</th><th>Room</th><th>Instructor</th></tr></thead>
          <tbody>
            {schedule.map((s) => {
              const course = courses.find((c) => c.code === s.code);
              return (
                <tr key={s.day + s.start}>
                  <td>{s.day}</td><td>{s.start} – {s.end}</td><td>{course.name}</td>
                  <td>{s.type}</td><td>{s.room}</td><td>{course.teacher}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

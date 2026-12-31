import { Link, useOutletContext } from "react-router-dom";
import { courses, schedule, announcements, deadlines, courseName, gpa } from "../../data/sampleData";
import "../../layouts/DashboardLayout.css";

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function nextClass() {
  const now = new Date();
  const time = now.toTimeString().slice(0, 5);
  return (
    schedule.find((c) => {
      const day = days.indexOf(c.day);
      return day > now.getDay() || (day === now.getDay() && c.start > time);
    }) ?? schedule[0]
  );
}

export default function StudentDashboard() {
  const me = useOutletContext();
  const next = nextClass();

  return (
    <>
      <h1>Welcome back, {me.name.split(" ")[0]}</h1>
      <p>Major: {me.major}</p>
      <div className="portal__grid">
        <div className="portal__card"><p>Next class</p><strong>{next.day} {next.start}</strong><p>{courseName(next.code)}, {next.room}</p></div>
        <div className="portal__card"><p>Courses</p><strong>{courses.length}</strong><Link to="/student/courses">View courses</Link></div>
        <div className="portal__card"><p>Classes per week</p><strong>{schedule.length}</strong><Link to="/student/schedule">View schedule</Link></div>
        <div className="portal__card"><p>GPA</p><strong>{gpa}</strong><Link to="/student/grades">View grades</Link></div>
      </div>

      <h2 className="portal__section-title">
  Upcoming deadlines
</h2>

<div className="portal__scroll portal__deadlines">
  <table>
    <tbody>
      {deadlines.map(([code, task, date]) => (
        <tr key={`${code}-${task}`}>
          <td>{courseName(code)}</td>
          <td>{task}</td>
          <td>{date}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

<h2 className="portal__section-title">Announcements</h2>

<div className="portal__grid portal__announcements">
  {announcements.map(([title, text]) => (
    <div className="portal__card" key={title}>
      <h2 className="portal__announcement-title">{title}</h2>
      <p className="portal__announcement-text">{text}</p>
    </div>
  ))}
</div>
    </>
  );
}

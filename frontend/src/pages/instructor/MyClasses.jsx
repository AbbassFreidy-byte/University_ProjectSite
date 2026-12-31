import { Link } from "react-router-dom";
import InstructorLayout from "./InstructorLayout";
import useApi from "../../useApi";

export default function MyClasses() {
  const { data, error } = useApi("/teaching");
  return (
    <InstructorLayout title="My classes">
      {error && <p>{error}</p>}
      <div className="ins-table">
        <table>
          <thead><tr><th>Code</th><th>Course</th><th>Time</th><th>Students</th></tr></thead>
          <tbody>
            {data?.courses.map((c) => <tr key={`${c.code}-${c.section}`}><td>{c.code}</td><td>{c.name} (section {c.section})</td><td>{c.day} {c.start}-{c.end}</td><td>{data.students.filter((s) => s.course_code === c.code && s.section === c.section).length}</td></tr>)}
          </tbody>
        </table>
      </div>
      <p><Link to="/instructor/grades">Enter grades →</Link></p>
    </InstructorLayout>
  );
}

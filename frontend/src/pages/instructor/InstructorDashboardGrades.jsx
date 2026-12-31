import { Link } from "react-router-dom";
import InstructorLayout from "./InstructorLayout";
import useApi from "../../useApi";

export default function InstructorDashboardGrades() {
  const { data, error } = useApi("/teaching");
  return (
    <InstructorLayout title="Instructor dashboard">
      {error && <p>{error}</p>}
      {data && (
        <div className="ins-grid">
          <div className="ins-card"><span>{data.major} courses</span><strong>{data.courses.length}</strong><Link to="/instructor/classes">Open →</Link></div>
          <div className="ins-card"><span>Students</span><strong>{new Set(data.students.map((s) => s.id)).size}</strong><Link to="/instructor/grades">Enter grades →</Link></div>
        </div>
      )}
    </InstructorLayout>
  );
}

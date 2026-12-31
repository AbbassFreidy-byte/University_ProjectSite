import { Link, useOutletContext } from "react-router-dom";
import useApi from "../../useApi";
import "../../layouts/DashboardLayout.css";

export default function StudentDashboard() {
  const me = useOutletContext();
  const { data } = useApi("/my-courses");
  return (
    <>
      <h1>Welcome back, {me.name.split(" ")[0]}</h1>
      <p>Major: {me.major}</p>
      <div className="portal__grid">
        <div className="portal__card"><p>Courses</p><strong>{data?.courses.length ?? "-"}</strong><Link to="/student/courses">View courses</Link></div>
        <div className="portal__card"><p>Grades received</p><strong>{data?.grades.length ?? "-"}</strong><Link to="/student/grades">View grades</Link></div>
      </div>
    </>
  );
}

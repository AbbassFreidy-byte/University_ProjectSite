import { Route } from "react-router-dom";
import InstructorDashboardGrades from "./pages/instructor/InstructorDashboardGrades";
import MyClasses from "./pages/instructor/MyClasses";
import EnterGrades from "./pages/instructor/EnterGrades";
import StudentDashboard from "./pages/student/StudentDashboard";
import MyCourses from "./pages/student/MyCourses";
import Grades from "./pages/student/Grades";
import Schedule from "./pages/student/Schedule";

export const portalRoutes = (
  <>
    <Route path="/instructor" element={<InstructorDashboardGrades />} />
    <Route path="/instructor/classes" element={<MyClasses />} />
    <Route path="/instructor/grades" element={<EnterGrades />} />
    <Route path="/student" element={<StudentDashboard />} />
    <Route path="/student/courses" element={<MyCourses />} />
    <Route path="/student/grades" element={<Grades />} />
    <Route path="/student/schedule" element={<Schedule />} />
  </>
);

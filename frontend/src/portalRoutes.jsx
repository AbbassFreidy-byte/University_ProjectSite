import { Route } from "react-router-dom";

import InstructorDashboardGrades from "./pages/instructor/InstructorDashboardGrades";
import MyClasses from "./pages/instructor/MyClasses";
import EnterGrades from "./pages/instructor/EnterGrades";

import DashboardLayout from "./layouts/DashboardLayout";

import StudentDashboard from "./pages/student/StudentDashboard";
import MyCourses from "./pages/student/MyCourses";
import Grades from "./pages/student/Grades";
import Schedule from "./pages/student/Schedule";

export const portalRoutes = (
  <>
    {/* INSTRUCTOR ROUTES */}

    <Route
      path="/instructor"
      element={<InstructorDashboardGrades />}
    />

    <Route
      path="/instructor/classes"
      element={<MyClasses />}
    />

    <Route
      path="/instructor/grades"
      element={<EnterGrades />}
    />

    {/* STUDENT ROUTES */}

    <Route
      path="/student"
      element={<DashboardLayout />}
    >
      <Route
        index
        element={<StudentDashboard />}
      />

      <Route
        path="courses"
        element={<MyCourses />}
      />

      <Route
        path="grades"
        element={<Grades />}
      />

      <Route
        path="schedule"
        element={<Schedule />}
      />
    </Route>
  </>
);
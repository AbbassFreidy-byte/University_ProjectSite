import DbTable from "./DbTable";

export default function ManageCourses() {
  return <DbTable key="Courses" title="Courses" path="/courses" columns={["code", "name", "major", "credits"]} />;
}

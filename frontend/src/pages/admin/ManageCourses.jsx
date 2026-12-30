import ManageTable from "./ManageTable";
import { courses } from "./adminData";
import "./styles/Admin.css";

export default function ManageCourses() {
  return <ManageTable title="Courses" data={courses} columns={["code", "name", "credits"]} canAdd />;
}

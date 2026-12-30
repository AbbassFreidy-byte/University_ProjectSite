import ManageTable from "./ManageTable";
import { users } from "./adminData";
import "./styles/Admin.css";

export default function ManageUsers() {
  return <ManageTable title="Users" data={users} columns={["name", "email", "role"]} canAdd />;
}

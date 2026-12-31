import DbTable from "./DbTable";

export default function ManageUsers() {
  return <DbTable key="Users" title="Users" path="/users" columns={["name", "email", "role", "major"]} canDelete />;
}

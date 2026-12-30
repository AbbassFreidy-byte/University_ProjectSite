import ManageTable from "./ManageTable";
import { applications } from "./adminData";
import "./styles/Admin.css";

export default function ManageApplications() {
  return (
    <ManageTable
      key="applications"
      title="Applications"
      data={applications}
      columns={["name", "program", "status"]}
      statuses={["Pending", "Accepted", "Rejected"]}
    />
  );
}

import { Navigate, Outlet } from "react-router-dom";

// Only hides pages. The real security check is done by the backend.
export default function ProtectedRoute({ role }) {
  const allowed = localStorage.getItem("token") && localStorage.getItem("role") === role;
  return allowed ? <Outlet /> : <Navigate to="/login" replace />;
}

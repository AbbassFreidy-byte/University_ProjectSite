import { Navigate, Outlet } from "react-router-dom";

// Temporary check for building the frontend. It is NOT security:
// the backend must verify the user's role on every request.
export default function ProtectedRoute({ role }) {
  return localStorage.getItem("role") === role ? <Outlet /> : <Navigate to="/login" replace />;
}

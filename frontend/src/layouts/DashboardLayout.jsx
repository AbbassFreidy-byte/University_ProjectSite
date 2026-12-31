import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { apiFetch, clearSession } from "../api";
import "./DashboardLayout.css";

const links = [
  ["/student", "Dashboard"],
  ["/student/courses", "My courses"],
  ["/student/schedule", "Schedule"],
  ["/student/grades", "Grades"],
  ["/student/profile", "Profile"],
];

export default function DashboardLayout() {
  const navigate = useNavigate();
  const [me, setMe] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/me")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setMe)
      .catch(() => setError("Cannot load your account."));
  }, []);

  const logout = () => {
    clearSession();
    navigate("/login");
  };

  return (
    <div className="portal">

      <nav className="portal__side" aria-label="Student navigation">

        <div className="portal__brand">
          <span className="portal__brand-icon"></span>

          <div>
            <strong>Student Portal</strong>
          </div>
        </div>

        <div className="portal__nav-links">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/student"}
              className={({ isActive }) =>
                `portal__nav-link ${isActive ? "active" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          className="portal__logout"
          onClick={logout}
        >
          Log out
        </button>

      </nav>

      <main className="portal__content">
        {!me ? (
          <p>{error || "Loading..."}</p>
        ) : me.status === "Accepted" ? (
          <Outlet context={me} />
        ) : (
          <>
            <h1>{me.status === "Pending" ? "Application under review" : "Application not accepted"}</h1>
            <p>
              {me.status === "Pending"
                ? `Your application for ${me.major} is waiting for the admin’s decision.`
                : `Your application for ${me.major} was rejected.`}
            </p>
          </>
        )}
      </main>

    </div>
  );
}
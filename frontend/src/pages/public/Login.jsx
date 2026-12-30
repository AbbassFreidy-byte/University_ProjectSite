import { Link, useNavigate } from "react-router-dom";
import "./styles/Auth.css";

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // TEMPORARY: the backend will check the password and return the role
    const role = new FormData(e.currentTarget).get("role");
    localStorage.setItem("role", role);
    navigate(`/${role}`);
  };

  return (
    <section className="auth">
      <div className="auth__box">
        <h1>Student portal</h1>
        <p>Log in to your Meridian account.</p>

        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            Password
            <input type="password" name="password" autoComplete="current-password" required />
          </label>
          <label>
            Role (temporary)
            <select name="role">
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <button type="submit">Log in</button>
        </form>

        <p>
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </section>
  );
}

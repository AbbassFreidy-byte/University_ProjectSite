import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API } from "../../api";
import "./styles/Auth.css";

export default function Login() {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) return setMessage(data.error);
      ["token", "role", "name"].forEach((key) => localStorage.setItem(key, data[key]));
      navigate(`/${data.role}`);
    } catch {
      setMessage("Cannot reach the server.");
    }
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
          <button type="submit">Log in</button>
        </form>

        {message && <p role="status" className="auth__message">{message}</p>}

        <p>
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </section>
  );
}

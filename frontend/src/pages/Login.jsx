import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Auth.css";

export default function Login() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send the email and password to the Node.js backend
    setMessage("Login isn’t connected to the server yet.");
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

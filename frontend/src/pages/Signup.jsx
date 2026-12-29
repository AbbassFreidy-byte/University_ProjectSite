import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Auth.css";

export default function Signup() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    if (data.get("password") !== data.get("confirm")) {
      setMessage("The passwords don’t match.");
      return;
    }
    // TODO: send name, email and password to the Node.js backend.
    // The server gives every new account the "student" role.
    setMessage("Sign up isn’t connected to the server yet.");
  };

  return (
    <section className="auth">
      <div className="auth__box">
        <h1>Apply to Meridian</h1>
        <p>Create an account to start your application.</p>

        <form onSubmit={handleSubmit}>
          <label>
            Full name
            <input type="text" name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            Password
            <input type="password" name="password" autoComplete="new-password" minLength={8} required />
          </label>
          <label>
            Confirm password
            <input type="password" name="confirm" autoComplete="new-password" minLength={8} required />
          </label>
          <button type="submit">Create account</button>
        </form>

        {message && <p role="status" className="auth__message">{message}</p>}

        <p>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </section>
  );
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fields } from "../../data/programs";
import { API } from "../../api";
import "./styles/Auth.css";

export default function Signup() {
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    if (data.get("password") !== data.get("confirm")) {
      setMessage("The passwords don’t match.");
      return;
    }
    try {
      const res = await fetch(`${API}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!res.ok) return setMessage((await res.json()).error);
      navigate("/login");
    } catch {
      setMessage("Cannot reach the server.");
    }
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
            I am a
            <select name="role">
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
            </select>
          </label>
          <label>
            Major (to study or to teach)
            <select name="major" defaultValue="" required>
              <option value="" disabled>Choose a major</option>
              {fields.map((field) => (
                <optgroup key={field.name} label={field.name}>
                  {field.programs.map((program) => <option key={program.id}>{program.name}</option>)}
                </optgroup>
              ))}
            </select>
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

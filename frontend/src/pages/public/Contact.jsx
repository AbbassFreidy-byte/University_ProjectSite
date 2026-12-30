import { useState } from "react";
import "./styles/Pages.css";

const email = "info@example.com"; 

export default function Contact() {
  const [form, setForm] = useState({ name: "", subject: "Admissions", message: "" });

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function send(e) {
    e.preventDefault();
    const body = `${form.message}\n\nFrom: ${form.name}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="page">
      <header className="page__head">
        <div className="page__wrap">
          <h1>Contact us</h1>
          <p>Send us your question and we will help you.</p>
        </div>
      </header>

      <div className="page__wrap contact">
        <form onSubmit={send}>
          <label>
            Your name
            <input name="name" value={form.name} onChange={change} required />
          </label>
          <label>
            Subject
            <select name="subject" value={form.subject} onChange={change}>
              <option>Admissions</option>
              <option>Funding</option>
              <option>Campus visit</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Message
            <textarea name="message" rows="6" value={form.message} onChange={change} required />
          </label>
          <button type="submit" className="page__button">Open email to send</button>
        </form>

        <aside>
          <h2>Email</h2>
          <p><a href={`mailto:${email}`}>{email}</a></p>
          <h2>Phone</h2>
          <p>+961 00 000 000</p>
          <h2>Address</h2>
          <p>Main campus, your city</p>
          <h2>Office hours</h2>
          <p>Monday to Friday, 8 AM to 4 PM</p>
        </aside>
      </div>
    </div>
  );
}
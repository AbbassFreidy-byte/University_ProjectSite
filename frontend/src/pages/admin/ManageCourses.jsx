import { useState } from "react";
import useApi from "../../useApi";
import { apiFetch } from "../../api";
import { fields } from "../../data/programs";
import "./styles/Admin.css";

const empty = { code: "", name: "", major: "", day: "Monday", start: "09:00", end: "10:15" };

export default function ManageCourses() {
  const { data, error, reload } = useApi("/courses");
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(false);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const reset = () => { setForm(empty); setEditing(false); };

  async function send(path, method, body) {
    const res = await apiFetch(path, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setMessage(res.ok ? "Done." : (await res.json()).error);
    if (res.ok) { reset(); reload(); }
  }
  const save = (e) => {
    e.preventDefault();
    send(editing ? `/courses/${form.code}/${form.section}` : "/courses", editing ? "PUT" : "POST", form);
  };
  const rows = (data || []).filter((c) => `${c.code} ${c.name} ${c.major}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <h1>Courses</h1>
      <form className="admin-card admin-form" onSubmit={save}>
        <input aria-label="Code" placeholder="Code" value={form.code} onChange={set("code")} disabled={editing} required />
        <input aria-label="Name" placeholder="Name" value={form.name} onChange={set("name")} required />
        <select aria-label="Major" value={form.major} onChange={set("major")} required>
          <option value="">Major</option>
          {fields.flatMap((f) => f.programs).map((p) => <option key={p.id}>{p.name}</option>)}
        </select>
        <select aria-label="Day" value={form.day} onChange={set("day")}>
          {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((d) => <option key={d}>{d}</option>)}
        </select>
        <input aria-label="Start" type="time" value={form.start} onChange={set("start")} required />
        <input aria-label="End" type="time" value={form.end} onChange={set("end")} required />
        <button type="submit">{editing ? "Save changes" : "Add course"}</button>
        {editing && <button type="button" onClick={reset}>Cancel</button>}
      </form>
      <p role="status">{message || error}</p>
      <div className="admin-card">
        <input aria-label="Search" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="admin-scroll">
          <table>
            <thead><tr><th>Code</th><th>Name</th><th>Major</th><th>Section</th><th>Time</th><th>Instructor</th><th>Action</th></tr></thead>
            <tbody>
              {rows.map((c) => (
                <tr key={`${c.code}-${c.section}`}>
                  <td>{c.code}</td><td>{c.name}</td><td>{c.major}</td><td>{c.section}</td><td>{c.day} {c.start}-{c.end}</td><td>{c.instructor}</td>
                  <td>
                    <button onClick={() => { setForm({ ...empty, ...c }); setEditing(true); window.scrollTo(0, 0); }}>Edit</button>{" "}
                    <button onClick={() => { setForm({ ...empty, code: c.code, name: c.name, major: c.major }); setEditing(false); window.scrollTo(0, 0); }}>Add section</button>{" "}
                    <button className="danger" onClick={() => window.confirm(`Delete ${c.name}, section ${c.section}?`) && send(`/courses/${c.code}/${c.section}`, "DELETE")}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

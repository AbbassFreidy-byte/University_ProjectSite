import { useEffect, useState } from "react";
import useApi from "../../useApi";
import { apiFetch } from "../../api";

const overlap = (a, b) => a.day && a.day === b.day && a.start < b.end && b.start < a.end;

export default function Schedule() {
  const { data, error } = useApi("/registration");
  const [picked, setPicked] = useState([]);
  const [message, setMessage] = useState("");
  useEffect(() => { if (data) setPicked(data.selected); }, [data]);
  if (!data) return <p>{error || "Loading..."}</p>;

  const chosen = data.courses.filter((c) => picked.includes(c.code));
  const credits = chosen.reduce((sum, c) => sum + c.credits, 0);
  const clashes = chosen.flatMap((a, i) => chosen.slice(i + 1).filter((b) => overlap(a, b)).map((b) => `${a.code} and ${b.code}`));
  const blocked = clashes.length > 0 || credits > data.max;

  const toggle = (code) => {
    setMessage("");
    setPicked(picked.includes(code) ? picked.filter((c) => c !== code) : [...picked, code]);
  };
  async function save() {
    const res = await apiFetch("/registration", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courses: picked }),
    });
    setMessage(res.ok ? "Schedule saved." : (await res.json()).error);
  }

  return (
    <>
      <h1>Schedule</h1>
      <p>{credits} of {data.max} credits selected. GPA: {data.gpa?.toFixed(2) ?? "not available yet"}</p>
      {clashes.map((c) => <p key={c} role="alert">⚠ Time conflict: {c}</p>)}
      {credits > data.max && <p role="alert">⚠ You are over your limit of {data.max} credits.</p>}
      <button type="button" onClick={save} disabled={blocked}>Save schedule</button>
      <p role="status">{message}</p>
      <div className="portal__scroll">
        <table>
          <thead><tr><th>Take</th><th>Course</th><th>Major</th><th>Time</th><th>Credits</th></tr></thead>
          <tbody>
            {data.courses.map((c) => (
              <tr key={c.code}>
                <td><input type="checkbox" aria-label={c.name} checked={picked.includes(c.code)} onChange={() => toggle(c.code)} /></td>
                <td>{c.code} {c.name}</td><td>{c.major}</td><td>{c.day} {c.start}-{c.end}</td><td>{c.credits}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

import { useEffect, useState } from "react";
import useApi from "../../useApi";
import { apiFetch } from "../../api";

const overlap = (a, b) => a.day === b.day && a.start < b.end && b.start < a.end;

export default function Schedule() {
  const { data, error, reload } = useApi("/registration");
  const [picked, setPicked] = useState({}); // course code -> section number
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (data) setPicked(data.locked ? Object.fromEntries(data.current.map((c) => [c.code, c.section])) : {});
  }, [data]);
  if (!data) return <p>{error || "Loading..."}</p>;

  const chosen = data.sections.filter((s) => picked[s.code] === s.section);
  const credits = chosen.reduce((sum, c) => sum + c.credits, 0);
  const clashes = chosen.flatMap((a, i) => chosen.slice(i + 1).filter((b) => overlap(a, b)).map((b) => `${a.code} and ${b.code}`));
  const blocked = data.locked || !chosen.length || clashes.length > 0 || credits > data.max;
  const status = (code) => (data.passed.includes(code) ? "Passed" : data.failed.includes(code) ? "Failed, retake" : "");

  async function save() {
    if (!window.confirm("After saving you cannot change your schedule until all courses are graded. Save?")) return;
    const res = await apiFetch("/registration", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ picks: chosen.map(({ code, section }) => ({ code, section })) }),
    });
    setMessage(res.ok ? "Schedule saved." : (await res.json()).error);
    if (res.ok) reload();
  }

  return (
    <>
      <h1>Schedule</h1>
      <p>{credits} of {data.max} credits. GPA: {data.gpa.toFixed(2)}</p>
      {data.locked && <p>Your schedule is locked until your instructors enter all your grades.</p>}
      {clashes.map((c) => <p key={c} role="alert">⚠ Time conflict: {c}</p>)}
      {credits > data.max && <p role="alert">⚠ You are over your limit of {data.max} credits.</p>}
      <button type="button" onClick={save} disabled={blocked}>Save schedule</button>
      <p role="status">{message}</p>
      <div className="portal__scroll">
        <table>
          <thead><tr><th>Take</th><th>Course</th><th>Section</th><th>Time</th><th>Instructor</th><th>Result</th></tr></thead>
          <tbody>
            {data.sections.map((s) => (
              <tr key={`${s.code}-${s.section}`}>
                <td>
                  <input type="checkbox" aria-label={`${s.name} section ${s.section}`} checked={picked[s.code] === s.section}
                    disabled={data.locked || data.passed.includes(s.code)}
                    onChange={(e) => setPicked({ ...picked, [s.code]: e.target.checked ? s.section : undefined })} />
                </td>
                <td>{s.code} {s.name}</td><td>{s.section}</td><td>{s.day} {s.start}-{s.end}</td><td>{s.instructor}</td><td>{status(s.code)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

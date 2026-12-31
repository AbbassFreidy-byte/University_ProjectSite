import { useEffect, useState } from "react";
import openDocument from "../../openDocument";
import { apiFetch } from "../../api";
import "./styles/Admin.css";

export default function ManageApplications() {
  const [rows, setRows] = useState([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    apiFetch("/applications")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        setRows(data);
        setMessage(data.length ? "" : "No applications yet.");
      })
      .catch(() => setMessage("Cannot load applications."));
  }, []);

  async function decide(id, status) {
    try {
      const res = await apiFetch(`/applications/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      setRows((current) => current.map((r) => (r.id === id ? { ...r, status } : r)));
      setMessage("");
    } catch {
      setMessage("Could not save the decision.");
    }
  }

  async function clearDecided() {
    const res = await apiFetch("/applications/clear", { method: "PUT" });
    if (res.ok) setRows((current) => current.filter((r) => r.status === "Pending"));
    else setMessage("Could not clear.");
  }

  const pending = rows.filter((r) => r.status === "Pending").length;

  return (
    <>
      <h1>Applications</h1>
      <p>{pending} waiting for your decision</p>
      <div className="admin-card">
        <button onClick={clearDecided}>Clear accepted and rejected</button>
        <div className="admin-scroll">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Major</th><th>Documents</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.name}</td><td>{r.email}</td><td>{r.role}</td><td>{r.major}</td>
                  <td>
                    {r.documents?.split(",").map((d) => {
                      const [id, kind] = d.split(":");
                      return <button key={id} onClick={() => openDocument(id)}>{kind}</button>;
                    })}
                  </td>
                  <td className={r.status.toLowerCase()}>{r.status}</td>
                  <td>
                    {r.status === "Pending" && (
                      <>
                        <button onClick={() => decide(r.id, "Accepted")}>Accept</button>{" "}
                        <button className="danger" onClick={() => decide(r.id, "Rejected")}>Reject</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p role="status">{message}</p>
      </div>
    </>
  );
}

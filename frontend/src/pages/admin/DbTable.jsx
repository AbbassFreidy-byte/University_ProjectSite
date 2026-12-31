import { useState } from "react";
import useApi from "../../useApi";
import { apiFetch } from "../../api";
import "./styles/Admin.css";

export default function DbTable({ title, path, columns, canDelete }) {
  const { data, error, reload } = useApi(path);
  const [search, setSearch] = useState("");
  const rows = (data || []).filter((row) =>
    columns.some((c) => String(row[c] ?? "").toLowerCase().includes(search.toLowerCase()))
  );

  async function remove(row) {
    if (!window.confirm(`Delete ${row.name}?`)) return;
    await apiFetch(`${path}/${row.id}`, { method: "DELETE" });
    reload();
  }

  return (
    <>
      <h1>{title}</h1>
      <div className="admin-card">
        <input placeholder="Search..." aria-label="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="admin-scroll">
          <table>
            <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}{canDelete && <th>Action</th>}</tr></thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id ?? row.code}>
                  {columns.map((c) => <td key={c}>{row[c] ?? "-"}</td>)}
                  {canDelete && <td>{row.role !== "admin" && <button className="danger" onClick={() => remove(row)}>Delete</button>}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {error && <p>{error}</p>}
      </div>
    </>
  );
}

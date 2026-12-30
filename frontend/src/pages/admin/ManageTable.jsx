import { useState } from "react";

// one table used by all three manage pages
export default function ManageTable({ title, data, columns, canAdd, statuses }) {
  const [rows, setRows] = useState(data);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({});

  const shown = rows.filter((row) =>
    columns.some((c) => row[c].toLowerCase().includes(search.toLowerCase()))
  );

  function add(e) {
    e.preventDefault();
    setRows([...rows, { id: Date.now(), ...form }]);
    setForm({});
  }

  function remove(id) {
    if (window.confirm("Delete this item?")) {
      setRows(rows.filter((r) => r.id !== id));
    }
  }

  function setStatus(id, status) {
    setRows(rows.map((r) => (r.id === id ? { ...r, status } : r)));
  }

  return (
    <>
      <h1>{title}</h1>

      {canAdd && (
        <form className="admin-card admin-form" onSubmit={add}>
          {columns.map((c) => (
            <input
              key={c}
              placeholder={c}
              aria-label={c}
              value={form[c] || ""}
              onChange={(e) => setForm({ ...form, [c]: e.target.value })}
              required
            />
          ))}
          <button type="submit">Add</button>
        </form>
      )}

      <div className="admin-card">
        <input
          placeholder="Search..."
          aria-label="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="admin-scroll">
          <table>
            <thead>
              <tr>
                {columns.map((c) => <th key={c}>{c}</th>)}
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((row) => (
                <tr key={row.id}>
                  {columns.map((c) => (
                    <td key={c}>
                      {c === "status" ? (
                        <select
                          className={row.status.toLowerCase()}
                          value={row.status}
                          onChange={(e) => setStatus(row.id, e.target.value)}
                        >
                          {statuses.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      ) : row[c]}
                    </td>
                  ))}
                  <td>
                    <button className="danger" onClick={() => remove(row.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {shown.length === 0 && <p>No results found.</p>}
      </div>
    </>
  );
}

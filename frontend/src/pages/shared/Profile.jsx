import { useOutletContext } from "react-router-dom";
import openDocument from "../../openDocument";

export default function Profile() {
  const me = useOutletContext();
  const rows = [
    ["Name", me.name], ["Student ID", me.id], ["Email", me.email], ["Major", me.major], ["Status", me.status],
    ["Current GPA", me.gpa?.toFixed(2) ?? "No GPA yet"], ["Expected finish", me.finishYear],
  ];

  return (
    <>
      <h1>My profile</h1>
      <table>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>
          ))}
        </tbody>
      </table>
      <h2>My documents</h2>
      {me.documents.map((d) => <button key={d.id} type="button" onClick={() => openDocument(d.id)}>{d.kind}</button>)}
      {!me.documents.length && <p>No documents uploaded.</p>}
    </>
  );
}

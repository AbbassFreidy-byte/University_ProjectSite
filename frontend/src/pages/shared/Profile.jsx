import { student } from "../../data/sampleData";

export default function Profile() {
  const rows = [
    ["Name", student.name], ["Student ID", student.id], ["Major", student.major],
    ["Year", student.year], ["Email", student.email],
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
    </>
  );
}

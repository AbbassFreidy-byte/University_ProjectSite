import { useOutletContext } from "react-router-dom";

export default function Profile() {
  const me = useOutletContext();
  const rows = [
    ["Name", me.name], ["Major", me.major], ["Email", me.email],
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

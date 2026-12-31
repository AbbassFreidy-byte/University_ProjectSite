import useApi from "../../useApi";

export default function MyCourses() {
  const { data, error } = useApi("/my-courses");
  return (
    <>
      <h1>My courses</h1>
      {error && <p>{error}</p>}
      <div className="portal__scroll">
        <table>
          <thead><tr><th>Code</th><th>Course</th><th>Credits</th></tr></thead>
          <tbody>
            {data?.courses.map((c) => (
              <tr key={c.code}>
                <td>{c.code}</td><td>{c.name}</td><td>{c.credits}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

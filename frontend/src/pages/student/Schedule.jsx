import "./styles/Schedule.css";

const week = [
  ["Monday", "09:00", "Programming I", "A101"],
  ["Tuesday", "11:00", "Data Structures", "B204"],
  ["Thursday", "14:00", "Databases", "C12"],
];


export default function Schedule() {
  return (
    <div className="st-schedule">
      <h1>My schedule</h1>
      <div className="scroll">
        <table>
          <thead><tr><th>Day</th><th>Time</th><th>Course</th><th>Room</th></tr></thead>
          <tbody>
            {week.map((r) => (
              <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

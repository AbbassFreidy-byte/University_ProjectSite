import { courses, schedule } from "../../data/sampleData";
import "../../layouts/DashboardLayout.css";
export default function MyCourses() {
  return (
    <>
      <h1>My courses</h1>
      <div className="portal__grid">
        {courses.map((c) => (
          <div className="portal__card" key={c.code}>
            <p>{c.code} · {c.credits} credits</p>
            <h2>{c.name}</h2>
            <p>{c.teacher}</p>
            <p>Room: {[...new Set(schedule.filter((s) => s.code === c.code).map((s) => s.room))].join(", ")}</p>
            <p>Next: {c.next}</p>
            <progress value={c.progress} max="100" aria-label={`${c.name} progress`} />
            <p>{c.progress}% complete</p>
          </div>
        ))}
      </div>
    </>
  );
}

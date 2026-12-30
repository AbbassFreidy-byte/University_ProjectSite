import "./styles/MyCourses.css";

const courses = [
  ["Programming I", "Dr. Haddad", 70],
  ["Data Structures", "Dr. Khalil", 45],
  ["Databases", "Dr. Nassar", 90],
];


export default function MyCourses() {
  return (
    <div className="st-courses">
      <h1>My courses</h1>
      <div className="grid">
        {courses.map(([name, teacher, progress]) => (
          <div className="card" key={name}>
            <h2>{name}</h2>
            <p>{teacher}</p>
            <progress value={progress} max="100" /> {progress}%
          </div>
        ))}
      </div>
    </div>
  );
}

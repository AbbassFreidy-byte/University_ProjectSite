import { Link } from "react-router-dom";
import "./styles/Programs.css";

const fields = [
  { name: "Engineering & technology", programs: ["Computer Science", "Data Science", "Civil Engineering"] },
  { name: "Business & economics", programs: ["Management", "Finance", "Entrepreneurship"] },
  { name: "Arts, design & humanities", programs: ["Visual Communication", "Languages", "Media Studies"] },
  { name: "Health & life sciences", programs: ["Biology", "Public Health", "Nutrition"] },
  { name: "Education & social sciences", programs: ["Teaching", "Psychology", "Social Research"] },
];

function Programs() {
  return (
    <main className="programs">
      <Link to="/" className="programs-back">Back to home</Link>
      <h1>All programs</h1>

      {fields.map((field) => (
        <section key={field.name} className="programs-field">
          <h2>{field.name}</h2>
          <ul>
            {field.programs.map((program) => (
              <li key={program}>
              <Link to={`/programs/${program.toLowerCase().replaceAll(" ", "-")}`}>
                  <span>{program}</span>
                 <span> ↗</span>
                </Link>
</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}

export default Programs;
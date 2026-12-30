import { Link, useParams } from "react-router-dom";
import { fields } from "../../data/programs";
import "./styles/Pages.css";

export default function ProgramDetails() {
  const { id } = useParams();
  const field = fields.find((f) => f.programs.some((p) => p.id === id));
  const program = field?.programs.find((p) => p.id === id);

  if (!program) {
    return (
      <div className="page">
        <div className="page__wrap">
          <h1>Program not found</h1>
          <Link to="/programs" className="page__button">See all programs</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="page__head">
        <div className="page__wrap">
          <Link to="/programs">← All programs</Link>
          <h1>{program.name}</h1>
          <p>{program.about}</p>
        </div>
      </header>

      <div className="page__wrap">
        <section className="page__row">
          <h2>Courses you’ll take</h2>
          <ul className="page__list">
            {program.courses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </section>
        <section className="page__row">
          <h2>Good to know</h2>
          <ul className="page__list">
            <li>Field: {field.name}</li>
            <li>Teaching: lectures, practical work and projects</li>
          </ul>
        </section>
        <Link to="/apply" className="page__button">How to apply</Link>
      </div>
    </div>
  );
}

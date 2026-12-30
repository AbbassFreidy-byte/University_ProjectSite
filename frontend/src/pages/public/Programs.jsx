import { Link } from "react-router-dom";
import { fields } from "../../data/programs";
import "./styles/Pages.css";

export default function Programs() {
  return (
    <div className="page">
      <header className="page__head">
        <div className="page__wrap">
          <h1>Find your program.</h1>
          <p>Fifteen programs across five fields. Choose one to see what you’ll study.</p>
        </div>
      </header>

      <div className="page__wrap">
        {fields.map((field) => (
          <section key={field.name} className="page__row">
            <h2>{field.name}</h2>
            <ul className="page__list">
              {field.programs.map((program) => (
                <li key={program.id}>
                  <Link to={`/programs/${program.id}`}>
                    <span>
                      <strong>{program.name}</strong>
                      <small>{program.about}</small>
                    </span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

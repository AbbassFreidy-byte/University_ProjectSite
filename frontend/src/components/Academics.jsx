import { Link } from "react-router-dom";
import "./styles/Academics.css";

const fields = [
  { title: "Engineering & technology", text: "Computing, data science, and engineering" },
  { title: "Business & economics", text: "Management, finance, and entrepreneurship" },
  { title: "Arts, design & humanities", text: "Visual communication, languages, and media" },
  { title: "Health & life sciences", text: "Biology, public health, and nutrition" },
  { title: "Education & social sciences", text: "Teaching, psychology, and social research" },
];

const levels = [
  { id: "undergraduate", title: "Undergraduate", text: "Explore bachelor’s degrees" },
  { id: "graduate", title: "Graduate", text: "Explore advanced degrees" },
  { id: "transfer", title: "Transfer", text: "See how your credits can count" },
];

function Arrow() {
  return (
    <svg className="academics__arrow" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M1 9 9 1M2 1h7v7" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function Academics() {
  return (
    <section className="academics" id="academics">
      <div className="academics__inner">
        <div className="academics__main">
          <div className="academics__intro">
            <p className="academics__eyebrow">01 / ACADEMICS</p>
            <h2>
              Find your <br />
              field.
            </h2>
            <p className="academics__lead">
              Explore programs by subject and find out what you’ll study at each
              degree level.
            </p>
            <Link to="/programs" className="academics__button">
              See all programs <Arrow />
            </Link>
          </div>

          <ul className="academics__list">
            {fields.map((field, index) => (
              <li key={field.title}>
                <Link to="/programs">
                  <span className="academics__number">0{index + 1}</span>
                  <span>
                    <strong>{field.title}</strong>
                    <small>{field.text}</small>
                  </span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="academics__levels">
          {levels.map((level) => (
            <Link key={level.id} id={level.id} to={`/${level.id}`}>
              <span>
                <strong>{level.title}</strong>
                <small>{level.text}</small>
              </span>
              <Arrow />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
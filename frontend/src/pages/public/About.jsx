import { Link } from "react-router-dom";
import book from "../../assets/stevepb-book-1012088_1920.jpg";
import "./styles/About.css";

const values = [
  {
    title: "Learn by doing",
    text: "Labs, studios and projects give students the chance to try ideas out, not only read about them.",
  },
  {
    title: "Support for every student",
    text: "Advisors, instructors and student services are there when a course or a decision gets hard.",
  },
  {
    title: "A campus that belongs to you",
    text: "Clubs and student organizations make room for interests inside and outside the classroom.",
  },
];

export default function About() {
  return (
    <div className="about">
      <section className="about__wrap about__hero">
        <h1>About Meridian</h1>
        <p>
          Meridian University offers undergraduate and graduate study across
          engineering, business, the arts, health and education.
        </p>
        <img src={book} alt="Students walking across the Meridian campus" />
      </section>

      <section className="about__values">
        <div className="about__wrap">
          <h2>What we care about</h2>
          <ul>
            {values.map((value) => (
              <li key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about__wrap about__cta">
        <h2>Come and see for yourself.</h2>
        <Link to="/signup">Apply now</Link>
      </section>
    </div>
  );
}

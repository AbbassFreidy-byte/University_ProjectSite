import { Link } from "react-router-dom";
import students from "../../assets/students.jpg";
import "./styles/Pages.css";

const sections = [
  { id: "organizations", title: "Clubs & student organizations", items: [
    ["Programming club", "Build projects and practice for coding contests."],
    ["Sports teams", "Train and compete, whatever your level."],
    ["Volunteering club", "Work with local groups on community projects."],
  ] },
  { id: "services", title: "Student support services", items: [
    ["Academic advising", "Plan your courses and get help when you fall behind."],
    ["Career center", "CV reviews, interview practice and internship advice."],
    ["Library help", "Find sources and learn how to cite them."],
  ] },
  { id: "tours", title: "Plan a campus visit", items: [
    ["Guided campus tour", "See classrooms, labs and shared spaces."],
    ["Open day", "Talk with instructors and current students."],
    ["Admissions meeting", "Ask about requirements and funding."],
  ] },
];

export default function CampusLifePage() {
  return (
    <div className="page">
      <header className="page__head">
        <div className="page__wrap">
          <h1>Campus life</h1>
          <p>Clubs, support and visits: the parts of university outside the lecture hall.</p>
        </div>
      </header>

      <div className="page__wrap">
        <img className="page__photo" src={students} alt="Three students talking and studying at a table" />
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="page__row">
            <h2>{section.title}</h2>
            <ul className="page__list">
              {section.items.map(([name, text]) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <small>{text}</small>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <Link to="/contact" className="page__button">Arrange a visit</Link>
      </div>
    </div>
  );
}

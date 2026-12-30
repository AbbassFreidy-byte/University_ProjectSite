import { Link } from "react-router-dom";
import "./styles/CampusLifePage.css";

const sections = [
  {
    id: "organizations",
    title: "Clubs & student organizations",
    items: ["Programming club", "Sports teams", "Volunteering club"],
  },
  {
    id: "services",
    title: "Student support services",
    items: ["Academic advising", "Career center", "Library help"],
  },
  {
    id: "tours",
    title: "Plan a campus visit",
    items: ["Guided campus tour", "Open day", "Meet the admissions team"],
  },
];

export default function CampusLifePage() {
  return (
    <div className="campus-page">
      <Link to="/">Back to home</Link>
      <h1>Campus life</h1>

      {sections.map((section) => (
        <section key={section.id} id={section.id}>
          <h2>{section.title}</h2>
          <ul>
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
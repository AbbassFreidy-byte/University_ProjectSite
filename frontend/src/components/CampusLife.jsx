import students from "../assets/students.jpg";
import "./styles/CampusLife.css";

import { Link } from "react-router-dom";
const links = [
  { label: "Clubs & student organizations", href: "/campus-life#organizations" },
  { label: "Student support services", href: "/campus-life#services" },
  { label: "Plan a campus visit", href: "/campus-life#tours" },
];
export default function CampusLife() {
  return (
    <section className="campus" id="campus-life">
      <div className="campus__inner">
        <img
          className="campus__photo"
          src={students}
          alt="Three students talking and studying together at a table"
        />

        <div>
          <p className="campus__eyebrow">02 / CAMPUS LIFE</p>
          <h2>
            Make campus <br />
            your own.
          </h2>
          <p className="campus__lead">
            Find a club, get support when you need it, or visit campus and
            picture your day here.
          </p>
          <ul className="campus__links">
            {links.map((link) => (
              <li key={link.label}>
                <Link to={link.href}>
                {link.label}
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                    <path d="M1 9 9 1M2 1h7v7" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
               </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

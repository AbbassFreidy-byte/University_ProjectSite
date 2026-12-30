import { Link } from "react-router-dom";
import "./styles/Footer.css";

const columns = [
  {
    title: "Study",
    links: [
      { label: "Undergraduate", href: "/undergraduate" },
      { label: "Graduate", href: "/graduate" },
      { label: "Transfer students", href: "/transfer" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Campus tours", href: "/campus-life#tours" },
      { label: "Student organizations", href: "/campus-life#organizations" },
      { label: "Student services", href: "/campus-life#services" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Admissions office", href: "/contact" },
      { label: "Student portal", href: "/login" },
      { label: "Contact the university", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <Link to="/" className="footer__logo" aria-label="Meridian University home">
            <span className="footer__name">MERIDIAN</span>
            <span className="footer__sub">UNIVERSITY</span>
          </Link>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="footer__title">{column.title}</h2>
              <ul className="footer__links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer__bottom">
          <p>© Meridian University</p>
          <div className="footer__legal">
            <Link to="/accessibility">Accessibility</Link>
            <span aria-hidden="true">/</span>
            <Link to="/privacy">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
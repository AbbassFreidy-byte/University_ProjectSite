import "./styles/Footer.css";

const columns = [
  {
    title: "Study",
    links: [
      { label: "Undergraduate", href: "#undergraduate" },
      { label: "Graduate", href: "#graduate" },
      { label: "Transfer students", href: "#transfer" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Campus tours", href: "#tours" },
      { label: "Student organizations", href: "#organizations" },
      { label: "Student services", href: "#services" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Admissions office", href: "#admissions-office" },
      { label: "Student portal", href: "#portal" },
      { label: "Contact the university", href: "#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <a href="#top" className="footer__logo" aria-label="Meridian University home">
            <span className="footer__name">MERIDIAN</span>
            <span className="footer__sub">UNIVERSITY</span>
          </a>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="footer__title">{column.title}</h2>
              <ul className="footer__links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer__bottom">
          <p>© Meridian University</p>
          <div className="footer__legal">
            <a href="#accessibility">Accessibility</a>
            <span aria-hidden="true">/</span>
            <a href="#privacy">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

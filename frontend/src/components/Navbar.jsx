import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./styles/Navbar.css";

const links = [
  { label: "Academics", href: "/#academics" },
  { label: "Admissions", href: "/#admissions" },
  { label: "Campus life", href: "/#campus-life" },
  { label: "About", href: "/#about" },
];

function Logo() {
  return (
    <Link to="/" className="navbar__logo" aria-label="Meridian University home">
      <svg width="33" height="40" viewBox="0 0 33 40" aria-hidden="true">
        <rect x="0" y="23" width="5.5" height="17" fill="#93a9ff" />
        <rect x="9" y="15" width="5.5" height="25" fill="#93a9ff" />
        <rect x="18" y="7" width="5.5" height="33" fill="#93a9ff" />
        <rect x="27" y="0" width="5.5" height="40" fill="#f44955" />
      </svg>
      <span className="navbar__wordmark">
        <span className="navbar__name">MERIDIAN</span>
        <span className="navbar__sub">UNIVERSITY</span>
      </span>
    </Link>
  );
}

function ArrowIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M1 9 9 1M2 1h7v7" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="navbar">
      <nav className="navbar__inner" aria-label="Main">
        <Logo />

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="navbar-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <div id="navbar-menu" className={`navbar__menu ${open ? "is-open" : ""}`}>
          <ul className="navbar__links">
            {links.map((link) => (
              <li key={link.label}>
                <Link to={link.href} onClick={close}>{link.label}</Link>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <Link to="/login" className="navbar__portal" onClick={close}>
              Student portal
            </Link>
            <Link to="/signup" className="navbar__apply" onClick={close}>
              Apply <ArrowIcon />
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

import { useEffect, useState } from "react";

const links = [
  ["about", "The Organisation"],
  ["help", "Areas of Assistance"],
  ["alerts", "Public Briefings"],
  ["us-news", "U.S. News & Updates"],
  ["team", "Our Personnel"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="us-gov-strip">
        <div className="w us-gov-strip-inner">
          <span className="flag-mark" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></span>
          <span>An intermediary organisation operating within its licensed remit</span>
          <a href="https://www.usa.gov/" target="_blank" rel="noopener noreferrer">U.S. government information <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <header className="site-header">
        <div className="w masthead">
          <a className="org-identity" href="#top" aria-label="Sabetilaw home" onClick={closeMenu}>
            <span className="org-identity-seal" aria-hidden="true">SL</span>
            <span className="org-identity-copy"><strong>SABETILAW</strong><small>LICENSED LEGAL INTERMEDIARY</small></span>
          </a>
          <div className="masthead-divider" />
          <div className="masthead-purpose"><span>PUBLIC INFORMATION &amp; LEGAL GUIDANCE</span><strong>Connecting individuals with appropriate assistance</strong></div>
          <a className="masthead-contact" href="#contact" onClick={closeMenu}>Contact <span aria-hidden="true">→</span></a>
          <button
            className={`mobile-menu-toggle${menuOpen ? " is-active" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
            <small>{menuOpen ? "Close" : "Menu"}</small>
          </button>
        </div>
        <div className={`nav-band${menuOpen ? " is-open" : ""}`}>
          <div className="w nav-band-inner">
            <nav id="primary-navigation" aria-label="Main navigation">
              {links.map(([id, text]) => (
                <a key={id} href={`#${id}`} onClick={closeMenu}>{text}</a>
              ))}
            </nav>
            <a className="nav-enquiry" href="#complaint" onClick={closeMenu}>Submit an enquiry <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </header>
    </>
  );
}

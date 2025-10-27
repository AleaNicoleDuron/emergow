import { useState, useEffect } from "react";
import "../styles/header.css";
import "../styles/base.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Sticky / fade effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header id="header" className={isScrolled ? "scrolled" : ""}>
      <div className="header-container container">
        {/* ===== LEFT: LOGO ===== */}
        <div className="header-left">
          <h2 className="header-name title">
            <span className="emer">Emer</span>
            <span className="go">Go</span>
          </h2>
        </div>

        {/* ===== RIGHT: NAVIGATION ===== */}
        <div className="header-right">
          <nav className={`nav-section ${menuOpen ? "active" : ""}`}>
            <a
              href="#hero"
              className="nav-link text"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="#about"
              className="nav-link text"
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>

            {/* TERMS & POLICY LINK */}
            <a
              href="#terms"
              className="nav-link text"
              onClick={() => setMenuOpen(false)}
            >
              Terms & Policy
            </a>
          </nav>

          {/* ===== MOBILE MENU TOGGLE ===== */}
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;

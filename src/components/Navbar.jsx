import { useState } from "react";
import "../styles/Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">

      <Link to="/" className="logo-area" onClick={closeMenu}>
        <img src="/logo.png" alt="MedYFlow AI" />
        <span>MedYFlow AI</span>
      </Link>

      <ul className={menuOpen ? "nav-links open" : "nav-links"}>
        <li><a href="/#features" onClick={closeMenu}>Features</a></li>
        <li><a href="/#dashboard" onClick={closeMenu}>Dashboard</a></li>
        <li><a href="/#how" onClick={closeMenu}>How It Works</a></li>
        <li><Link to="/about" onClick={closeMenu}>About</Link></li>
        <li><Link to="/blog" onClick={closeMenu}>Blog</Link></li>
        <li><a href="/#contact" onClick={closeMenu}>Contact</a></li>
        <li className="mobile-only-item">
          <a href="/#contact" className="demo-btn" onClick={closeMenu}>Book Demo</a>
        </li>
      </ul>

      <a href="/#contact" className="demo-btn desktop-only">
        Book Demo
      </a>

      <button
        type="button"
        className={menuOpen ? "menu-toggle open" : "menu-toggle"}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

    </nav>
  );
}

export default Navbar;

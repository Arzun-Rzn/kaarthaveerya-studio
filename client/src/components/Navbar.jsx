import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Bookmark, Menu, X } from "lucide-react";

export function Navbar({ savedCount, logoSrc = "/logo.png" }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive ? "nav-link nav-link-active" : "nav-link";

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <img
            src={logoSrc}
            alt="Kaarthaveerya Studio logo"
            className="navbar-logo"
          />
          <span className="navbar-brand-title">Kaarthaveerya Studio</span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav
          aria-label="Primary"
          className={`navbar-links ${menuOpen ? "is-open" : ""}`}
        >
          <NavLink to="/" end className={linkClass} onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/comics" className={linkClass} onClick={closeMenu}>
            Comics
          </NavLink>
          <NavLink to="/storybooks" className={linkClass} onClick={closeMenu}>
            Storybooks
          </NavLink>
          <NavLink to="/artworks" className={linkClass} onClick={closeMenu}>
            Artworks
          </NavLink>
          <NavLink to="/commissions" className={linkClass} onClick={closeMenu}>
            Commissions
          </NavLink>
          <NavLink to="/saved" className={linkClass} onClick={closeMenu}>
            <span className="nav-saved">
              <Bookmark size={14} /> Saved ({savedCount})
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
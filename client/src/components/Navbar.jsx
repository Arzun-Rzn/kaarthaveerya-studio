import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Bookmark, Feather, Menu, X } from "lucide-react";

export function Navbar({ savedCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkStyle = ({ isActive }) => ({
    padding: "0.45rem 0.8rem",
    borderRadius: "999px",
    fontFamily: "system-ui, -apple-system, sans-serif",
    fontSize: "0.88rem",
    fontWeight: isActive ? 700 : 500,
    color: isActive ? "var(--vermilion)" : "var(--ink)",
    background: isActive ? "rgba(184, 51, 42, 0.08)" : "transparent",
    textDecoration: "none",
    transition: "all 0.2s var(--ease-editorial)",
  });

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        background: "rgba(246, 241, 231, 0.94)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid var(--hairline)",
      }}
    >
      <div
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          padding: "0.9rem 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.55rem",
            textDecoration: "none",
            color: "var(--ink)",
            fontWeight: 700,
            fontSize: "1.15rem",
            letterSpacing: "0.02em",
          }}
        >
          <Feather size={20} color="var(--vermilion)" />
          <span>Kaarthaveerya Studio</span>
        </Link>

        <nav
          aria-label="Primary"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.25rem",
            flexWrap: "wrap",
          }}
        >
          <NavLink to="/" end style={linkStyle} onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/comics" style={linkStyle} onClick={() => setMenuOpen(false)}>
            Comics
          </NavLink>
          <NavLink to="/storybooks" style={linkStyle} onClick={() => setMenuOpen(false)}>
            Storybooks
          </NavLink>
          <NavLink to="/artworks" style={linkStyle} onClick={() => setMenuOpen(false)}>
            Artworks
          </NavLink>
          <NavLink to="/commissions" style={linkStyle} onClick={() => setMenuOpen(false)}>
            Commissions
          </NavLink>
          <NavLink to="/saved" style={linkStyle} onClick={() => setMenuOpen(false)}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
              <Bookmark size={14} /> Saved ({savedCount})
            </span>
          </NavLink>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          style={{
            display: "none",
            background: "transparent",
            border: "1px solid var(--hairline)",
            borderRadius: "8px",
            padding: "0.4rem",
            cursor: "pointer",
          }}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>
  );
}
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer
      style={{
        marginTop: "4rem",
        borderTop: "1px solid var(--hairline)",
        background: "var(--paper-elevated)",
      }}
    >
      <div
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          padding: "2rem 1.5rem",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontSize: "0.86rem",
          color: "var(--ink-muted)",
        }}
      >
        <p>© {new Date().getFullYear()} Kaarthaveerya Studio • Independent Art & Narrative Publishing</p>
        <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
          <Link to="/comics" style={{ color: "var(--ink)", textDecoration: "none" }}>
            Comics
          </Link>
          <Link to="/storybooks" style={{ color: "var(--ink)", textDecoration: "none" }}>
            Storybooks
          </Link>
          <Link to="/artworks" style={{ color: "var(--ink)", textDecoration: "none" }}>
            Artworks
          </Link>
          <Link to="/commissions" style={{ color: "var(--ink)", textDecoration: "none" }}>
            Commissions
          </Link>
        </div>
      </div>
    </footer>
  );
}
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ReleaseCard } from "../components/ReleaseCard";
import { RELEASES } from "../data/releases";

export function Home({ isSaved, onToggleSave }) {
  return (
    <main className="studio-shell">
      <section
        style={{
          padding: "3rem 0 3.5rem",
          borderBottom: "1px solid var(--hairline)",
          marginBottom: "3rem",
        }}
      >
        <p
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--vermilion)",
            marginBottom: "0.75rem",
          }}
        >
          Kaarthaveerya Studio • Independent Publishing
        </p>
        <h1
          style={{
            fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
            lineHeight: 1.1,
            maxWidth: "720px",
            marginBottom: "1rem",
          }}
        >
          Comics, illustrated storybooks, and archival ink prints.
        </h1>
        <p
          style={{
            color: "var(--ink-muted)",
            maxWidth: "560px",
            marginBottom: "1.75rem",
            fontSize: "1.05rem",
          }}
        >
          Original narrative worlds, limited-edition folios, and commissioned
          visual storytelling crafted on warm archival stock.
        </p>
        <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
          <Link to="/comics" className="seal-btn" style={{ textDecoration: "none" }}>
            Explore Comics <ArrowRight size={16} />
          </Link>
          <Link
            to="/commissions"
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "0.65rem 1.15rem",
              borderRadius: "999px",
              border: "1px solid var(--hairline)",
              color: "var(--ink)",
              textDecoration: "none",
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "0.88rem",
              fontWeight: 600,
            }}
          >
            Commission the Studio
          </Link>
        </div>
      </section>

      <section>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: "1.5rem",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <h2 style={{ fontSize: "1.65rem" }}>Featured Releases</h2>
          <Link
            to="/artworks"
            style={{
              color: "var(--vermilion)",
              textDecoration: "none",
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "0.88rem",
              fontWeight: 600,
            }}
          >
            View all works →
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {RELEASES.map((release) => (
            <ReleaseCard
              key={release.slug}
              release={release}
              saved={isSaved(release.slug)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
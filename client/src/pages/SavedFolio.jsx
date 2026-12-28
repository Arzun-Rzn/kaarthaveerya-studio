import { Link } from "react-router-dom";
import { ReleaseCard } from "../components/ReleaseCard";
import { RELEASES } from "../data/releases";

export function SavedFolio({ savedSlugs, isSaved, onToggleSave }) {
  const savedItems = savedSlugs
    .map((slug) => RELEASES.find((item) => item.slug === slug))
    .filter(Boolean);

  return (
    <main className="studio-shell">
      <h1 style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>Saved Folio</h1>
      <p style={{ color: "var(--ink-muted)", marginBottom: "2rem" }}>
        Your reading and print shortlist saved locally in this browser.
      </p>

      {savedItems.length === 0 ? (
        <div className="folio-card" style={{ textAlign: "center", padding: "3rem 1.5rem" }}>
          <h2 style={{ marginBottom: "0.5rem" }}>No saved items yet</h2>
          <p style={{ color: "var(--ink-muted)", marginBottom: "1.25rem" }}>
            Click Save on any comic, storybook, or print to build your folio.
          </p>
          <Link to="/" className="seal-btn" style={{ textDecoration: "none" }}>
            Browse Releases
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {savedItems.map((release) => (
            <ReleaseCard
              key={release.slug}
              release={release}
              saved={isSaved(release.slug)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      )}
    </main>
  );
}
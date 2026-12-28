import { ReleaseCard } from "../components/ReleaseCard";
import { RELEASES } from "../data/releases";

export function Artworks({ isSaved, onToggleSave }) {
  const artworks = RELEASES.filter((item) => item.category === "artworks");

  return (
    <main className="studio-shell">
      <h1 style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>
        Artworks & Prints
      </h1>
      <p style={{ color: "var(--ink-muted)", marginBottom: "2rem" }}>
        Signed archival cotton-rag prints, ink studies, and original plates.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {artworks.map((release) => (
          <ReleaseCard
            key={release.slug}
            release={release}
            saved={isSaved(release.slug)}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </main>
  );
}
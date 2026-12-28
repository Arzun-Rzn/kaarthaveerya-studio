import { ReleaseCard } from "../components/ReleaseCard";
import { RELEASES } from "../data/releases";

export function Storybooks({ isSaved, onToggleSave }) {
  const books = RELEASES.filter((item) => item.category === "storybooks");

  return (
    <main className="studio-shell">
      <h1 style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>Storybooks</h1>
      <p style={{ color: "var(--ink-muted)", marginBottom: "2rem" }}>
        Illustrated hardcovers, folktale adaptations, and visual anthologies.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {books.map((release) => (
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
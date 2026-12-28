import { ReleaseCard } from "../components/ReleaseCard";
import { RELEASES } from "../data/releases";

export function Comics({ isSaved, onToggleSave }) {
  const comics = RELEASES.filter((item) => item.category === "comics");

  return (
    <main className="studio-shell">
      <h1 style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>Comics</h1>
      <p style={{ color: "var(--ink-muted)", marginBottom: "2rem" }}>
        Serialized issues, collected arcs, and print + digital editions.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {comics.map((release) => (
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
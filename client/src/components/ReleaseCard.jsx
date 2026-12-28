import { Link } from "react-router-dom";
import { Bookmark, BookmarkCheck } from "lucide-react";

export function ReleaseCard({ release, saved, onToggleSave }) {
  return (
    <article className="folio-card" style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
      <Link to={`/releases/${release.slug}`} style={{ display: "block", overflow: "hidden", borderRadius: "10px" }}>
        <img
          src={release.coverUrl}
          alt={release.title}
          style={{
            width: "100%",
            aspectRatio: "4 / 5",
            objectFit: "cover",
            display: "block",
          }}
        />
      </Link>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem", flex: 1 }}>
        <span
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: "0.74rem",
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "var(--brass)",
          }}
        >
          {release.editionTag}
        </span>

        <h3 style={{ fontSize: "1.2rem", lineHeight: 1.25 }}>
          <Link to={`/releases/${release.slug}`} style={{ color: "var(--ink)", textDecoration: "none" }}>
            {release.title}
          </Link>
        </h3>

        <p style={{ color: "var(--ink-muted)", fontSize: "0.92rem", flex: 1 }}>
          {release.summary}
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            marginTop: "0.5rem",
            paddingTop: "0.75rem",
            borderTop: "1px solid var(--hairline)",
          }}
        >
          <span
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 700,
              fontSize: "0.98rem",
            }}
          >
            ₹{release.priceInr.toLocaleString("en-IN")}
          </span>

          <button
            type="button"
            className="seal-btn"
            onClick={() => onToggleSave(release.slug)}
          >
            {saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </article>
  );
}
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Bookmark, BookmarkCheck } from "lucide-react";
import { RELEASES } from "../data/releases";

export function ReleaseDetail({ isSaved, onToggleSave }) {
  const { slug } = useParams();
  const release = RELEASES.find((item) => item.slug === slug);

  if (!release) {
    return (
      <main className="studio-shell">
        <h1>Release not found</h1>
        <p style={{ color: "var(--ink-muted)", margin: "0.5rem 0 1.5rem" }}>
          This edition may have moved or the link is incorrect.
        </p>
        <Link to="/" className="seal-btn" style={{ textDecoration: "none" }}>
          <ArrowLeft size={15} /> Back to Home
        </Link>
      </main>
    );
  }

  const saved = isSaved(release.slug);

  return (
    <main className="studio-shell">
      <Link
        to="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
          color: "var(--ink-muted)",
          textDecoration: "none",
          marginBottom: "1.5rem",
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontSize: "0.88rem",
        }}
      >
        <ArrowLeft size={15} /> Back to Catalog
      </Link>

      <div
        className="folio-card"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "2rem",
          alignItems: "start",
          padding: "2rem",
        }}
      >
        <img
          src={release.coverUrl}
          alt={release.title}
          style={{
            width: "100%",
            aspectRatio: "4 / 5",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
          <span
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "0.76rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--brass)",
            }}
          >
            {release.editionTag}
          </span>
          <h1 style={{ fontSize: "2.1rem", lineHeight: 1.15 }}>{release.title}</h1>
          <p style={{ color: "var(--ink-muted)", fontSize: "1.02rem" }}>
            {release.summary}
          </p>
          <p
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "0.9rem",
              color: "var(--ink-muted)",
            }}
          >
            <strong style={{ color: "var(--ink)" }}>Format:</strong>{" "}
            {release.format}
          </p>
          <p
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "1.35rem",
              fontWeight: 700,
            }}
          >
            ₹{release.priceInr.toLocaleString("en-IN")}
          </p>

          <div>
            <button
              type="button"
              className="seal-btn"
              onClick={() => onToggleSave(release.slug)}
            >
              {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
              {saved ? "Saved in Folio" : "Save to Folio"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
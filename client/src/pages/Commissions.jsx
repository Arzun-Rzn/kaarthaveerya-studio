import { useState } from "react";

export function Commissions() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="studio-shell" style={{ maxWidth: "720px" }}>
      <h1 style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>
        Commissions & Licensing
      </h1>
      <p style={{ color: "var(--ink-muted)", marginBottom: "2rem" }}>
        Available for book covers, graphic novel sequences, character design,
        and editorial illustrations.
      </p>

      {submitted ? (
        <div className="folio-card">
          <h2 style={{ marginBottom: "0.4rem" }}>Inquiry received</h2>
          <p style={{ color: "var(--ink-muted)" }}>
            Thanks for reaching out. We will follow up with availability and a
            project estimate shortly.
          </p>
        </div>
      ) : (
        <form
          className="folio-card"
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontFamily: "system-ui, sans-serif", fontSize: "0.88rem" }}>
            Your Name
            <input
              required
              type="text"
              placeholder="Aarav Nair"
              style={{
                padding: "0.65rem 0.85rem",
                borderRadius: "8px",
                border: "1px solid var(--hairline)",
                background: "var(--paper)",
              }}
            />
          </label>

          <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontFamily: "system-ui, sans-serif", fontSize: "0.88rem" }}>
            Email
            <input
              required
              type="email"
              placeholder="you@example.com"
              style={{
                padding: "0.65rem 0.85rem",
                borderRadius: "8px",
                border: "1px solid var(--hairline)",
                background: "var(--paper)",
              }}
            />
          </label>

          <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontFamily: "system-ui, sans-serif", fontSize: "0.88rem" }}>
            Project Brief
            <textarea
              required
              rows="4"
              placeholder="Tell us about your story, format, and timeline..."
              style={{
                padding: "0.65rem 0.85rem",
                borderRadius: "8px",
                border: "1px solid var(--hairline)",
                background: "var(--paper)",
                resize: "vertical",
              }}
            />
          </label>

          <div>
            <button type="submit" className="seal-btn">
              Send Commission Inquiry
            </button>
          </div>
        </form>
      )}
    </main>
  );
}
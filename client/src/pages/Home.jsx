import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Brush, Layers, Sparkles } from "lucide-react";
import { ReleaseCard } from "../components/ReleaseCard";
import { RELEASES } from "../data/releases";

const PILLARS = [
  {
    icon: BookOpen,
    title: "Serialized Comics",
    desc: "Hand-lettered issues and collected graphic arcs rooted in historical fiction and folklore.",
  },
  {
    icon: Sparkles,
    title: "Illustrated Storybooks",
    desc: "Heirloom hardcovers with full-bleed gouache and ink spreads printed on warm uncoated stock.",
  },
  {
    icon: Layers,
    title: "Archival Art Prints",
    desc: "Numbered, signed cotton-rag editions of character studies, temple silhouettes, and ink plates.",
  },
  {
    icon: Brush,
    title: "Bespoke Commissions",
    desc: "Original cover illustrations, worldbuilding concept sheets, and narrative sequences for publishers.",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Script & Visual Research",
    desc: "Every release begins with archival references, architectural silhouettes, and tightly paced storyboards.",
  },
  {
    num: "02",
    title: "Ink & Tonal Studies",
    desc: "Panels are drafted in bold ink lines and tested with warm ochre, vermilion, and charcoal washes.",
  },
  {
    num: "03",
    title: "Lettering & Press Proofing",
    desc: "Hand-balanced typography and color proofs ensure crisp readability on physical cotton-rag paper.",
  },
  {
    num: "04",
    title: "Signed Edition Release",
    desc: "Limited runs are stamped with the studio seal, packaged flat, and shipped alongside digital folios.",
  },
];

const QUOTES = [
  {
    text: "The linework feels alive on the page—like holding an antique copperplate folio reimagined as a modern comic.",
    author: "Raghavendra M.",
    role: "Print Collector, Hyderabad",
  },
  {
    text: "Kaarthaveerya Studio treats illustrated storytelling with rare patience. Every spread rewards a second look.",
    author: "Ananya Krishnan",
    role: "Independent Bookseller, Chennai",
  },
  {
    text: "Our commissioned cover art captured the exact atmosphere of the manuscript on the very first pencil pass.",
    author: "Siddharth Rao",
    role: "Fiction Author, Bengaluru",
  },
];

export function Home({ isSaved, onToggleSave }) {
  const featuredSpotlight = RELEASES[0];

  return (
    <main className="studio-shell">
      {/* 1. Split Editorial Hero */}
      <section className="home-hero">
        <div>
          <span className="hero-eyebrow">
            Kaarthaveerya Studio • Est. Independent Press
          </span>
          <h1 className="hero-title">
            Comics, illustrated storybooks, and archival ink prints.
          </h1>
          <p
            style={{
              color: "var(--ink-muted)",
              maxWidth: "540px",
              marginBottom: "1.85rem",
              fontSize: "1.08rem",
            }}
          >
            Original narrative worlds, limited-edition folios, and bespoke
            visual storytelling crafted with traditional ink sensibilities and
            modern print craft.
          </p>

          <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
            <Link
              to="/comics"
              className="seal-btn"
              style={{ textDecoration: "none" }}
            >
              Explore Comics <ArrowRight size={16} />
            </Link>
            <Link to="/commissions" className="outline-btn">
              Commission the Studio
            </Link>
          </div>

          <div
            style={{
              display: "flex",
              gap: "2rem",
              flexWrap: "wrap",
              marginTop: "2.5rem",
              paddingTop: "1.5rem",
              borderTop: "1px solid var(--hairline)",
              fontFamily: "system-ui, -apple-system, sans-serif",
            }}
          >
            <div className="hero-stats">
              <div>
                <strong style={{ fontSize: "1.35rem", display: "block" }}>12+</strong>
                <span style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>
                  Published Editions
                </span>
              </div>
              <div>
                <strong style={{ fontSize: "1.35rem", display: "block" }}>300 GSM</strong>
                <span style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>
                  Archival Cotton Stock
                </span>
              </div>
              <div>
                <strong style={{ fontSize: "1.35rem", display: "block" }}>Signed / 50</strong>
                <span style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>
                  Numbered Print Runs
                </span>
              </div>
            </div>
            <div>
              <strong style={{ fontSize: "1.35rem", display: "block" }}>
                Signed / 50
              </strong>
              <span style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>
                Numbered Print Runs
              </span>
            </div>
          </div>
        </div>

        <div className="hero-frame">
          <img
            src={featuredSpotlight?.coverUrl}
            alt={featuredSpotlight?.title || "Featured Studio Edition"}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "0.85rem 0.35rem 0.2rem",
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "0.84rem",
            }}
          >
            <strong>{featuredSpotlight?.title}</strong>
            <span style={{ color: "var(--vermilion)", fontWeight: 600 }}>
              {featuredSpotlight?.editionTag}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Four Pillars of Craft */}
      <section className="home-section">
        <div className="section-header">
          <div>
            <span className="section-kicker">What We Make</span>
            <h2 style={{ fontSize: "1.85rem" }}>Four Disciplines of the Studio</h2>
          </div>
        </div>

        <div className="pillars-grid">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="pillar-card">
                <Icon
                  size={22}
                  color="var(--vermilion)"
                  style={{ marginBottom: "0.85rem" }}
                />
                <h3 style={{ fontSize: "1.15rem", marginBottom: "0.4rem" }}>
                  {pillar.title}
                </h3>
                <p style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Releases Grid */}
      <section className="home-section">
        <div className="section-header">
          <div>
            <span className="section-kicker">Current Catalog</span>
            <h2 style={{ fontSize: "1.85rem" }}>Featured Releases</h2>
          </div>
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
            Browse full gallery →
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

      {/* 4. Featured Monograph Spotlight */}
      {featuredSpotlight && (
        <section className="home-section">
          <div className="spotlight-band">
            <img
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80"
              alt="Studio print desk and illustration study"
            />
            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              <span className="section-kicker">Editor's Spotlight</span>
              <h2 style={{ fontSize: "1.9rem", lineHeight: 1.18 }}>
                {featuredSpotlight.title}
              </h2>
              <p style={{ color: "var(--ink-muted)", fontSize: "1rem" }}>
                {featuredSpotlight.summary} Printed in small batches with
                smudge-resistant ink and bundled with a high-resolution digital
                reader copy.
              </p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "0.35rem" }}>
                <Link
                  to={`/releases/${featuredSpotlight.slug}`}
                  className="seal-btn"
                  style={{ textDecoration: "none" }}
                >
                  Inspect Edition <ArrowRight size={15} />
                </Link>
                <Link to="/storybooks" className="outline-btn">
                  View Storybooks
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. Studio Process Timeline */}
      <section className="home-section">
        <div className="section-header">
          <div>
            <span className="section-kicker">From Sketch to Press</span>
            <h2 style={{ fontSize: "1.85rem" }}>How Every Edition Is Made</h2>
          </div>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((step) => (
            <div key={step.num} className="process-step">
              <span className="process-num">STEP {step.num}</span>
              <h3 style={{ fontSize: "1.15rem", marginBottom: "0.4rem" }}>
                {step.title}
              </h3>
              <p style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Collector & Reader Notes */}
      <section className="home-section" style={{ borderBottom: "none" }}>
        <div className="section-header">
          <div>
            <span className="section-kicker">Reader & Collector Notes</span>
            <h2 style={{ fontSize: "1.85rem" }}>Voices from the Shelf</h2>
          </div>
        </div>

        <div className="quotes-grid">
          {QUOTES.map((q) => (
            <blockquote key={q.author} className="quote-card">
              <p style={{ fontSize: "1rem", fontStyle: "italic" }}>“{q.text}”</p>
              <footer
                style={{
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "0.84rem",
                }}
              >
                <strong style={{ display: "block" }}>{q.author}</strong>
                <span style={{ color: "var(--ink-muted)" }}>{q.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 7. Closing Commission CTA Banner */}
      <section className="cta-banner">
        <div style={{ maxWidth: "560px" }}>
          <span
            className="section-kicker"
            style={{ color: "#e5c17d", marginBottom: "0.4rem" }}
          >
            Now Booking Q1 Commissions
          </span>
          <h2 style={{ fontSize: "1.95rem", lineHeight: 1.18, marginBottom: "0.5rem" }}>
            Have a story, book cover, or visual world in mind?
          </h2>
          <p style={{ color: "rgba(246, 241, 231, 0.78)", fontSize: "0.96rem" }}>
            Partner with Kaarthaveerya Studio for illustrated covers, sequential
            comic pages, and custom archival artwork.
          </p>
        </div>

        <Link
          to="/commissions"
          className="seal-btn"
          style={{ textDecoration: "none" }}
        >
          Start a Commission <ArrowRight size={16} />
        </Link>
      </section>
    </main>
  );
}
import { useState } from "react";
import { theme } from "../constants/theme";
import useInView from "../hooks/useInView";
import portfolioItems from "../data/portfolioItems";

// ── Card ─────────────────────────────────────────────────────────────────────
function PortfolioCard({ item, onClick }) {
  return (
    <div
      className="card-hover"
      onClick={() => onClick(item)}
      style={{ position: "relative", aspectRatio: "4/5", background: theme.warm }}
    >
      <img src={item.thumbnail} alt={item.title} className="card-img" loading="lazy" />
      <div className="card-overlay">
        <div>
          <span style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.6rem",
            letterSpacing: "0.12em", textTransform: "uppercase",
            color: "rgba(247,244,239,0.65)", display: "block", marginBottom: "0.25rem",
          }}>
            {item.category}
          </span>
          <h3 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.2rem", fontWeight: 400, color: "#fff", lineHeight: 1.2,
          }}>
            {item.title}
          </h3>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.6rem" }}>
            <div style={{
              width: 24, height: 24, borderRadius: "50%",
              border: "1.5px solid rgba(255,255,255,0.7)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="7" height="9" viewBox="0 0 8 10" fill="none">
                <path d="M1 1l6 4-6 4V1z" fill="#fff" />
              </svg>
            </div>
            <span style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem",
              letterSpacing: "0.1em", color: "rgba(255,255,255,0.8)", textTransform: "uppercase",
            }}>
              Assistir
            </span>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", top: "0.75rem", left: "0.75rem" }}>
        <span className="tag" style={{ background: "rgba(247,244,239,0.92)" }}>{item.tag}</span>
      </div>
    </div>
  );
}

// ── Modal ─────────────────────────────────────────────────────────────────────
function VideoModal({ item, onClose }) {
  const isYouTube = item.videoUrl.includes("youtube.com");
  const embedUrl  = isYouTube ? `${item.videoUrl}?autoplay=1&rel=0` : item.videoUrl;

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ maxWidth: "820px" }}>

        {/* Video */}
        <div className="modal-video" style={{ position: "relative", background: "#0a0a0a", aspectRatio: "16/9" }}>
          <iframe
            src={embedUrl}
            title={item.title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            style={{ width: "100%", height: "100%", display: "block", border: "none" }}
          />
        </div>

        {/* Info */}
        <div className="modal-info" style={{ padding: "1.25rem 1.5rem 1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <p style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "0.68rem",
                letterSpacing: "0.15em", textTransform: "uppercase",
                color: theme.accent, marginBottom: "0.3rem",
              }}>
                {item.category}
              </p>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.5rem", fontWeight: 400, color: theme.ink, lineHeight: 1.2,
              }}>
                {item.title}
              </h3>
              <p style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem",
                color: theme.muted, marginTop: "0.4rem", lineHeight: 1.7, fontWeight: 300,
              }}>
                {item.description}
              </p>
            </div>
            <button
              onClick={onClose}
              style={{
                background: "none", border: `1px solid ${theme.border}`,
                width: 36, height: 36, cursor: "pointer", flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: theme.ink, fontSize: "1.1rem", marginLeft: "1rem",
                transition: "all 0.2s", borderRadius: "2px",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = theme.ink; e.currentTarget.style.color = theme.cream; }}
              onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = theme.ink; }}
            >
              ×
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [ref, inView] = useInView();
  const [modal, setModal] = useState(null);

  return (
    <section id="portfolio" style={{ padding: "4rem 2rem", background: theme.warm }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Heading */}
        <div ref={ref} className={`fade-up ${inView ? "visible" : ""}`} style={{ marginBottom: "3.5rem" }}>
          <p className="section-label">Portfólio</p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, lineHeight: 1.2,
          }}>
            Histórias em <em style={{ color: theme.accent }}>movimento</em>
          </h2>
        </div>

        {/* Grid — 2 cols on mobile, 3 on tablet, 4 on desktop */}
        <style>{`
          #portfolio-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.85rem; }
          @media (min-width: 640px)  { #portfolio-grid { grid-template-columns: repeat(3, 1fr); } }
          @media (min-width: 1024px) { #portfolio-grid { grid-template-columns: repeat(5, 1fr); } }
        `}</style>
        <div id="portfolio-grid">
          {portfolioItems.map((item, i) => (
            <div
              key={item.id}
              className={`fade-up ${inView ? "visible" : ""}`}
              style={{ transitionDelay: `${(i % 4) * 0.07}s` }}
            >
              <PortfolioCard item={item} onClick={setModal} />
            </div>
          ))}
        </div>
      </div>

      {modal && <VideoModal item={modal} onClose={() => setModal(null)} />}
    </section>
  );
}

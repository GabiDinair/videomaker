import { theme } from "../constants/theme";

export default function Hero() {
  const scrollToPortfolio = () =>
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <style>{`
        #hero { min-height: 100vh; display: flex; position: relative; }
        #hero-text {
          flex: 0 0 55%;
          display: flex; flex-direction: column; justify-content: center;
          padding: 7rem 4rem 5rem 5vw;
        }
        #hero-photo {
          flex: 0 0 45%;
          position: relative; overflow: hidden;
        }
        #hero-photo img { width: 100%; height: 100%; object-fit: cover; object-position: center top; display: block; }
        @media (max-width: 768px) {
          #hero            { flex-direction: column; min-height: 100svh; }
          #hero-text       { flex: none; padding: 2.5rem 1.5rem 3rem; order: 2; }
          #hero-photo      { flex: none; height: 50svh; order: 1; }
          #hero-scroll-cue { display: none !important; }
        }
      `}</style>

      <section id="hero">

        {/* ── Left: text ──────────────────────────────── */}
        <div id="hero-text">
          <p className="section-label" style={{ marginBottom: "1.2rem" }}>Videomaker Mobile</p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2.4rem, 5vw, 4.8rem)",
            fontWeight: 300, lineHeight: 1.1,
            letterSpacing: "-0.01em", marginBottom: "1.6rem",
          }}>
            Criatividade que <br />
            <em style={{ fontStyle: "italic", color: theme.accent }}>atravessa o tempo.</em>
          </h1>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(0.88rem, 1.5vw, 1rem)",
            color: theme.muted, lineHeight: 1.9,
            fontWeight: 300, maxWidth: "380px",
            marginBottom: "2.8rem",
          }}>
            Com um olhar único, transformo histórias em emoções que podem ser revividas para sempre.
          </p>
          <button className="btn-primary" onClick={scrollToPortfolio}>
            Ver trabalhos
          </button>
        </div>

        {/* ── Right: photo ────────────────────────────── */}
        <div id="hero-photo">
          <img src="/gabi.jpeg" alt="Gabrielle — Videomaker" />
          {/* gradient to blend left edge with page background */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: `linear-gradient(to right, ${theme.cream} 0%, transparent 16%)`,
          }} />
        </div>

        {/* ── Scroll cue ──────────────────────────────── */}
        <div id="hero-scroll-cue" style={{
          position: "absolute", bottom: "2rem", left: "5vw",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem",
          opacity: 0.3,
        }}>
          <div style={{
            width: 1, height: 48,
            background: `linear-gradient(to bottom, transparent, ${theme.ink})`,
            animation: "scrollPulse 2s ease-in-out infinite",
          }} />
          <span style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.52rem", letterSpacing: "0.18em", textTransform: "uppercase",
          }}>scroll</span>
        </div>

      </section>
    </>
  );
}

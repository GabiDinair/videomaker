import { theme } from "../constants/theme";
import useInView from "../hooks/useInView";

export default function Sobre() {
  const [ref, inView] = useInView();

  return (
    <>
      <style>{`
        #sobre {
          display: flex;
          min-height: 80vh;
          background: ${theme.ink};
        }
        #sobre-photo {
          flex: 0 0 42%;
          position: relative;
          overflow: hidden;
        }
        #sobre-photo img {
          width: 100%; height: 100%;
          object-fit: cover; object-position: center top;
          display: block;
          filter: brightness(0.88);
        }
        #sobre-photo-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to right, transparent 60%, ${theme.ink} 100%);
          pointer-events: none;
        }
        #sobre-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 6rem 5vw 6rem 4rem;
        }

        @media (max-width: 768px) {
          #sobre              { flex-direction: column; min-height: auto; }
          #sobre-photo        { flex: none; height: 72vw; min-height: 260px; }
          #sobre-photo-overlay {
            background: linear-gradient(to bottom, transparent 72%, ${theme.ink} 100%) !important;
          }
          #sobre-content      { padding: 2rem 1.5rem 4rem; }
        }
      `}</style>

      <section id="sobre">

        {/* ── Photo ───────────────────────────────────── */}
        <div id="sobre-photo">
          <img src="/sobre.jpeg" alt="Gabriella Dinair" />
          <div id="sobre-photo-overlay" />
        </div>

        {/* ── Content ─────────────────────────────────── */}
        <div id="sobre-content" ref={ref} className={`fade-up ${inView ? "visible" : ""}`}>

          <p className="section-label" style={{ color: "rgba(247,244,239,0.4)", marginBottom: "1.5rem" }}>
            Sobre mim
          </p>

          <h2
            id="sobre-name"
            style={{
              fontSize: "clamp(2.8rem, 4vw, 4rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
              marginBottom: "2rem",
            }}
          >
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, color: theme.cream }}>
              Gabriella{" "}
            </span>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontStyle: "italic", color: theme.accent }}>
              Dinair.
            </span>
          </h2>

          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.92rem",
            color: "rgba(247,244,239,0.55)",
            lineHeight: 1.9,
            fontWeight: 300,
            maxWidth: "380px",
          }}>
            Videomaker mobile formada pelo Instituto Federal de Brasília. Desde 2018 no audiovisual — captando, editando e transformando momentos reais em histórias que ficam.
          </p>

        </div>
      </section>
    </>
  );
}

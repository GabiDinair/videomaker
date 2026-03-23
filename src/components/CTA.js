import { theme, WHATSAPP_URL } from "../constants/theme";
import useInView from "../hooks/useInView";

const INSTAGRAM_URL = "https://instagram.com/dinairfilms";

// Instagram icon SVG
function IconInstagram() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function CTA() {
  const [ref, inView] = useInView();

  return (
    <section id="contato" style={{ padding: "8rem 2rem", background: theme.ink, textAlign: "center" }}>
      <div ref={ref} className={`fade-up ${inView ? "visible" : ""}`}>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          fontWeight: 300, color: theme.cream,
          lineHeight: 1.15, marginBottom: "2.5rem",
        }}>
          Vamos contar{" "}
          <em style={{ color: theme.accent }}>a sua história?</em>
        </h2>

        {/* WhatsApp button */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
        >
          Entrar em contato
        </a>

        {/* Instagram link */}
        <div style={{ marginTop: "2rem" }}>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.75rem", letterSpacing: "0.14em",
              textTransform: "lowercase", color: "rgba(247,244,239,0.45)",
              textDecoration: "none",
              transition: "color 0.25s",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = theme.accentLight)}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(247,244,239,0.45)")}
          >
            <IconInstagram />
            <span translate="no" spellCheck={false}>dinairfilms</span>
          </a>
        </div>
      </div>
    </section>
  );
}

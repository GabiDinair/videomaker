import { theme } from "../constants/theme";

const NAV_LINKS = [
  ["sobre",     "Sobre"],
  ["servicos",  "Serviços"],
  ["portfolio", "Portfólio"],
  ["contato",   "Contato"],
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "1.1rem 2rem",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      background: "rgba(247,244,239,0.95)",
      backdropFilter: "blur(14px)",
    }}>
      <span
        translate="no"
        spellCheck={false}
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 300,
          fontSize: "0.7rem",
          letterSpacing: "0.38em",
          textTransform: "uppercase",
          color: theme.ink,
        }}
      >
        dinairfilms
      </span>

      <ul style={{
        display: "flex", gap: "2rem",
        listStyle: "none", margin: 0, padding: 0,
      }}>
        {NAV_LINKS.map(([id, label]) => (
          <li key={id}>
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.68rem", letterSpacing: "0.14em",
                textTransform: "uppercase", color: theme.muted,
                cursor: "pointer", transition: "color 0.25s",
              }}
              onClick={() => scrollTo(id)}
              onMouseEnter={e => (e.target.style.color = theme.ink)}
              onMouseLeave={e => (e.target.style.color = theme.muted)}
            >
              {label}
            </span>
          </li>
        ))}
      </ul>

      <style>{`
        @media (max-width: 480px) {
          nav { padding: 0.9rem 1.2rem !important; }
          nav ul { gap: 1.2rem !important; }
          nav ul span { font-size: 0.6rem !important; letter-spacing: 0.1em !important; }
        }
      `}</style>
    </nav>
  );
}

import { theme } from "../constants/theme";
import useInView from "../hooks/useInView";

const ITEMS = [
  {
    num: "01",
    title: "Atenção aos detalhes",
    desc: "Cada projeto é estudado com cuidado desde a concepção até a entrega.",
  },
  {
    num: "02",
    title: "Agilidade na entrega",
    desc: "Organização e eficiência para que você receba seu material no prazo.",
  },
  {
    num: "03",
    title: "Olhar sensível",
    desc: "Captação pensada para transmitir emoção genuína em cada frame.",
  },
];

export default function Diferencial() {
  const [ref, inView] = useInView();

  return (
    <section id="diferencial-section" style={{ padding: "6rem 2rem" }}>
      <style>{`
        @media (max-width: 768px) {
          #diferencial-section { padding: 3rem 1.5rem !important; }
          #diferencial-section .dif-label { margin-bottom: 1.5rem !important; }
          #diferencial-section .dif-row {
            grid-template-columns: 48px 1fr !important;
            gap: 1rem !important;
            padding: 1.2rem 0 !important;
          }
          #diferencial-section .dif-num  { font-size: 2rem !important; }
          #diferencial-section .dif-title { font-size: 1.1rem !important; }
          #diferencial-section .dif-desc  { font-size: 0.82rem !important; }
        }
      `}</style>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>

        <div
          ref={ref}
          className={`fade-up ${inView ? "visible" : ""}`}
          className={`fade-up dif-label ${inView ? "visible" : ""}`}
          style={{ marginBottom: "3.5rem" }}
        >
          <p className="section-label">Diferencial</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {ITEMS.map((item, i) => (
            <div
              key={i}
              className={`fade-up dif-row ${inView ? "visible" : ""}`}
              style={{
                transitionDelay: `${i * 0.12}s`,
                display: "grid",
                gridTemplateColumns: "80px 1fr",
                gap: "2rem",
                alignItems: "start",
                padding: "2rem 0",
                borderBottom: i < ITEMS.length - 1 ? `1px solid ${theme.border}` : "none",
              }}
            >
              {/* Number */}
              <span className="dif-num" style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "3rem",
                fontWeight: 300,
                color: theme.accentLight,
                lineHeight: 1,
                letterSpacing: "-0.02em",
                userSelect: "none",
              }}>
                {item.num}
              </span>

              {/* Content */}
              <div>
                <h3 className="dif-title" style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.4rem",
                  fontWeight: 400,
                  color: theme.ink,
                  marginBottom: "0.5rem",
                  lineHeight: 1.2,
                }}>
                  {item.title}
                </h3>
                <p className="dif-desc" style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.88rem",
                  color: theme.muted,
                  lineHeight: 1.8,
                  fontWeight: 300,
                  maxWidth: "520px",
                }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

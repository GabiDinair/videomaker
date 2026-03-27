import { theme } from "../constants/theme";
import useInView from "../hooks/useInView";

const services = [
  "Nascimentos",
  "Aniversários",
  "Eventos",
  "Campanhas Publicitárias",
  "Conteúdo para Redes Sociais",
];

export default function Servicos() {
  const [ref, inView] = useInView();

  return (
    <section id="servicos" style={{ padding: "5rem 2rem", background: theme.cream }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        <div ref={ref} className={`fade-up ${inView ? "visible" : ""}`} style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p className="section-label">Serviços</p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
            fontWeight: 300, lineHeight: 1.2,
          }}>
            Videomaker <em style={{ color: theme.accent }}>&amp; Storymaker Mobile</em>
          </h2>
        </div>

        <style>{`
          .servicos-grid {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 0.75rem 1.5rem;
          }
          .servico-pill {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            padding: 0.65rem 1.4rem;
            border: 1px solid ${theme.border};
            border-radius: 2px;
            transition: border-color 0.3s;
          }
          .servico-pill:hover { border-color: ${theme.accent}; }

          @media (max-width: 768px) {
            .servicos-grid {
              flex-direction: column;
              align-items: center;
              gap: 0.6rem;
            }
            .servico-pill { width: 100%; max-width: 280px; justify-content: center; }
          }
        `}</style>

        <div className={`servicos-grid fade-up ${inView ? "visible" : ""}`}>
          {services.map((label, i) => (
            <div key={i} className="servico-pill">
              <span style={{ color: theme.accent, fontSize: "0.55rem" }}>◆</span>
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.78rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: theme.muted,
                fontWeight: 300,
              }}>
                {label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

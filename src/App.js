import { useState, useEffect, useRef } from "react";

// ─── Paleta & tokens ────────────────────────────────────────────────────────
const theme = {
  cream: "#F7F4EF",
  warm: "#EDE9E1",
  ink: "#1A1614",
  muted: "#7A7068",
  accent: "#C4875A",
  accentLight: "#F0D9C8",
  border: "#E2DDD6",
};

// ─── Dados do portfólio ──────────────────────────────────────────────────────
const portfolioItems = [
  {
    id: 1,
    category: "Nascimento de Bebês",
    title: "Chegada ao Mundo",
    description: "O primeiro choro, o primeiro olhar. Momentos que definem uma família para sempre.",
    thumbnail: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=600&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tag: "Família",
  },
  {
    id: 2,
    category: "Aniversários",
    title: "Celebração Especial",
    description: "Risos, abraços e memórias eternas de uma festa inesquecível.",
    thumbnail: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tag: "Evento",
  },
  {
    id: 3,
    category: "Restaurante",
    title: "Arte na Gastronomia",
    description: "Conteúdo visual que desperta o apetite e encanta o paladar.",
    thumbnail: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tag: "Comercial",
  },
  {
    id: 4,
    category: "Noivado",
    title: "Sim, para Sempre",
    description: "A surpresa, as lágrimas, o amor. Uma proposta guardada em imagens.",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tag: "Romance",
  },
  {
    id: 5,
    category: "Família",
    title: "Laços Eternos",
    description: "Histórias contadas por quem mais importa — sua própria família.",
    thumbnail: "https://images.unsplash.com/photo-1511895426328-dc8714191011?w=600&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tag: "Família",
  },
  {
    id: 6,
    category: "Orquestra",
    title: "Sinfonia Visual",
    description: "A música encontra a imagem numa experiência sensorial única.",
    thumbnail: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tag: "Arte",
  },
  {
    id: 7,
    category: "Igreja",
    title: "Fé em Imagens",
    description: "Momentos de devoção e celebração espiritual eternizados.",
    thumbnail: "https://images.unsplash.com/photo-1438032005730-c779502df39b?w=600&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tag: "Religioso",
  },
  {
    id: 8,
    category: "Clube do Livro",
    title: "Palavras em Movimento",
    description: "A essência das histórias transformada em conteúdo audiovisual.",
    thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tag: "Cultural",
  },
  {
    id: 9,
    category: "Moda",
    title: "Estilo em Movimento",
    description: "Cada detalhe capturado com elegância e precisão visual.",
    thumbnail: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tag: "Comercial",
  },
  {
    id: 10,
    category: "Haras",
    title: "Liberdade e Beleza",
    description: "A majestade dos cavalos capturada com sensibilidade e técnica.",
    thumbnail: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=600&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tag: "Natureza",
  },
  {
    id: 11,
    category: "Evento de Psicologia",
    title: "Ciência e Conexão",
    description: "Conteúdo institucional que comunica com seriedade e humanidade.",
    thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tag: "Institucional",
  },
  {
    id: 12,
    category: "Livro",
    title: "Trailer Literário",
    description: "A identidade de uma obra revelada em segundos de pura emoção.",
    thumbnail: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tag: "Cultural",
  },
];

// ─── Hook: Intersection Observer ────────────────────────────────────────────
function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.15, ...options }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

// ─── Styles (inline CSS-in-JS object helper) ─────────────────────────────────
const css = {
  page: {
    fontFamily: "'Cormorant Garamond', 'Georgia', serif",
    background: theme.cream,
    color: theme.ink,
    minHeight: "100vh",
    overflowX: "hidden",
  },
  // nav
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    padding: "1.25rem 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "rgba(247,244,239,0.92)",
    backdropFilter: "blur(12px)",
    borderBottom: `1px solid ${theme.border}`,
  },
  navLogo: {
    fontSize: "1.1rem",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    fontWeight: 600,
    color: theme.ink,
    fontFamily: "'Cormorant Garamond', serif",
  },
  navLinks: {
    display: "flex",
    gap: "2rem",
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  navLink: {
    fontSize: "0.78rem",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: theme.muted,
    textDecoration: "none",
    fontFamily: "'DM Sans', sans-serif",
    cursor: "pointer",
    transition: "color 0.25s",
  },
};

// ─── GlobalStyles injected once ───────────────────────────────────────────────
function GlobalStyles() {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { background: ${theme.cream}; }

      .fade-up {
        opacity: 0;
        transform: translateY(32px);
        transition: opacity 0.75s cubic-bezier(.4,0,.2,1), transform 0.75s cubic-bezier(.4,0,.2,1);
      }
      .fade-up.visible { opacity: 1; transform: translateY(0); }

      .card-hover {
        transition: transform 0.4s cubic-bezier(.4,0,.2,1), box-shadow 0.4s cubic-bezier(.4,0,.2,1);
        cursor: pointer;
      }
      .card-hover:hover {
        transform: translateY(-6px) scale(1.015);
        box-shadow: 0 24px 56px rgba(26,22,20,0.13);
      }
      .card-hover:hover .card-overlay { opacity: 1; }
      .card-hover:hover .card-img { transform: scale(1.06); }

      .card-overlay {
        position: absolute; inset: 0;
        background: linear-gradient(to top, rgba(26,22,20,0.72) 0%, transparent 60%);
        opacity: 0;
        transition: opacity 0.4s ease;
        display: flex; align-items: flex-end; padding: 1.5rem;
      }
      .card-img {
        width: 100%; height: 100%; object-fit: cover;
        transition: transform 0.6s cubic-bezier(.4,0,.2,1);
      }

      .btn-primary {
        display: inline-block;
        padding: 0.9rem 2.4rem;
        background: ${theme.ink};
        color: ${theme.cream};
        border: none;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.8rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        cursor: pointer;
        text-decoration: none;
        transition: background 0.3s, transform 0.2s;
      }
      .btn-primary:hover { background: ${theme.accent}; transform: translateY(-1px); }

      .btn-outline {
        display: inline-block;
        padding: 0.85rem 2.2rem;
        background: transparent;
        color: ${theme.ink};
        border: 1px solid ${theme.ink};
        font-family: 'DM Sans', sans-serif;
        font-size: 0.8rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        cursor: pointer;
        text-decoration: none;
        transition: all 0.3s;
      }
      .btn-outline:hover { background: ${theme.ink}; color: ${theme.cream}; }

      .btn-whatsapp {
        display: inline-flex; align-items: center; gap: 0.6rem;
        padding: 1rem 2.4rem;
        background: #25D366;
        color: #fff;
        border: none;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.85rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        cursor: pointer;
        text-decoration: none;
        transition: background 0.3s, transform 0.2s;
        border-radius: 2px;
      }
      .btn-whatsapp:hover { background: #1ebe5d; transform: translateY(-2px); }

      /* modal */
      .modal-backdrop {
        position: fixed; inset: 0;
        background: rgba(26,22,20,0.88);
        backdrop-filter: blur(8px);
        z-index: 999;
        display: flex; align-items: center; justify-content: center;
        padding: 1.5rem;
        animation: fadeIn 0.3s ease;
      }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      .modal-box {
        background: ${theme.cream};
        max-width: 820px;
        width: 100%;
        animation: slideUp 0.4s cubic-bezier(.4,0,.2,1);
      }
      @keyframes slideUp { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:none; } }

      /* section divider */
      .divider {
        display: block;
        width: 48px; height: 1px;
        background: ${theme.accent};
        margin: 1.2rem 0 2rem;
      }

      /* tag pill */
      .tag {
        display: inline-block;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.65rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: ${theme.accent};
        border: 1px solid ${theme.accentLight};
        padding: 0.22rem 0.7rem;
        margin-bottom: 0.5rem;
      }

      /* section label */
      .section-label {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.7rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: ${theme.muted};
        margin-bottom: 0.75rem;
      }

      @media (max-width: 768px) {
        .nav-links-desktop { display: none !important; }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);
  return null;
}

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <nav style={css.nav}>
      <span style={css.navLogo}>VM · Studio</span>
      <ul style={css.navLinks} className="nav-links-desktop">
        {[["sobre", "Sobre"], ["portfolio", "Portfólio"], ["contato", "Contato"]].map(([id, label]) => (
          <li key={id}>
            <span style={css.navLink} onClick={() => scrollTo(id)}
              onMouseEnter={e => e.target.style.color = theme.ink}
              onMouseLeave={e => e.target.style.color = theme.muted}>
              {label}
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      padding: "0 2rem 5rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* background texture lines */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `repeating-linear-gradient(0deg, ${theme.border} 0px, ${theme.border} 1px, transparent 1px, transparent 80px)`,
        opacity: 0.5,
      }} />
      {/* big decorative letter */}
      <div style={{
        position: "absolute", top: "12%", right: "-2%",
        fontSize: "clamp(200px, 28vw, 380px)",
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 300,
        fontStyle: "italic",
        color: theme.border,
        lineHeight: 1,
        userSelect: "none",
        pointerEvents: "none",
      }}>V</div>

      <div style={{ position: "relative", maxWidth: "820px" }}>
        <p className="section-label" style={{ animationDelay: "0.2s" }}>Videomaker Mobile</p>
        <h1 style={{
          fontSize: "clamp(2.6rem, 7vw, 5.5rem)",
          fontWeight: 300,
          lineHeight: 1.12,
          letterSpacing: "-0.01em",
          marginBottom: "1.5rem",
          fontFamily: "'Cormorant Garamond', serif",
        }}>
          Cada momento <br />
          <em style={{ fontStyle: "italic", color: theme.accent }}>merece ser registrado</em> <br />
          com sensibilidade.
        </h1>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
          color: theme.muted,
          maxWidth: "500px",
          lineHeight: 1.75,
          marginBottom: "2.5rem",
          fontWeight: 300,
        }}>
          Com um olhar único, transformo histórias em emoções que podem ser revividas.
        </p>
        <button className="btn-primary" onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}>
          Ver trabalhos
        </button>
      </div>

      {/* bottom scroll cue */}
      <div style={{
        position: "absolute", bottom: "2.5rem", right: "2.5rem",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem",
        opacity: 0.45,
      }}>
        <div style={{
          width: 1, height: 60,
          background: `linear-gradient(to bottom, transparent, ${theme.ink})`,
          animation: "scrollPulse 2s ease-in-out infinite",
        }} />
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>scroll</span>
        <style>{`@keyframes scrollPulse { 0%,100%{opacity:.4;transform:scaleY(.8)} 50%{opacity:1;transform:scaleY(1)} }`}</style>
      </div>
    </section>
  );
}

// ─── Sobre ───────────────────────────────────────────────────────────────────
function Sobre() {
  const [ref, inView] = useInView();
  return (
    <section id="sobre" style={{
      padding: "7rem 2rem",
      maxWidth: "1100px",
      margin: "0 auto",
    }}>
      <div ref={ref} className={`fade-up ${inView ? "visible" : ""}`} style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "5rem",
        alignItems: "center",
      }}>
        {/* text */}
        <div>
          <p className="section-label">Sobre mim</p>
          <span className="divider" />
          <h2 style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 300,
            lineHeight: 1.2,
            marginBottom: "1.5rem",
            fontFamily: "'Cormorant Garamond', serif",
          }}>
            Um olhar que <br /><em style={{ color: theme.accent }}>transforma histórias</em>
          </h2>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "1rem",
            lineHeight: 1.9,
            color: theme.muted,
            fontWeight: 300,
          }}>
            Sou videomaker mobile formada em Técnico em Áudio e Vídeo pelo Instituto Federal de Brasília (IFB). Desde 2018, atuo no audiovisual desenvolvendo experiência prática em captação, edição e produção para diferentes formatos e plataformas.
          </p>
        </div>
        {/* photo placeholder */}
        <div style={{
          position: "relative",
          aspectRatio: "4/5",
          overflow: "hidden",
          background: theme.warm,
        }}>
          <img
            src="https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=600&q=80"
            alt="Videomaker"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {/* decorative frame */}
          <div style={{
            position: "absolute",
            top: "1rem", left: "1rem", right: "-1rem", bottom: "-1rem",
            border: `1px solid ${theme.border}`,
            pointerEvents: "none",
            zIndex: -1,
          }} />
          {/* accent tag */}
          <div style={{
            position: "absolute", bottom: "1.5rem", left: "-1.5rem",
            background: theme.cream,
            padding: "0.9rem 1.4rem",
            borderLeft: `3px solid ${theme.accent}`,
          }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", color: theme.muted }}>Desde</p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 600, color: theme.ink, lineHeight: 1 }}>2018</p>
          </div>
        </div>
      </div>

      {/* override grid on mobile */}
      <style>{`
        @media(max-width:768px){
          #sobre > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}

// ─── Portfolio Card ───────────────────────────────────────────────────────────
function PortfolioCard({ item, onClick }) {
  return (
    <div className="card-hover" onClick={() => onClick(item)} style={{
      position: "relative",
      aspectRatio: "4/5",
      overflow: "hidden",
      background: theme.warm,
    }}>
      <img src={item.thumbnail} alt={item.title} className="card-img" loading="lazy" />
      <div className="card-overlay">
        <div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(247,244,239,0.65)", display: "block", marginBottom: "0.3rem" }}>{item.category}</span>
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 400, color: "#fff", lineHeight: 1.2 }}>{item.title}</h3>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.75rem" }}>
            <div style={{ width: 24, height: 24, borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="8" height="10" viewBox="0 0 8 10" fill="none"><path d="M1 1l6 4-6 4V1z" fill="#fff"/></svg>
            </div>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.1em", color: "rgba(255,255,255,0.8)", textTransform: "uppercase" }}>Assistir</span>
          </div>
        </div>
      </div>
      {/* top tag */}
      <div style={{ position: "absolute", top: "1rem", left: "1rem" }}>
        <span className="tag" style={{ background: "rgba(247,244,239,0.9)" }}>{item.tag}</span>
      </div>
    </div>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────
function VideoModal({ item, onClose }) {
  const videoRef = useRef(null);
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        {/* video */}
        <div style={{ position: "relative", background: "#0a0a0a", aspectRatio: "16/9" }}>
          <video ref={videoRef} src={item.videoUrl} controls autoPlay style={{ width: "100%", height: "100%", display: "block" }} />
        </div>
        {/* info */}
        <div style={{ padding: "1.75rem 2rem 2rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: theme.accent, marginBottom: "0.4rem" }}>{item.category}</p>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", fontWeight: 400, color: theme.ink, lineHeight: 1.2 }}>{item.title}</h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: theme.muted, marginTop: "0.6rem", lineHeight: 1.7, fontWeight: 300 }}>{item.description}</p>
            </div>
            <button onClick={onClose} style={{
              background: "none", border: `1px solid ${theme.border}`,
              width: 40, height: 40, cursor: "pointer", flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: theme.ink, fontSize: "1.2rem", marginLeft: "1rem",
              transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = theme.ink; e.currentTarget.style.color = theme.cream; }}
              onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = theme.ink; }}
            >×</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Portfolio Section ────────────────────────────────────────────────────────
function Portfolio() {
  const [ref, inView] = useInView();
  const [modal, setModal] = useState(null);

  return (
    <section id="portfolio" style={{ padding: "7rem 2rem", background: theme.warm }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div ref={ref} className={`fade-up ${inView ? "visible" : ""}`} style={{ marginBottom: "3.5rem" }}>
          <p className="section-label">Portfólio</p>
          <span className="divider" />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, lineHeight: 1.2 }}>
            Histórias em <em style={{ color: theme.accent }}>movimento</em>
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "1.25rem",
        }}>
          {portfolioItems.map((item, i) => (
            <div key={item.id} className={`fade-up ${inView ? "visible" : ""}`} style={{ transitionDelay: `${(i % 4) * 0.08}s` }}>
              <PortfolioCard item={item} onClick={setModal} />
            </div>
          ))}
        </div>
      </div>

      {modal && <VideoModal item={modal} onClose={() => setModal(null)} />}
    </section>
  );
}

// ─── Diferencial ─────────────────────────────────────────────────────────────
function Diferencial() {
  const [ref, inView] = useInView();
  const items = [
    { icon: "◎", title: "Atenção aos detalhes", desc: "Cada projeto é estudado com cuidado desde a concepção até a entrega." },
    { icon: "◈", title: "Agilidade na entrega", desc: "Organização e eficiência para que você receba seu material no prazo." },
    { icon: "◇", title: "Olhar sensível", desc: "Captação pensada para transmitir emoção genuína em cada frame." },
  ];
  return (
    <section style={{ padding: "7rem 2rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={ref} className={`fade-up ${inView ? "visible" : ""}`}>
          <p className="section-label">Diferencial</p>
          <span className="divider" />
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)",
            fontWeight: 300,
            lineHeight: 1.45,
            maxWidth: "720px",
            marginBottom: "4rem",
          }}>
            "Estudo cada projeto com atenção, penso nos detalhes e entrego vídeos com agilidade. Meu diferencial está no cuidado com cada etapa e no compromisso com cada entrega."
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "2rem" }}>
          {items.map((it, i) => (
            <div key={i} className={`fade-up ${inView ? "visible" : ""}`} style={{
              transitionDelay: `${i * 0.12}s`,
              padding: "2rem",
              borderTop: `2px solid ${theme.border}`,
            }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", color: theme.accent, marginBottom: "1rem" }}>{it.icon}</div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 400, marginBottom: "0.75rem" }}>{it.title}</h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: theme.muted, lineHeight: 1.75, fontWeight: 300 }}>{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ─────────────────────────────────────────────────────────────────────
function CTA() {
  const [ref, inView] = useInView();
  return (
    <section style={{
      padding: "7rem 2rem",
      background: theme.ink,
      textAlign: "center",
    }}>
      <div ref={ref} className={`fade-up ${inView ? "visible" : ""}`}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(247,244,239,0.5)", marginBottom: "1.25rem" }}>Vamos começar</p>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          fontWeight: 300,
          color: theme.cream,
          lineHeight: 1.15,
          marginBottom: "2.5rem",
        }}>
          Vamos contar <br /><em style={{ color: theme.accent }}>sua história?</em>
        </h2>
        <a href="#contato" className="btn-outline" style={{ color: theme.cream, borderColor: "rgba(247,244,239,0.4)" }}
          onClick={(e) => { e.preventDefault(); document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" }); }}>
          Entrar em contato
        </a>
      </div>
    </section>
  );
}

// ─── Contato ─────────────────────────────────────────────────────────────────
function Contato() {
  const [ref, inView] = useInView();
  return (
    <section id="contato" style={{ padding: "7rem 2rem", background: theme.warm }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
        <div ref={ref} className={`fade-up ${inView ? "visible" : ""}`}>
          <p className="section-label">Contato</p>
          <span className="divider" />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, lineHeight: 1.2, marginBottom: "1.5rem" }}>
            Quer registrar <br /><em style={{ color: theme.accent }}>seu momento?</em>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", color: theme.muted, lineHeight: 1.8, fontWeight: 300, marginBottom: "2rem" }}>
            Ficarei feliz em conhecer a sua história e criar algo especial juntos. Me chame pelo WhatsApp ou pelas redes sociais.
          </p>
        </div>
        <div className={`fade-up ${inView ? "visible" : ""}`} style={{ transitionDelay: "0.15s", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <a href="https://wa.me/5561999999999" target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            WhatsApp
          </a>
          <a href="mailto:contato@vmstudio.com.br" style={{
            display: "flex", alignItems: "center", gap: "0.75rem",
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem",
            color: theme.muted, textDecoration: "none",
            padding: "1rem 1.25rem", border: `1px solid ${theme.border}`,
            transition: "all 0.3s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = theme.ink; e.currentTarget.style.color = theme.ink; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.color = theme.muted; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            contato@vmstudio.com.br
          </a>
          <a href="https://instagram.com/vmstudio" target="_blank" rel="noopener noreferrer" style={{
            display: "flex", alignItems: "center", gap: "0.75rem",
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem",
            color: theme.muted, textDecoration: "none",
            padding: "1rem 1.25rem", border: `1px solid ${theme.border}`,
            transition: "all 0.3s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = theme.ink; e.currentTarget.style.color = theme.ink; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.color = theme.muted; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            @vmstudio
          </a>
        </div>
      </div>
      <style>{`@media(max-width:768px){ #contato > div { grid-template-columns: 1fr !important; gap: 3rem !important; } }`}</style>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{
      background: theme.ink,
      padding: "2.5rem 2rem",
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "1rem",
    }}>
      <div>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: theme.cream, letterSpacing: "0.1em" }}>VM · Studio</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "rgba(247,244,239,0.4)", marginTop: "0.3rem", letterSpacing: "0.08em" }}>
          © {new Date().getFullYear()} · Todos os direitos reservados
        </p>
      </div>
      <a href="https://instagram.com/vmstudio" target="_blank" rel="noopener noreferrer" style={{
        display: "flex", alignItems: "center", gap: "0.5rem",
        fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem",
        letterSpacing: "0.12em", textTransform: "uppercase",
        color: "rgba(247,244,239,0.5)", textDecoration: "none",
        transition: "color 0.25s",
      }}
        onMouseEnter={e => e.currentTarget.style.color = theme.accentLight}
        onMouseLeave={e => e.currentTarget.style.color = "rgba(247,244,239,0.5)"}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
        @vmstudio
      </a>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <GlobalStyles />
      <div style={css.page}>
        <Navbar />
        <Hero />
        <Sobre />
        <Portfolio />
        <Diferencial />
        <CTA />
        <Contato />
        <Footer />
      </div>
    </>
  );
}
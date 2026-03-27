import { useEffect } from "react";
import { theme } from "../constants/theme";

export default function GlobalStyles() {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { background: ${theme.cream}; }

      /* ── Animations ─────────────────────────────── */
      .fade-up {
        opacity: 0;
        transform: translateY(24px);
        transition: opacity 0.7s cubic-bezier(.4,0,.2,1), transform 0.7s cubic-bezier(.4,0,.2,1);
      }
      .fade-up.visible { opacity: 1; transform: translateY(0); }

      @keyframes fadeIn  { from { opacity: 0; } to { opacity: 1; } }
      @keyframes scrollPulse {
        0%, 100% { opacity: .4; transform: scaleY(.8); }
        50%       { opacity: 1;  transform: scaleY(1);  }
      }

      /* ── Portfolio cards ────────────────────────── */
      .card-hover {
        transition: transform 0.4s cubic-bezier(.4,0,.2,1), box-shadow 0.4s cubic-bezier(.4,0,.2,1);
        cursor: pointer;
        border-radius: 4px;
        overflow: hidden;
      }
      .card-hover:hover {
        transform: translateY(-6px) scale(1.012);
        box-shadow: 0 24px 56px rgba(26,22,20,0.14);
      }
      .card-hover:hover .card-overlay { opacity: 1; }
      .card-hover:hover .card-img     { transform: scale(1.06); }

      .card-overlay {
        position: absolute; inset: 0;
        background: linear-gradient(to top, rgba(26,22,20,0.78) 0%, transparent 55%);
        opacity: 0;
        transition: opacity 0.4s ease;
        display: flex; align-items: flex-end; padding: 1rem;
      }
      .card-img {
        width: 100%; height: 100%; object-fit: cover;
        transition: transform 0.6s cubic-bezier(.4,0,.2,1), filter 0.4s ease;
        filter: brightness(0.78) saturate(0.65);
      }
      .card-hover:hover .card-img {
        filter: brightness(0.65) saturate(0.5);
      }

      /* ── Buttons ────────────────────────────────── */
      .btn-primary {
        display: inline-block;
        padding: 0.85rem 2.2rem;
        background: ${theme.ink};
        color: ${theme.cream};
        border: none;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.78rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        cursor: pointer;
        text-decoration: none;
        border-radius: 2px;
        transition: background 0.3s, transform 0.25s, letter-spacing 0.3s;
      }
      .btn-primary:hover {
        background: ${theme.accent};
        transform: translateY(-2px);
        letter-spacing: 0.18em;
      }

      .btn-outline {
        display: inline-block;
        padding: 0.85rem 2.2rem;
        background: transparent;
        color: ${theme.cream};
        border: 1px solid rgba(247,244,239,0.35);
        font-family: 'DM Sans', sans-serif;
        font-size: 0.78rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        cursor: pointer;
        text-decoration: none;
        border-radius: 2px;
        transition: all 0.3s;
      }
      .btn-outline:hover {
        background: ${theme.accent};
        border-color: ${theme.accent};
        transform: translateY(-2px);
        letter-spacing: 0.18em;
      }

      /* ── Tags & Labels ──────────────────────────── */
      .tag {
        display: inline-block;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.6rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: ${theme.accent};
        border: 1px solid ${theme.accentLight};
        padding: 0.18rem 0.6rem;
        margin-bottom: 0.4rem;
        border-radius: 2px;
      }
      .section-label {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.68rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: ${theme.muted};
        margin-bottom: 0.6rem;
      }

      /* ── Modal ──────────────────────────────────── */
      .modal-backdrop {
        position: fixed; inset: 0;
        background: rgba(26,22,20,0.9);
        backdrop-filter: blur(10px);
        z-index: 999;
        display: flex; align-items: center; justify-content: center;
        padding: 1.5rem;
        animation: fadeIn 0.3s ease;
      }
      .modal-box {
        background: ${theme.cream};
        max-width: 820px; width: 100%;
        border-radius: 6px; overflow: hidden;
        animation: slideUp 0.35s cubic-bezier(.4,0,.2,1);
      }
      @media (max-width: 768px) {
        .modal-backdrop {
          padding: 0;
          align-items: stretch;
        }
        .modal-box {
          width: 100%; max-width: 100%;
          border-radius: 0;
          height: 100dvh;
          display: flex; flex-direction: column;
          overflow: hidden;
        }
        .modal-video {
          flex: 1 1 auto;
          aspect-ratio: unset !important;
          height: 0;
        }
        .modal-video iframe {
          width: 100%; height: 100%;
        }
        .modal-info {
          flex-shrink: 0;
        }
      }
      @keyframes slideUp {
        from { opacity: 0; transform: translateY(36px); }
        to   { opacity: 1; transform: none; }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return null;
}

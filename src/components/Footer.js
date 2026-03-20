import { theme } from "../constants/theme";

export default function Footer() {
  return (
    <footer style={{
      background: theme.cream,
      padding: "1.25rem 2rem",
      textAlign: "center",
      borderTop: `1px solid ${theme.border}`,
    }}>
      <p style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "0.82rem",
        fontStyle: "italic",
        fontWeight: 300,
        color: theme.muted,
        letterSpacing: "0.08em",
      }}>
        Criatividade que atravessa o tempo
      </p>
    </footer>
  );
}

import { theme } from "./constants/theme";
import GlobalStyles from "./styles/GlobalStyles";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Sobre from "./components/Sobre";
import Portfolio from "./components/Portfolio";
import Diferencial from "./components/Diferencial";
import Servicos from "./components/Servicos";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <GlobalStyles />
      <div style={{
        fontFamily: "'Cormorant Garamond', 'Georgia', serif",
        background: theme.cream,
        color: theme.ink,
        minHeight: "100vh",
        overflowX: "hidden",
      }}>
        <Navbar />
        <Hero />
        <Sobre />
        <Servicos />
        <Portfolio />
        <Diferencial />
        <CTA />
        <Footer />
      </div>
    </>
  );
}

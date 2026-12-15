import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation, useOutlet } from "react-router-dom";
import AOS from "aos";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import ScrollProgress from "./ScrollProgress.jsx";
import MotionToggle from "./MotionToggle.jsx";
import useIsMobile from "../hooks/useIsMobile.js";
import useSpotlight from "../hooks/useSpotlight.js";
import { useMotionPreference } from "../context/MotionContext.jsx";

// Duração da saída da página antiga antes de trocar o conteúdo.
const EXIT_MS = 180;

export default function Layout() {
  const location = useLocation();
  const outlet = useOutlet();
  const isMobile = useIsMobile();
  const { reduced } = useMotionPreference();

  // Brilho que segue o ponteiro nos cards (desktop, com mouse).
  useSpotlight();

  // Rota exibida no <main>. Durante a transição ela ainda é a rota antiga,
  // enquanto o Header já reflete a nova.
  const [displayed, setDisplayed] = useState(() => ({
    pathname: location.pathname,
    element: outlet,
  }));
  const [leaving, setLeaving] = useState(false);

  const outletRef = useRef(outlet);
  outletRef.current = outlet;

  // No mobile (ou com animações reduzidas) a troca é imediata.
  const animate = !isMobile && !reduced;

  useEffect(() => {
    if (location.pathname !== displayed.pathname) {
      if (!animate) {
        setDisplayed({ pathname: location.pathname, element: outletRef.current });
        setLeaving(false);
        return;
      }

      setLeaving(true);
      const id = window.setTimeout(() => {
        setDisplayed({ pathname: location.pathname, element: outletRef.current });
        setLeaving(false);
      }, EXIT_MS);
      return () => window.clearTimeout(id);
    }

    // Mesma rota: mantém o conteúdo exibido em sincronia com o outlet atual
    // (ex.: quando a viewport alterna entre mobile e desktop).
    if (!leaving && displayed.element !== outlet) {
      setDisplayed({ pathname: location.pathname, element: outlet });
    }
  }, [location.pathname, outlet, animate, displayed.pathname, displayed.element, leaving]);

  // Animações de scroll (AOS)
  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
    });
  }, []);

  // Recoleta os elementos quando o conteúdo exibido troca de fato.
  useEffect(() => {
    AOS.refreshHard();
  }, [displayed.pathname]);

  // Ao navegar: volta ao topo ou rola até o bloco indicado no hash.
  useEffect(() => {
    if (location.pathname !== displayed.pathname) return;

    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }

    // Rolagem instantânea: o `html { scroll-behavior: smooth }` global
    // animaria a troca de rota do ponto antigo até o topo.
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    } catch {
      window.scrollTo(0, 0);
    }
    root.style.scrollBehavior = previous;
  }, [displayed.pathname, location.pathname, location.hash]);

  return (
    <>
      <Header />
      <main
        id="main-content"
        className={`main-content${leaving ? " is-leaving" : ""}`}
        key={displayed.pathname}
      >
        {displayed.element}
      </main>
      <Footer />
      <ScrollProgress />
      <MotionToggle />
    </>
  );
}

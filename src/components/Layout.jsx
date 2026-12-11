import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AOS from "aos";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import ScrollProgress from "./ScrollProgress.jsx";

export default function Layout() {
  const location = useLocation();

  // Animações de scroll (AOS)
  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
    });
  }, []);

  // Recoleta os elementos a cada troca de rota.
  useEffect(() => {
    AOS.refreshHard();
  }, [location.pathname]);

  // Ao navegar: volta ao topo ou rola até o bloco indicado no hash.
  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <>
      <Header />
      <main id="main-content" className="main-content" key={location.pathname}>
        <Outlet />
      </main>
      <Footer />
      <ScrollProgress />
    </>
  );
}

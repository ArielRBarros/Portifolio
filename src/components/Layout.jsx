import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import ScrollProgress from "./ScrollProgress.jsx";
import useReveal from "../hooks/useReveal.js";

export default function Layout() {
  const location = useLocation();

  useReveal(location.pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Header />
      {/* A key faz a animação de entrada (enter-up) tocar a cada troca de rota */}
      <main id="main-content" className="main-content" key={location.pathname}>
        <Outlet />
      </main>
      <Footer />
      <ScrollProgress />
    </>
  );
}

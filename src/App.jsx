import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import AboutMe from "./pages/AboutMe.jsx";
import Skills from "./pages/Skills.jsx";
import Projects from "./pages/Projects.jsx";
import Contact from "./pages/Contact.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";
import MobileHome from "./pages/MobileHome.jsx";
import useIsMobile from "./hooks/useIsMobile.js";

// No mobile as páginas principais vivem na página única ("/"), em blocos.
function MobileRedirect({ to, children }) {
  const isMobile = useIsMobile();
  return isMobile ? <Navigate to={to} replace /> : children;
}

export default function App() {
  const isMobile = useIsMobile();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={isMobile ? <MobileHome /> : <Home />} />
        <Route
          path="/sobre-mim"
          element={
            <MobileRedirect to="/#sobre-mim">
              <AboutMe />
            </MobileRedirect>
          }
        />
        <Route
          path="/skills"
          element={
            <MobileRedirect to="/#skills">
              <Skills />
            </MobileRedirect>
          }
        />
        <Route
          path="/projetos"
          element={
            <MobileRedirect to="/#projetos">
              <Projects />
            </MobileRedirect>
          }
        />
        <Route
          path="/contato"
          element={
            <MobileRedirect to="/#contato">
              <Contact />
            </MobileRedirect>
          }
        />
        <Route path="/privacidade" element={<Privacy />} />
        <Route path="/termos" element={<Terms />} />
        <Route path="*" element={isMobile ? <MobileHome /> : <Home />} />
      </Route>
    </Routes>
  );
}

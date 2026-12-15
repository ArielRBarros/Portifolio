import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import useIsMobile from "../hooks/useIsMobile.js";
import { useMotionPreference } from "../context/MotionContext.jsx";

const navClass = ({ isActive }) => (isActive ? "is-active" : undefined);

const navItems = [
  { id: "inicio", to: "/", label: "Inicio" },
  { id: "sobre-mim", to: "/sobre-mim", label: "Sobre mim" },
  { id: "skills", to: "/skills", label: "Skills" },
  { id: "projetos", to: "/projetos", label: "Projetos" },
  { id: "contato", to: "/contato", label: "Contato" },
];

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/9.nobody99/#",
    icon: "/assets/instagram.svg",
  },
  { label: "Discord", href: "https://discord.gg/qUtJZhCu", icon: "/assets/discord.header.svg" },
  { label: "GitHub", href: "https://github.com/ArielRBarros", icon: "/assets/github.svg" },
];

export default function Header() {
  const isMobile = useIsMobile();
  const { reduced } = useMotionPreference();
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("inicio");
  const [hidden, setHidden] = useState(false);

  const onMobileHome = isMobile && location.pathname === "/";

  // Scroll-spy: destaca no menu o bloco visível na página única.
  useEffect(() => {
    if (!onMobileHome) return;

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [onMobileHome]);

  useEffect(() => {
    if (isMobile && location.hash) setActiveSection(location.hash.slice(1));
  }, [isMobile, location.hash]);

  // Desktop: o menu recolhe ao descer e volta ao subir.
  useEffect(() => {
    if (isMobile || reduced) {
      setHidden(false);
      return;
    }

    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y > lastY && y > 160) setHidden(true);
        else if (y < lastY - 4) setHidden(false);
        lastY = y;
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isMobile, reduced]);

  // Cada navegação começa com o menu visível.
  useEffect(() => {
    setHidden(false);
  }, [location.pathname]);

  function handleSectionClick(event, id) {
    if (location.pathname !== "/") return; // deixa o Link navegar até a página única

    event.preventDefault();
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
    navigate(`/#${id}`, { replace: true });
  }

  return (
    <header id="menu-container" className={hidden ? "is-hidden" : undefined}>
      <div className="menu">
        <nav className="nav-links" aria-label="Navegação principal">
          <Link to="/" className="brand" aria-label="Ariel R. Barros - página inicial">
            <span className="brand-code">&lt;</span>ariel<span className="brand-code"> /&gt;</span>
          </Link>

          <div className="links">
            {navItems.map((item) =>
              isMobile ? (
                <Link
                  key={item.to}
                  to={`/#${item.id}`}
                  className={activeSection === item.id ? "is-active" : undefined}
                  onClick={(event) => handleSectionClick(event, item.id)}
                >
                  {item.label}
                </Link>
              ) : (
                <NavLink key={item.to} to={item.to} end={item.to === "/"} className={navClass}>
                  {item.label}
                </NavLink>
              )
            )}
          </div>

          <div className="social-links">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                <img src={social.icon} alt="" />
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}

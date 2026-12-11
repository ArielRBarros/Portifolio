import { Link, NavLink } from "react-router-dom";

const navClass = ({ isActive }) => (isActive ? "is-active" : undefined);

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
  return (
    <header id="menu-container">
      <div className="menu">
        <nav className="nav-links" aria-label="Navegação principal">
          <Link to="/" className="brand" aria-label="Ariel R. Barros - página inicial">
            <span className="brand-code">&lt;</span>ariel<span className="brand-code"> /&gt;</span>
          </Link>

          <div className="links">
            <NavLink to="/" end className={navClass}>
              Inicio
            </NavLink>
            <NavLink to="/sobre-mim" className={navClass}>
              Sobre mim
            </NavLink>
            <NavLink to="/skills" className={navClass}>
              Skills
            </NavLink>
            <NavLink to="/projetos" className={navClass}>
              Projetos
            </NavLink>
            <NavLink to="/contato" className={navClass}>
              Contato
            </NavLink>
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

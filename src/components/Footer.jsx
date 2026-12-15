import { Link } from "react-router-dom";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/9.nobody99/#",
    icon: "/assets/instagram-footer.svg",
  },
  { label: "Discord", href: "https://discord.gg/qUtJZhCu", icon: "/assets/Discord.svg" },
  { label: "GitHub", href: "https://github.com/ArielRBarros", icon: "/assets/GIT-HUB.svg" },
];

const navItems = [
  { to: "/", label: "Inicio" },
  { to: "/sobre-mim", label: "Sobre mim" },
  { to: "/skills", label: "Skills" },
  { to: "/projetos", label: "Projetos" },
  { to: "/contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <span className="footer-logo">
            <span>&lt;</span>ariel <span>/&gt;</span>
          </span>
          <p>Desenvolvedor Front-End criando experiências web claras, rápidas e funcionais.</p>
        </div>

        <nav className="footer-col footer-nav" aria-label="Links do rodapé">
          <h3>navegar</h3>
          {navItems.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="footer-col">
          <h3>conectar</h3>
          <div className="social-footer">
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
          <div className="terms">
            <Link to="/privacidade">Políticas de Privacidade</Link>
            <Link to="/termos">Termos e Condições</Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Ariel R. Barros. Todos os direitos reservados.</p>
        <p className="footer-built">
          feito com <span>React</span> + <span>Vite</span>
          <span className="footer-cursor" aria-hidden="true">
            ▊
          </span>
        </p>
      </div>
    </footer>
  );
}

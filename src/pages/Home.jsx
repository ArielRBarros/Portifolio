import { Link } from "react-router-dom";
import TypewriterText from "../components/TypewriterText.jsx";
import TerminalBoot from "../components/TerminalBoot.jsx";
import "../styles/home.css";

const stack = ["HTML", "CSS", "JS", "REACT"];

const marqueeTechs = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Vite",
  "React Router",
  "Swiper",
  "Python",
  "C",
  "Git",
  "GitHub",
];

export default function Home() {
  return (
    <TerminalBoot>
    <section className="home">
      <div className="home-hero">
        <div className="home-intro">
          <span className="home-eyebrow" data-aos="fade-up">
            &lt;inicio /&gt;
          </span>
          <h1 className="home-title" data-aos="fade-up" data-aos-delay="80">
            Desenvolvedor
            <br />
            {/* O gradiente é aplicado no próprio span; quebrar em palavras
                criaria spans transparentes sem o fundo do gradiente. */}
            <span className="home-title-accent" data-terminal-skip>
              Front-End
            </span>
            <span className="home-cursor" aria-hidden="true">
              ▊
            </span>
          </h1>
          <p className="home-subtitle" data-aos="fade-up" data-aos-delay="160">
            Olá, me chamo <strong>Ariel R. Barros</strong>.
          </p>
          <div data-aos="fade-up" data-aos-delay="240">
            <TypewriterText
              as="p"
              className="home-lead"
              speed={16}
              text="Ajudo empresas a crescerem criando experiências web incríveis. Se você procura um desenvolvedor que gosta de entregar resultados, vamos conversar."
            />
          </div>

          <div className="home-actions" data-aos="fade-up" data-aos-delay="320">
            <Link to="/projetos" className="home-btn is-primary">
              Ver projetos
              <img src="/assets/Shape.svg" alt="" />
            </Link>
            <Link to="/contato" className="home-btn">
              Entre em contato
              <img src="/assets/whatsapp.svg" alt="" />
            </Link>
          </div>

          <div
            className="home-stack"
            aria-label="Principais tecnologias"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            {stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>

        <div data-aos="fade-left" data-aos-delay="200">
          <aside className="home-card" data-spotlight>
            <div className="home-avatar">
              <div
                className="home-avatar-img"
                role="img"
                aria-label="Foto de perfil de Ariel R. Barros"
              ></div>
              <span className="home-status">
                <span className="home-status-dot" aria-hidden="true" /> disponível
              </span>
            </div>

            <div className="home-card-body">
              <h2>Ariel R. Barros</h2>
              <p className="home-card-role">Desenvolvedor Front-End</p>
              <p className="home-card-school">Estudante de Sistemas de Informação · Unirios</p>

              <ul className="home-info">
                <li>
                  <img src="/assets/icon-mail.svg" alt="" /> arielro197@gmail.com
                </li>
                <li>
                  <img src="/assets/icon-map-pin.svg" alt="" /> Brasil
                </li>
                <li>
                  <img src="/assets/icon-briefcase.svg" alt="" /> Front-End
                </li>
              </ul>

              <div className="home-card-terminal">
                <span className="home-card-prompt">~$</span> current_stack
                <span className="home-card-output">react · vite · css</span>
                <span className="home-card-cursor" aria-hidden="true">
                  ▊
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <div className="home-marquee" aria-hidden="true">
        <div className="home-marquee-track">
          {[...marqueeTechs, ...marqueeTechs].map((tech, index) => (
            <span key={`${tech}-${index}`}>
              {tech}
              <i>&lt;/&gt;</i>
            </span>
          ))}
        </div>
      </div>
    </section>
    </TerminalBoot>
  );
}

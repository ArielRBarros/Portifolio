import { useRef, useState } from "react";
import { aboutTabs, hobbies } from "../data/about.js";
import useTypewriter from "../hooks/useTypewriter.js";
import TypewriterText from "../components/TypewriterText.jsx";
import TerminalBoot from "../components/TerminalBoot.jsx";
import { useMotionPreference } from "../context/MotionContext.jsx";
import "../styles/about.css";

function TerminalBody({ lines }) {
  const [instant, setInstant] = useState(false);
  const typed = useTypewriter(lines, { instant });
  const renderedLines = typed.split("\n");

  const complete = () => setInstant(true);

  function handleKeyDown(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    complete();
  }

  return (
    <>
      {/* O texto completo é anunciado uma vez; as linhas digitadas ficam ocultas. */}
      <span className="sr-only">{lines}</span>
      <div
        className="terminal-body"
        onClick={complete}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        title="Clique para completar o texto"
        aria-label="Terminal: ative para completar o texto"
      >
        {renderedLines.map((line, index) => (
          <div
            key={index}
            aria-hidden="true"
            className={line.trimStart().startsWith("$") ? "term-line term-cmd" : "term-line"}
          >
            {line || "\u00A0"}
            {index === renderedLines.length - 1 && (
              <span className="term-cursor" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
    </>
  );
}

function AboutPhoto() {
  const { reduced } = useMotionPreference();
  const photoRef = useRef(null);

  function handleMove(event) {
    if (reduced) return;

    const element = photoRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    element.style.setProperty("--tilt-x", `${(-y * 8).toFixed(2)}deg`);
    element.style.setProperty("--tilt-y", `${(x * 8).toFixed(2)}deg`);
  }

  function handleLeave() {
    const element = photoRef.current;
    if (!element) return;
    element.style.setProperty("--tilt-x", "0deg");
    element.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <figure
      className="about-photo"
      ref={photoRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-aos="fade-left"
    >
      <div className="about-photo-frame">
        <img src="/assets/about-me-img.jpg" alt="Ariel R. Barros" />
      </div>
      <figcaption>
        <strong>Ariel R. Barros</strong>
        <span>Front-End · Unirios</span>
      </figcaption>
    </figure>
  );
}

export default function AboutMe({ titleAs: Title = "h1" }) {
  const [activeTab, setActiveTab] = useState(aboutTabs[0].id);
  const active = aboutTabs.find((tab) => tab.id === activeTab) ?? aboutTabs[0];

  return (
    <TerminalBoot>
    <section className="about-me">
      <div className="about-shell">
        <header className="about-hero" data-aos="fade-up">
          <span className="about-eyebrow">&lt;sobre-mim /&gt;</span>
          <Title className="about-title">
            Olá, me chamo <strong>Ariel</strong>
          </Title>
          <TypewriterText
            as="p"
            className="about-role"
            speed={18}
            text="Desenvolvedor Front-End · Estudante de Sistemas de Informação"
          />
          <TypewriterText
            as="p"
            className="about-lead"
            speed={13}
            text="Sou uma pessoa extremamente motivada e otimista nata, dedicada a escrever código claro, conciso e robusto que realmente funcione. Busco sempre aprender e melhorar."
          />
          <ul className="about-meta">
            <li>
              <img src="/assets/icon-map-pin.svg" alt="" /> Brasil
            </li>
            <li>
              <img src="/assets/icon-briefcase.svg" alt="" /> Front-End
            </li>
            <li>
              <img src="/assets/icon-mail.svg" alt="" /> arielro197@gmail.com
            </li>
            <li className="about-status">
              <span className="status-dot" aria-hidden="true" /> aberto a freelance
            </li>
          </ul>
        </header>

        <div className="about-grid">
          <div className="about-terminal" data-aos="fade-right" data-spotlight>
            <div className="terminal-bar">
              <span className="terminal-dot is-red" aria-hidden="true" />
              <span className="terminal-dot is-yellow" aria-hidden="true" />
              <span className="terminal-dot is-green" aria-hidden="true" />
              <span className="terminal-title">ariel@portfolio: ~/sobre-mim</span>
            </div>

            <div className="terminal-tabs" role="tablist" aria-label="Seções sobre mim">
              {aboutTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={activeTab === tab.id ? "terminal-tab is-active" : "terminal-tab"}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <TerminalBody key={activeTab} lines={active.lines} />
          </div>

          <aside className="about-side">
            <AboutPhoto />

            <div
              className="about-hobbies"
              data-aos="fade-up"
              data-aos-delay="100"
              data-spotlight
            >
              <h3>Fora do código</h3>
              <ul>
                {hobbies.map((hobby) => (
                  <li key={hobby}>#{hobby.replace(/\s+/g, "-")}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <blockquote className="about-quote" data-aos="fade-up">
          <p>
            Gosto de ter minhas perspectivas e crenças desafiadas para que eu possa enxergar o mundo
            com novos olhos.
          </p>
          <cite>— Ariel R. Barros</cite>
        </blockquote>
      </div>
    </section>
    </TerminalBoot>
  );
}

import { useEffect, useRef, useState } from "react";
import TypewriterText from "../components/TypewriterText.jsx";
import TerminalBoot from "../components/TerminalBoot.jsx";
import "../styles/contact.css";

const WHATSAPP_NUMBER = "5582921412653";
const EMAIL = "arielro197@gmail.com";
const MESSAGE_LIMIT = 500;

export default function Contact({ titleAs: Title = "h1" }) {
  const [channel, setChannel] = useState("whatsapp");
  const [user, setUser] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const name = user.trim();
    if (!name) {
      setError("Por favor, preencha seu nome antes de enviar.");
      return;
    }

    const text = `Olá, eu sou o ${name}. ${message.trim()}`;

    if (channel === "whatsapp") {
      const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener");
    } else {
      const subject = encodeURIComponent(`Contato do portfólio - ${name}`);
      const body = encodeURIComponent(text);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    }
  }

  async function copyEmail() {
    let success = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
        success = true;
      }
    } catch {
      /* usa o fallback abaixo */
    }

    if (!success) {
      const area = document.createElement("textarea");
      area.value = EMAIL;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      success = document.execCommand("copy");
      area.remove();
    }

    if (!success) return;

    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <TerminalBoot>
    <section className="form-content">
      <div className="form-title" data-aos="fade-up">
        <Title>
          <TypewriterText text="Contato" speed={40} />
        </Title>
        <TypewriterText
          as="p"
          speed={14}
          text="Atualmente estou disponível para trabalhos freelance."
        />
      </div>

      <div className="contact-grid">
        <form
          id="form"
          className="contact-form"
          onSubmit={handleSubmit}
          noValidate
          data-aos="fade-right"
          data-spotlight
        >
          <div className="contact-channels" role="group" aria-label="Canal de envio">
            <button
              type="button"
              aria-pressed={channel === "whatsapp"}
              onClick={() => setChannel("whatsapp")}
            >
              <img src="/assets/whatsapp.png" alt="" />
              WhatsApp
            </button>
            <button
              type="button"
              aria-pressed={channel === "email"}
              onClick={() => setChannel("email")}
            >
              <img src="/assets/icon-mail.svg" alt="" />
              E-mail
            </button>
          </div>

          <div className="name">
            <label htmlFor="user-input">Seu Nome:</label>
            <input
              id="user-input"
              type="text"
              placeholder="Ex:. José"
              value={user}
              aria-invalid={Boolean(error) && !user.trim()}
              aria-describedby="form-error"
              onChange={(event) => {
                setUser(event.target.value);
                setError("");
              }}
            />
          </div>

          <div className="message">
            <label htmlFor="message-input">Mensagem:</label>
            <textarea
              id="message-input"
              rows={4}
              maxLength={MESSAGE_LIMIT}
              placeholder="Olá, gostaria de saber mais!"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
            <span className="char-counter" data-terminal-skip>
              {message.length}/{MESSAGE_LIMIT}
            </span>
          </div>

          <p id="form-error" role="alert" data-terminal-skip>
            {error}
          </p>

          <button type="submit" className="contact-submit" data-terminal-skip>
            {channel === "whatsapp" ? "Enviar pelo WhatsApp" : "Enviar por e-mail"}
            <img src="/assets/Shape.svg" alt="" />
          </button>
        </form>

        <aside className="contact-side">
          <div
            className="contact-card contact-status-card"
            data-aos="fade-left"
            data-spotlight
          >
            <span className="contact-status-dot" aria-hidden="true" />
            <div>
              <strong>Disponível para freelance</strong>
              <span>Aberto a novos projetos</span>
            </div>
          </div>

          <div className="contact-card" data-aos="fade-left" data-aos-delay="100" data-spotlight>
            <h3>E-mail</h3>
            <button
              type="button"
              className="contact-copy"
              onClick={copyEmail}
              data-terminal-skip
            >
              {EMAIL}
              <span aria-live="polite">{copied ? "copiado!" : "copiar"}</span>
            </button>
          </div>

          <div className="contact-card" data-aos="fade-left" data-aos-delay="200" data-spotlight>
            <h3>Redes</h3>
            <ul className="contact-social">
              <li>
                <a href="https://github.com/ArielRBarros" target="_blank" rel="noreferrer">
                  <img src="/assets/github.svg" alt="" /> GitHub
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/9.nobody99/#" target="_blank" rel="noreferrer">
                  <img src="/assets/instagram.svg" alt="" /> Instagram
                </a>
              </li>
              <li>
                <a href="https://discord.gg/qUtJZhCu" target="_blank" rel="noreferrer">
                  <img src="/assets/discord.header.svg" alt="" /> Discord
                </a>
              </li>
            </ul>
          </div>

          <div className="contact-card" data-aos="fade-left" data-aos-delay="300" data-spotlight>
            <h3>Onde estou</h3>
            <p className="contact-location">
              <img src="/assets/icon-map-pin.svg" alt="" /> Brasil · trabalho remoto
            </p>
          </div>
        </aside>
      </div>
    </section>
    </TerminalBoot>
  );
}

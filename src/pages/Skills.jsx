import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { skillGroups, stackSlides } from "../data/skills.js";
import TypewriterText from "../components/TypewriterText.jsx";
import TerminalBoot from "../components/TerminalBoot.jsx";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../styles/skills.css";

export default function Skills({ titleAs: Title = "h1" }) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <TerminalBoot>
    <section className="skills-page">
      <header className="skills-header" data-aos="fade-up">
        <span className="skills-eyebrow">&lt;skills /&gt;</span>
        <Title>
          <TypewriterText text="Skills" speed={40} />
        </Title>
        <TypewriterText
          as="p"
          speed={14}
          text="Tecnologias que aparecem nos meus repositórios e que rodam este portfólio."
        />
      </header>

      <div className="skills-board">
        {skillGroups.map((group, index) => (
          <div
            className="skills-group-wrap"
            key={group.id}
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <article className="skills-group" data-spotlight>
              <header className="skills-group-header">
                <span className="skills-group-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{group.title}</h3>
              </header>
              <p className="skills-group-description">{group.description}</p>
              <ul className="skills-chips">
                {group.items.map((item) => (
                  <li key={item.name}>
                    {item.icon && <img src={item.icon} alt="" />}
                    {item.name}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        ))}
      </div>

      <section className="skills-detail">
        <header className="skills-detail-header" data-aos="fade-up">
          <span className="skills-eyebrow">&lt;em-detalhe /&gt;</span>
          <h2>
            <TypewriterText text="Stack em detalhe" speed={32} />
          </h2>
          <TypewriterText as="p" speed={14} text="Um resumo do que cada tecnologia já rendeu em projetos." />
        </header>

        {/* O Swiper gerencia o próprio DOM (loop/clone); melhor não quebrar
            os textos dele em spans. */}
        <div
          className="skills-carousel"
          data-aos="zoom-in"
          data-spotlight
          data-terminal-skip
        >
          <Swiper
            className="mySwiper"
            spaceBetween={30}
            centeredSlides
            loop
            autoplay={reducedMotion ? false : { delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation
            modules={[Autoplay, Pagination, Navigation]}
          >
            {stackSlides.map((slide) => (
              <SwiperSlide key={slide.name}>
                <img src={slide.icon} alt={slide.name} />
                <div className="skills-slide-text">
                  <strong>{slide.name}</strong>
                  <p>{slide.text}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </section>
    </TerminalBoot>
  );
}

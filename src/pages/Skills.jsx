import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { skillGroups, stackSlides } from "../data/skills.js";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../styles/skills.css";

export default function Skills() {
  return (
    <section className="skills-page">
      <header className="skills-header" data-aos="fade-up">
        <span className="skills-eyebrow">&lt;skills /&gt;</span>
        <h1>Skills</h1>
        <p>Tecnologias que aparecem nos meus repositórios e que rodam este portfólio.</p>
      </header>

      <div className="skills-board">
        {skillGroups.map((group, index) => (
          <div
            className="skills-group-wrap"
            key={group.id}
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <article className="skills-group">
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
        <header className="skills-detail-header">
          <span className="skills-eyebrow">&lt;em-detalhe /&gt;</span>
          <h2>Stack em detalhe</h2>
          <p>Um resumo do que cada tecnologia já rendeu em projetos.</p>
        </header>

        <div className="skills-carousel" data-aos="zoom-in">
          <Swiper
            className="mySwiper"
            spaceBetween={30}
            centeredSlides
            autoplay={{ delay: 3000, disableOnInteraction: false }}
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
  );
}

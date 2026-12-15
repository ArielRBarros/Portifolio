import TypewriterText from "./TypewriterText.jsx";

export default function LegalPage({ title, sections }) {
  return (
    <section className="content-privacidade">
      <div className="topics">
        <h1>
          <TypewriterText text={title} speed={30} />
        </h1>
        {sections.map((section) => (
          <a key={section.id} href={`#${section.id}`}>
            {section.heading}
          </a>
        ))}
      </div>
      <div className="politicas">
        {sections.map((section) => (
          <section id={section.id} key={section.id} data-aos="fade-up">
            <h2>{section.heading}</h2>
            {section.body}
          </section>
        ))}
      </div>
    </section>
  );
}

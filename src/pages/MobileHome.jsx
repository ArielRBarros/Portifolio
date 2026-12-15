import Home from "./Home.jsx";
import AboutMe from "./AboutMe.jsx";
import Skills from "./Skills.jsx";
import Projects from "./Projects.jsx";
import Contact from "./Contact.jsx";

// No mobile as páginas se juntam em uma única página, separada por blocos.
// Só a Home mantém o h1 da página; os demais blocos viram h2.
const blocks = [
  { id: "inicio", label: "Inicio", Component: Home },
  { id: "sobre-mim", label: "Sobre mim", Component: AboutMe, titleAs: "h2" },
  { id: "skills", label: "Skills", Component: Skills, titleAs: "h2" },
  { id: "projetos", label: "Projetos", Component: Projects, titleAs: "h2" },
  { id: "contato", label: "Contato", Component: Contact, titleAs: "h2" },
];

export default function MobileHome() {
  return (
    <div className="mobile-onepage">
      {blocks.map(({ id, label, Component, titleAs }) => (
        <section id={id} key={id} className="mobile-block" aria-label={label}>
          <Component titleAs={titleAs} />
        </section>
      ))}
    </div>
  );
}

import Home from "./Home.jsx";
import AboutMe from "./AboutMe.jsx";
import Skills from "./Skills.jsx";
import Projects from "./Projects.jsx";
import Contact from "./Contact.jsx";

// No mobile as páginas se juntam em uma única página, separada por blocos.
const blocks = [
  { id: "inicio", label: "Inicio", Component: Home },
  { id: "sobre-mim", label: "Sobre mim", Component: AboutMe },
  { id: "skills", label: "Skills", Component: Skills },
  { id: "projetos", label: "Projetos", Component: Projects },
  { id: "contato", label: "Contato", Component: Contact },
];

export default function MobileHome() {
  return (
    <div className="mobile-onepage">
      {blocks.map(({ id, label, Component }) => (
        <section id={id} key={id} className="mobile-block" aria-label={label}>
          <Component />
        </section>
      ))}
    </div>
  );
}

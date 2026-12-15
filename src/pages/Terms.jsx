import LegalPage from "../components/LegalPage.jsx";

const sections = [
  {
    id: "1",
    heading: "1. Introdução",
    body: (
      <p>
        Bem-vindo ao portfólio de Ariel R. Barros. Este site reúne projetos, habilidades e formas de
        contato, e tem como objetivo apresentar meu trabalho como desenvolvedor Front-End. Estes
        Termos descrevem as condições para usar o site e o conteúdo publicado aqui. Ao navegar, você
        concorda com eles; se não concordar, basta não utilizar o site.
      </p>
    ),
  },
  {
    id: "2",
    heading: "2. Definições",
    body: (
      <p>
        Para facilitar a leitura: <strong>site</strong> é este portfólio, incluindo páginas, textos,
        imagens e demais arquivos; <strong>conteúdo</strong> é tudo o que aparece aqui, como textos,
        trechos de código e peças visuais; <strong>você</strong> é quem visita o site; e{" "}
        <strong>autor</strong> é Ariel R. Barros, responsável pelo conteúdo e pelo código do
        portfólio.
      </p>
    ),
  },
  {
    id: "3",
    heading: "3. Aceitação dos Termos",
    body: (
      <p>
        O acesso ao site implica aceitação integral destes Termos e da Política de Privacidade. Se
        alguma condição não fizer sentido para você, recomendamos interromper o uso. Estes Termos
        podem ser atualizados a qualquer momento para refletir mudanças no site ou na legislação; a
        versão vigente é sempre a publicada nesta página.
      </p>
    ),
  },
  {
    id: "4",
    heading: "4. Uso do Site",
    body: (
      <p>
        Você pode navegar, ler e compartilhar links livremente. Não é permitido usar o site para fins
        ilícitos, tentar comprometer sua segurança ou disponibilidade, inserir conteúdo malicioso ou
        automatizar acessos de forma abusiva. Usos legítimos em educação, pesquisa e portfólio são
        bem-vindos.
      </p>
    ),
  },
  {
    id: "5",
    heading: "5. Propriedade Intelectual",
    body: (
      <p>
        Os textos, imagens, ícones e o código deste portfólio pertencem ao autor, salvo quando
        indicado o contrário. Você pode citar trechos com atribuição e link para a origem, mas não
        pode reproduzir o conteúdo como se fosse seu nem usá-lo comercialmente sem permissão.
        Tecnologias e marcas citadas (React, Vite, GitHub etc.) pertencem aos respectivos donos.
      </p>
    ),
  },
  {
    id: "6",
    heading: "6. Contato",
    body: (
      <p>
        Dúvidas sobre estes Termos podem ser enviadas para arielro197@gmail.com. Também é possível
        falar pelos canais listados na página de contato ou pelo GitHub em
        github.com/ArielRBarros.
      </p>
    ),
  },
];

export default function Terms() {
  return <LegalPage title="Termos" sections={sections} />;
}

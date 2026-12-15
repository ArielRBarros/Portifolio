// Tecnologias evidenciadas nos repositórios do GitHub e neste portfólio.
export const skillGroups = [
  {
    id: "frontend",
    title: "Front-end",
    description:
      "Interfaces construídas neste portfólio e em projetos web no GitHub, como o Clone Yu-Gi-Oh! e o Landing Page.",
    items: [
      { name: "React", icon: "/assets/react-svgrepo-com.svg" },
      { name: "JavaScript", icon: "/assets/js-icon-removebg-preview.png" },
      { name: "HTML", icon: "/assets/html5-icon-icon-lg.png" },
      { name: "CSS", icon: "/assets/css-icon.png" },
    ],
  },
  {
    id: "tools",
    title: "Ferramentas",
    description:
      "A stack que roda este site: Vite no build e dev server, React Router nas rotas, Swiper no carrossel e Git/GitHub no versionamento.",
    items: [
      { name: "Vite", icon: "/assets/vite-icon.svg" },
      {
        name: "React Router",
        icon: "/assets/react-router-logo.jpg",
        iconClassName: "is-raster",
      },
      { name: "Swiper", icon: "/assets/swiper-logo.svg" },
      { name: "Git", icon: "/assets/Git-Icon-White.svg" },
      { name: "GitHub", icon: "/assets/github.svg" },
    ],
  },
  {
    id: "languages",
    title: "Outras linguagens",
    description:
      "O que também aparece nos repositórios: C no Controle de Estoque, Python no Pac-man e Linux no dia a dia.",
    items: [
      { name: "C", icon: "/assets/c-icon.svg" },
      { name: "Python", icon: "/assets/py-icon.png" },
      { name: "Linux", icon: "/assets/tux-linux-tux.gif" },
    ],
  },
];

export const stackSlides = [
  {
    name: "React",
    icon: "/assets/react-svgrepo-com.svg",
    text: "Biblioteca JavaScript para montar interfaces com componentes reutilizáveis. É a base deste portfólio, combinada com React Router para navegação em SPA.",
  },
  {
    name: "JavaScript",
    icon: "/assets/js-icon-removebg-preview.png",
    text: "Linguagem da web: lógica, eventos, manipulação do DOM e consumo de APIs. Usada aqui nas interações do site e em projetos como a Calculadora de IMC.",
  },
  {
    name: "HTML & CSS",
    icon: "/assets/html5-icon-icon-lg.png",
    text: "Estrutura semântica e estilos com Flexbox, Grid, variáveis CSS e animações. Base de todas as páginas do portfólio e dos clones publicados no GitHub.",
  },
  {
    name: "Vite",
    icon: "/assets/vite-icon.svg",
    text: "Bundler deste projeto: dev server instantâneo com HMR, importação de módulos e build otimizado para produção.",
  },
  {
    name: "C",
    icon: "/assets/c-icon.svg",
    text: "Linguagem do Controle de Estoque: árvore binária de busca, alocação dinâmica de memória e persistência em CSV.",
  },
  {
    name: "Python",
    icon: "/assets/py-icon.png",
    text: "Usada no Pac-man com Pygame: movimentação em grid, animações e IA dos quatro fantasmas.",
  },
];

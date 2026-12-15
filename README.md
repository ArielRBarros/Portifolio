# Portfólio

Site pessoal de Ariel R. Barros, desenvolvedor Front-End, construído com React + Vite.

Deploy: https://apresentacao-web.vercel.app

## Stack

- **React 19** + **React Router 7** (navegação SPA)
- **Vite 8** (dev server e build)
- **Swiper** (carrossel da página de Skills)
- **AOS** (animações de entrada ao rolar)
- CSS puro (tema escuro, responsivo e com foco em acessibilidade)

## Como rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a versão de produção em dist/
npm run preview  # serve o build localmente
```

## Estrutura

```
public/assets/       imagens, ícones e gifs
scripts/             ferramentas de desenvolvimento (preview mobile)
src/
  components/        Header, Footer, Layout, ScrollProgress, LegalPage, TypewriterText
  data/              conteúdo de about, skills e projects
  hooks/             useIsMobile, usePrefersReducedMotion, useTypewriter
  pages/             Home, MobileHome, AboutMe, Skills, Projects, Contact, Privacy, Terms
  styles/            reset, menu, styles, animations, home, about, skills, projects,
                     contact, typewriter e responsive
  App.jsx            rotas
  main.jsx           entry point
```

## Rotas

`/` · `/sobre-mim` · `/skills` · `/projetos` · `/contato` · `/privacidade` · `/termos`

## Mobile

No mobile (até 900px), as páginas principais se unem em uma **página única** em `/`
(MobileHome), separada em blocos com scroll-snap; o menu vira âncoras com highlight da seção
visível. O hook `useIsMobile` alterna entre as rotas separadas (desktop) e a página única
(mobile), e `responsive.css` concentra os ajustes desse layout.

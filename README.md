# Portifolio

Site pessoal de Ariel R. Barros, construído com React + Vite.

Deploy: https://apresentacao-web.vercel.app

## Stack

- **React 19** + **React Router 7** (navegação SPA)
- **Vite 8** (dev server e build)
- **Swiper** (carrossel da página de Skills)
- CSS puro (tema escuro com animações e transições entre páginas)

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
src/
  components/        Header, Footer, Layout, ScrollProgress, LegalPage
  hooks/             useReveal (animação ao rolar)
  pages/             Home, AboutMe, Skills, Projects, Contact, Privacy, Terms
  styles/            reset, menu, styles e animations
  App.jsx            rotas
  main.jsx           entry point
```

## Rotas

`/` · `/sobre-mim` · `/skills` · `/projetos` · `/contato` · `/privacidade` · `/termos`

No mobile (até 900px), as páginas principais se unem em uma **página única** em `/`, separada em blocos com scroll-snap e animação de transição entre eles; o menu vira âncoras com highlight da seção visível.

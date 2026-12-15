/** The side menu: sections and their pages, in reading order (it also gives "previous / next").
 *  `path` is the page under /<language>/; the page is src/pages/<language>/<path>.md or, for pages
 *  that are the same in both languages, src/pages/shared/<path>.vue. */
export const NAV = [
  {
    icon: 'mdi-rocket-launch-outline',
    title: { 'pt-BR': 'Começando', 'en-US': 'Getting started' },
    pages: [
      { path: 'getting-started/introduction', title: { 'pt-BR': 'Introdução', 'en-US': 'Introduction' } },
      { path: 'getting-started/installation', title: { 'pt-BR': 'Instalação e requisitos', 'en-US': 'Installation and requirements' } },
    ],
  },
  {
    icon: 'mdi-cube-outline',
    title: { 'pt-BR': 'O jogo', 'en-US': 'The game' },
    pages: [
      { path: 'game/features', title: { 'pt-BR': 'Recursos', 'en-US': 'Features' } },
      { path: 'game/items', title: { 'pt-BR': 'Itens', 'en-US': 'Items' } },
      { path: 'game/blocks', title: { 'pt-BR': 'Blocos', 'en-US': 'Blocks' } },
    ],
  },
  {
    icon: 'mdi-puzzle-outline',
    title: { 'pt-BR': 'Mods', 'en-US': 'Mods' },
    pages: [
      { path: 'mods/guide', title: { 'pt-BR': 'Guia de mods', 'en-US': 'Modding guide' } },
    ],
  },
  {
    icon: 'mdi-code-braces',
    title: { 'pt-BR': 'Desenvolvimento', 'en-US': 'Development' },
    pages: [
      { path: 'development/building', title: { 'pt-BR': 'Compilar e jogar', 'en-US': 'Building and playing' } },
      { path: 'development/testing', title: { 'pt-BR': 'Testes', 'en-US': 'Testing' } },
      { path: 'development/benchmark', title: { 'pt-BR': 'Medir o desempenho', 'en-US': 'Measuring performance' } },
      { path: 'development/structure', title: { 'pt-BR': 'Estrutura do projeto', 'en-US': 'Project structure' } },
    ],
  },
  {
    icon: 'mdi-information-outline',
    title: { 'pt-BR': 'Sobre', 'en-US': 'About' },
    pages: [
      { path: 'about/ai', title: { 'pt-BR': 'Um jogo feito por IA', 'en-US': 'A game made by AI' } },
      { path: 'about/versions', title: { 'pt-BR': 'Versões', 'en-US': 'Versions' } },
    ],
  },
];

/** Every page in menu order, with its section. */
export const PAGES = NAV.flatMap((section) => section.pages.map((page) => ({ ...page, section })));

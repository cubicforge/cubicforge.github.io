# Cubicforge Docs

Site de documentação do Cubicforge, no estilo do site do Vuetify: Vue 3 + Vuetify + Vite, páginas em
markdown, em português do Brasil e em inglês.

## Rodar

```powershell
npm install
npm run dev
```

Abre em `http://localhost:5173`. `npm run build` gera o site em `dist/` (estático, pode ir para qualquer
hospedagem) e `npm run preview` mostra o `dist/`.

## Conteúdo

| Onde | O que é |
| --- | --- |
| `src/nav.js` | O menu lateral: seções e páginas, na ordem (dá também o "anterior / próxima") |
| `src/pages/pt-BR/<seção>/<página>.md` | As páginas em português |
| `src/pages/en-US/<seção>/<página>.md` | As mesmas páginas em inglês |
| `src/pages/shared/<seção>/<página>.vue` | Páginas iguais nas duas línguas (itens, blocos) |
| `src/i18n.js` | Os textos da interface nas duas línguas |

Página nova: crie o `.md` nas duas línguas e ponha a página no `src/nav.js`.

## Sincronizar com o jogo

```powershell
npm run sync
```

Puxa do repositório do jogo (`../cubeforge_unreal`, ou `--game=<pasta>`): os guias de mods
(`Docs/Mods`), as tabelas de itens e blocos do `Docs/CODEMAP.md`, os ícones dos blocos (recortados do
`Import/atlas.png`), o logo e as imagens da loja. O `npm run build` sincroniza antes de gerar. Os arquivos
sincronizados (`src/generated`, `public/generated`, `src/pages/*/mods/guide.md`) vão para o git, para o
site poder ser gerado num servidor sem o jogo.

## Publicar

O site está em https://cubicforge.github.io (repositório `cubicforge/cubicforge.github.io`).

`BASE` é a pasta onde o site fica: `/` num domínio próprio ou num repositório `<dono>.github.io`, `/<repositório>/` nos outros repositórios do GitHub Pages.

- **GitHub Pages:** o `.github/workflows/deploy.yml` publica a cada push na `main` (em Settings > Pages,
  Source = GitHub Actions).
- **Cloudflare Pages, Netlify, Vercel:** comando `npm run build`, pasta `dist`.

O build copia o `index.html` para `404.html`, para os links diretos de qualquer página funcionarem.

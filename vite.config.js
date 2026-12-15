import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vuetify from 'vite-plugin-vuetify';
import Markdown from 'unplugin-vue-markdown/vite';
import anchor from 'markdown-it-anchor';
import hljs from 'highlight.js';
import { slugify } from './src/slugify.js';

// BASE: the folder the site is served from ("/" on its own domain, "/<repo>/" on GitHub Pages).
export default defineConfig({
  base: process.env.BASE || '/',
  plugins: [
    vue({ include: [/\.vue$/, /\.md$/] }),
    vuetify({ autoImport: true }),
    Markdown({
      wrapperClasses: 'doc-content',
      markdownItOptions: {
        html: false,
        linkify: true,
        typographer: false,
        highlight(code, lang) {
          const body = lang && hljs.getLanguage(lang) ? hljs.highlight(code, { language: lang }).value : hljs.highlightAuto(code).value;
          return `<pre class="hljs"><code>${body}</code></pre>`;
        },
      },
      markdownItSetup(md) {
        md.use(anchor, { slugify, level: [2, 3], permalink: anchor.permalink.headerLink() });
      },
    }),
  ],
});

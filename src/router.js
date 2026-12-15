import { createRouter, createWebHistory } from 'vue-router';
import { LOCALES, DEFAULT_LOCALE } from './i18n.js';
import { PAGES } from './nav.js';
import Home from './components/HomePage.vue';
import NotFound from './components/NotFound.vue';

const markdown = import.meta.glob('./pages/*/**/*.md');
const shared = import.meta.glob('./pages/shared/**/*.vue');

/** The component of a page in a language: its markdown file, or the page shared by both languages. */
function pageComponent(lang, path) {
  return markdown[`./pages/${lang}/${path}.md`] || shared[`./pages/shared/${path}.vue`];
}

const routes = [{ path: '/', redirect: `/${DEFAULT_LOCALE}` }];
for (const { code } of LOCALES) {
  routes.push({ path: `/${code}`, component: Home, meta: { home: true } });
  for (const page of PAGES) {
    const component = pageComponent(code, page.path);
    if (component) routes.push({ path: `/${code}/${page.path}`, component, meta: { page } });
  }
}
routes.push({ path: '/:lang(pt-BR|en-US)/:rest(.*)*', component: NotFound });
routes.push({ path: '/:rest(.*)*', component: NotFound });

/** The language is the first part of every path; the hash scrolls to a heading. */
export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved;
    if (to.hash) return { el: decodeURIComponent(to.hash), top: 80, behavior: 'smooth' };
    return { top: 0 };
  },
});

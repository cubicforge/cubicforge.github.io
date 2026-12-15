import { computed } from 'vue';
import { useRoute } from 'vue-router';

/** Languages of the site, in the order of the language menu. */
export const LOCALES = [
  { code: 'pt-BR', label: 'Português (Brasil)' },
  { code: 'en-US', label: 'English' },
];
export const DEFAULT_LOCALE = 'pt-BR';

/** Interface texts (the page texts are in the markdown files of each language). */
const UI = {
  'pt-BR': {
    search: 'Pesquisar na documentação',
    searchHint: 'Digite para pesquisar páginas, seções, itens e blocos',
    noResults: 'Nada encontrado',
    contents: 'Nesta página',
    previous: 'Anterior',
    next: 'Próxima',
    theme: 'Tema claro / escuro',
    language: 'Idioma',
    getStarted: 'Começar',
    modding: 'Criar mods',
    tagline: 'Sobreviva em um mundo de blocos gerado sem fim, depois domine-o: monte fábricas com energia e engrenagens, funda ligas, automatize tudo com uma rede digital, estude magia elemental e enfrente os chefes de cada bioma.',
    version: 'Versão do jogo',
    name: 'Nome',
    key: 'Chave',
    id: 'Id',
    model: 'Modelo',
    filter: 'Filtrar',
    count: (n) => `${n} resultados`,
    notFound: 'Página não encontrada',
    backHome: 'Voltar ao início',
    item: 'Item',
    block: 'Bloco',
  },
  'en-US': {
    search: 'Search the docs',
    searchHint: 'Type to search pages, sections, items and blocks',
    noResults: 'Nothing found',
    contents: 'On this page',
    previous: 'Previous',
    next: 'Next',
    theme: 'Light / dark theme',
    language: 'Language',
    getStarted: 'Get started',
    modding: 'Make mods',
    tagline: 'Survive in an endless procedural block world, then master it: build factories driven by power and gears, smelt alloys, automate everything with a digital network, study elemental magic and face the boss of every biome.',
    version: 'Game version',
    name: 'Name',
    key: 'Key',
    id: 'Id',
    model: 'Model',
    filter: 'Filter',
    count: (n) => `${n} results`,
    notFound: 'Page not found',
    backHome: 'Back to the home page',
    item: 'Item',
    block: 'Block',
  },
};

/** The language of the current page (the first part of its path) and its interface texts. */
export function useLocale() {
  const route = useRoute();
  const locale = computed(() => {
    const first = route.path.split('/')[1];
    return UI[first] ? first : DEFAULT_LOCALE;
  });
  const t = computed(() => UI[locale.value]);
  /** A text given in both languages ({ 'pt-BR': ..., 'en-US': ... }) in the current one. */
  const pick = (text) => (typeof text === 'string' ? text : text[locale.value]);
  return { locale, t, pick };
}

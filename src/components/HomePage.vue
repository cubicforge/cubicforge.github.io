<!-- Home page, in the layout of the Vuetify home: a hero with a code window, a screenshot gallery,
     the game's systems as cards, a table of the docs' tools and a closing call to action. -->
<template>
  <div class="home">
    <!-- Hero -->
    <section class="home-hero">
      <v-container class="home-wrap">
        <v-row align="center">
          <v-col cols="12" md="6">
            <v-chip color="primary" variant="tonal" size="small" label class="mb-6">{{ pick(T.badge) }}</v-chip>
            <h1 class="hero-title mb-6">
              <span>{{ pick(T.title[0]) }}</span><br>
              <span class="text-primary">{{ pick(T.title[1]) }}</span><br>
              <span>{{ pick(T.title[2]) }}</span>
            </h1>
            <p class="text-h6 text-medium-emphasis font-weight-regular mb-8">{{ pick(T.subtitle) }}</p>
            <div class="d-flex flex-wrap ga-3 mb-6">
              <v-btn color="primary" size="large" rounded="lg" :to="`/${locale}/getting-started/introduction`">{{ t.getStarted }}</v-btn>
              <v-btn variant="outlined" size="large" rounded="lg" append-icon="mdi-chevron-down" @click="scrollTo('why')">{{ pick(T.why) }}</v-btn>
            </div>
            <div class="d-flex flex-wrap ga-2">
              <v-chip v-for="c in heroChips" :key="c.text" variant="outlined" label size="small" :prepend-icon="c.icon">{{ c.text }}</v-chip>
            </div>
          </v-col>
          <v-col cols="12" md="6">
            <v-card class="code-window" rounded="lg" elevation="8">
              <div class="window-bar">
                <span class="dot bg-red" /><span class="dot bg-amber" /><span class="dot bg-green" />
                <span class="window-name">mod.json</span>
              </div>
              <pre class="hljs ma-0"><code><template v-for="(line, i) in MOD_JSON" :key="i"><span
                v-for="(part, j) in line" :key="j" :class="part[0]">{{ part[1] }}</span>
</template></code></pre>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Gallery -->
    <section class="home-section">
      <v-container class="home-wrap text-center">
        <h2 class="section-title">{{ pick(T.galleryTitle) }}</h2>
        <p class="section-text">{{ pick(T.galleryText) }}</p>
        <div class="d-flex justify-center flex-wrap ga-2 mb-6">
          <v-btn
            v-for="(f, i) in FEATURES"
            :key="f.shot"
            :icon="f.icon"
            :color="i === shot ? 'primary' : undefined"
            :variant="i === shot ? 'flat' : 'tonal'"
            size="small"
            :title="pick(f.title)"
            @click="shot = i"
          />
        </div>
        <v-card class="gallery-window mx-auto" rounded="lg" elevation="8">
          <div class="window-bar">
            <span class="dot bg-red" /><span class="dot bg-amber" /><span class="dot bg-green" />
            <span class="window-name">Cubicforge — {{ pick(FEATURES[shot].title) }}</span>
          </div>
          <v-window v-model="shot">
            <v-window-item v-for="f in FEATURES" :key="f.shot">
              <v-img :src="asset(`generated/shots/${f.shot}.png`)" aspect-ratio="16/9" cover />
            </v-window-item>
          </v-window>
        </v-card>
      </v-container>
    </section>

    <!-- Systems -->
    <section id="why" class="home-section">
      <v-container class="home-wrap text-center">
        <img :src="asset('generated/icon.png')" alt="" width="64" height="64" class="pixelated mb-2" />
        <div class="section-overline">{{ pick(T.whyOverline) }}</div>
        <h2 class="section-title">{{ pick(T.whyTitle) }}</h2>
        <p class="section-text">{{ pick(T.whyText) }}</p>
        <v-row class="text-left">
          <v-col v-for="f in FEATURES" :key="f.shot" cols="12" sm="6" md="4">
            <v-card variant="tonal" rounded="lg" class="feature-card h-100 pa-6">
              <v-icon :icon="f.icon" color="primary" size="32" class="mb-3" />
              <div class="text-h6 mb-2">{{ pick(f.title) }}</div>
              <div class="text-body-2 text-medium-emphasis">{{ pick(f.text) }}</div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Tools and resources -->
    <section class="home-section">
      <v-container class="home-wrap text-center">
        <div class="section-overline">{{ pick(T.toolsOverline) }}</div>
        <h2 class="section-title">{{ pick(T.toolsTitle) }}</h2>
        <p class="section-text">{{ pick(T.toolsText) }}</p>
        <v-table class="tools-table text-left border rounded-lg mx-auto">
          <thead>
            <tr>
              <th>{{ pick(T.colPage) }}</th>
              <th>{{ pick(T.colType) }}</th>
              <th>{{ pick(T.colText) }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in TOOLS" :key="r.path">
              <td><router-link :to="`/${locale}/${r.path}`" class="text-primary font-weight-medium">{{ pick(pageTitle(r.path)) }}</router-link></td>
              <td><v-chip size="small" label :color="r.color" variant="tonal">{{ pick(r.type) }}</v-chip></td>
              <td class="text-medium-emphasis">{{ pick(r.text) }}</td>
            </tr>
          </tbody>
        </v-table>
      </v-container>
    </section>

    <!-- Call to action -->
    <section class="home-section pb-16">
      <v-container class="home-wrap text-center">
        <div class="section-overline">{{ pick(T.ctaOverline) }}</div>
        <h2 class="section-title">{{ pick(T.ctaTitle) }}</h2>
        <p class="section-text">{{ pick(T.ctaText) }}</p>
        <div class="d-flex justify-center flex-wrap ga-3">
          <v-btn color="primary" size="large" rounded="lg" :to="`/${locale}/getting-started/installation`" prepend-icon="mdi-download">{{ pick(T.ctaInstall) }}</v-btn>
          <v-btn variant="outlined" size="large" rounded="lg" :to="`/${locale}/mods/guide`" prepend-icon="mdi-puzzle-outline">{{ t.modding }}</v-btn>
        </div>
      </v-container>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useLocale } from '../i18n.js';
import { PAGES } from '../nav.js';
import meta from '../generated/meta.json';

const { locale, t, pick } = useLocale();
const asset = (p) => `${import.meta.env.BASE_URL}${p}`;
const shot = ref(0);

/** Texts of the home page, in both languages. */
const T = {
  badge: { 'pt-BR': 'Jogo de blocos feito por IA', 'en-US': 'A block game made by AI' },
  title: [
    { 'pt-BR': 'Sobreviva,', 'en-US': 'Survive,' },
    { 'pt-BR': 'automatize,', 'en-US': 'automate,' },
    { 'pt-BR': 'domine o mundo.', 'en-US': 'master the world.' },
  ],
  subtitle: {
    'pt-BR': 'Um mundo de blocos sem fim, máquinas, fundição, rede digital, magia e chefes. Tudo documentado aqui.',
    'en-US': 'An endless block world, machines, a smeltery, a digital network, magic and bosses. All documented here.',
  },
  why: { 'pt-BR': 'Por que o Cubicforge?', 'en-US': 'Why Cubicforge?' },
  galleryTitle: { 'pt-BR': 'Galeria', 'en-US': 'Gallery' },
  galleryText: { 'pt-BR': 'Os sistemas do jogo, um por imagem.', 'en-US': 'The game\'s systems, one per picture.' },
  whyOverline: { 'pt-BR': 'Um jogo completo', 'en-US': 'A complete game' },
  whyTitle: { 'pt-BR': 'Mais que blocos', 'en-US': 'More than blocks' },
  whyText: {
    'pt-BR': 'Cada máquina nova abre caminho para a próxima, do primeiro machado a uma base que trabalha sozinha.',
    'en-US': 'Every new machine opens the way to the next, from the first axe to a base that runs on its own.',
  },
  toolsOverline: { 'pt-BR': 'Documentação', 'en-US': 'Documentation' },
  toolsTitle: { 'pt-BR': 'Ferramentas e recursos', 'en-US': 'Tools and resources' },
  toolsText: { 'pt-BR': 'Por onde começar, para jogar, criar mods ou mexer no código.', 'en-US': 'Where to start, to play, make mods or work on the code.' },
  colPage: { 'pt-BR': 'Página', 'en-US': 'Page' },
  colType: { 'pt-BR': 'Tipo', 'en-US': 'Type' },
  colText: { 'pt-BR': 'Descrição', 'en-US': 'Description' },
  ctaOverline: { 'pt-BR': 'Comece agora', 'en-US': 'Start now' },
  ctaTitle: { 'pt-BR': 'Pronto para forjar o seu mundo?', 'en-US': 'Ready to forge your world?' },
  ctaText: { 'pt-BR': 'Veja os requisitos e instale o jogo, ou crie o seu primeiro mod.', 'en-US': 'Check the requirements and install the game, or make your first mod.' },
  ctaInstall: { 'pt-BR': 'Instalar', 'en-US': 'Install' },
};

/** The main systems of the game (the screenshots come from the store page). */
const FEATURES = [
  { shot: 'world', icon: 'mdi-earth', title: { 'pt-BR': 'Mundo sem fim', 'en-US': 'An endless world' },
    text: { 'pt-BR': 'Biomas na superfície e nas cavernas, estruturas escondidas, estações do ano e tempestades.', 'en-US': 'Biomes on the surface and in caves, hidden structures, seasons and storms.' } },
  { shot: 'power', icon: 'mdi-lightning-bolt', title: { 'pt-BR': 'Energia e engrenagens', 'en-US': 'Power and gears' },
    text: { 'pt-BR': 'Geradores, cabos, baterias e eixos que movem as máquinas.', 'en-US': 'Generators, cables, batteries and shafts that drive the machines.' } },
  { shot: 'smeltery', icon: 'mdi-fire', title: { 'pt-BR': 'Fundição', 'en-US': 'Smeltery' },
    text: { 'pt-BR': 'Derreta metais, misture ligas e molde peças numa fundição multibloco.', 'en-US': 'Melt metals, mix alloys and cast parts in a multiblock smeltery.' } },
  { shot: 'network', icon: 'mdi-lan', title: { 'pt-BR': 'Rede digital', 'en-US': 'Digital network' },
    text: { 'pt-BR': 'Guarde tudo numa rede de armazenamento que fabrica sozinha.', 'en-US': 'Keep everything in a storage network that crafts on its own.' } },
  { shot: 'magic', icon: 'mdi-auto-fix', title: { 'pt-BR': 'Magia dos elementos', 'en-US': 'Elemental magic' },
    text: { 'pt-BR': 'Rituais, varinhas e encantamentos com o poder dos elementos.', 'en-US': 'Rituals, wands and enchantments with the power of the elements.' } },
  { shot: 'ai', icon: 'mdi-robot-outline', title: { 'pt-BR': 'Feito por IA', 'en-US': 'Made by AI' },
    text: { 'pt-BR': 'Código, modelos, texturas e textos criados por IA, com um diretor humano.', 'en-US': 'Code, models, textures and text made by AI, with a human director.' } },
];

/** Rows of the tools table: a docs page, its kind and what it is for. */
const TOOLS = [
  { path: 'getting-started/installation', color: 'primary', type: { 'pt-BR': 'Jogar', 'en-US': 'Play' },
    text: { 'pt-BR': 'Requisitos de sistema e como abrir o jogo.', 'en-US': 'System requirements and how to launch the game.' } },
  { path: 'game/items', color: 'success', type: { 'pt-BR': 'Catálogo', 'en-US': 'Catalog' },
    text: { 'pt-BR': `Os ${meta.items.toLocaleString('pt-BR')} itens, com nome nas duas línguas e chave.`, 'en-US': `All ${meta.items.toLocaleString('en-US')} items, with names in both languages and keys.` } },
  { path: 'game/blocks', color: 'success', type: { 'pt-BR': 'Catálogo', 'en-US': 'Catalog' },
    text: { 'pt-BR': `Os ${meta.blocks} blocos, com a textura de cada um.`, 'en-US': `All ${meta.blocks} blocks, each with its texture.` } },
  { path: 'mods/guide', color: 'secondary', type: { 'pt-BR': 'Mods', 'en-US': 'Mods' },
    text: { 'pt-BR': 'Blocos, itens e receitas no mod.json, e scripts em Lua.', 'en-US': 'Blocks, items and recipes in mod.json, and Lua scripts.' } },
  { path: 'development/building', color: 'warning', type: { 'pt-BR': 'Código', 'en-US': 'Code' },
    text: { 'pt-BR': 'Compilar o projeto da Unreal e gerar a versão distribuída.', 'en-US': 'Build the Unreal project and the release build.' } },
  { path: 'development/benchmark', color: 'warning', type: { 'pt-BR': 'Código', 'en-US': 'Code' },
    text: { 'pt-BR': 'Medir o FPS e testar perfis de PC mais fraco.', 'en-US': 'Measure FPS and test weaker PC profiles.' } },
];

const pageTitle = (path) => PAGES.find((p) => p.path === path).title;

const heroChips = computed(() => [
  { icon: 'mdi-tag-outline', text: `${t.value.version} ${meta.version}` },
  { icon: 'mdi-microsoft-windows', text: 'Windows 10/11' },
  { icon: 'mdi-translate', text: 'Português · English' },
]);

/** The mod.json of the modding guide, as highlighted tokens per line. */
const k = (s) => ['hljs-attr', `"${s}"`];
const v = (s) => ['hljs-string', `"${s}"`];
const p = (s) => ['', s];
const MOD_JSON = [
  [p('{')],
  [p('  '), k('id'), p(': '), v('meu_mod'), p(',')],
  [p('  '), k('name'), p(': { '), k('pt'), p(': '), v('Meu mod'), p(', '), k('en'), p(': '), v('My mod'), p(' },')],
  [p('  '), k('author'), p(': '), v('Seu nome'), p(',')],
  [p('  '), k('version'), p(': '), v('1.0.0'), p(',')],
  [p('  '), k('category'), p(': '), v('items'), p(',')],
  [p('  '), k('level'), p(': '), v('data'), p(',')],
  [p('  '), k('blocks'), p(': [],')],
  [p('  '), k('items'), p(': [],')],
  [p('  '), k('recipes'), p(': []')],
  [p('}')],
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

onMounted(() => { document.title = 'Cubicforge Docs'; });
</script>

<style scoped>
.home-wrap { max-width: 1200px; }
.home-hero {
  padding: 96px 0 80px;
  background:
    radial-gradient(ellipse at 20% 0%, rgba(var(--v-theme-primary), 0.16), transparent 55%),
    rgb(var(--v-theme-background));
}
.hero-title { font-size: clamp(2.6rem, 6vw, 4.2rem); font-weight: 700; line-height: 1.08; letter-spacing: -0.02em; }
.home-section { padding: 88px 0; border-top: thin solid rgba(var(--v-border-color), var(--v-border-opacity)); }
.section-overline { color: rgb(var(--v-theme-primary)); font-weight: 600; font-size: 0.9rem; margin-bottom: 4px; }
.section-title { font-size: clamp(1.8rem, 4vw, 2.6rem); font-weight: 700; margin-bottom: 12px; }
.section-text { max-width: 640px; margin: 0 auto 40px; font-size: 1.1rem; color: rgba(var(--v-theme-on-background), var(--v-medium-emphasis-opacity)); }
.window-bar { display: flex; align-items: center; gap: 6px; padding: 10px 14px; background: rgba(var(--v-theme-on-surface), 0.06); }
.dot { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
.window-name { margin-left: 10px; font-size: 0.8rem; opacity: 0.7; }
.code-window pre { padding: 20px 24px; font-size: 0.95rem; line-height: 1.7; border-radius: 0; overflow-x: auto; }
.gallery-window { max-width: 1000px; }
.feature-card { transition: transform 0.15s; }
.feature-card:hover { transform: translateY(-3px); }
.tools-table { max-width: 1000px; }
</style>

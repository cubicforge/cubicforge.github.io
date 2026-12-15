<!-- Home page: the logo, what the game is, the way in and the main systems with screenshots. -->
<template>
  <div>
    <section class="hero text-center px-6 py-16">
      <img :src="asset('generated/icon.png')" alt="" width="112" height="112" class="pixelated mb-6" />
      <h1 class="text-h3 text-md-h2 font-weight-bold mb-4">Cubeforge</h1>
      <p class="text-h6 text-medium-emphasis mx-auto mb-8" style="max-width: 760px">{{ t.tagline }}</p>
      <div class="d-flex justify-center flex-wrap ga-3">
        <v-btn color="primary" size="x-large" rounded="lg" :to="`/${locale}/getting-started/introduction`" append-icon="mdi-arrow-right">{{ t.getStarted }}</v-btn>
        <v-btn variant="outlined" size="x-large" rounded="lg" :to="`/${locale}/mods/guide`" prepend-icon="mdi-puzzle-outline">{{ t.modding }}</v-btn>
      </div>
      <div class="d-flex justify-center flex-wrap ga-8 mt-12">
        <div v-for="s in stats" :key="s.label">
          <div class="text-h4 font-weight-bold text-primary">{{ s.value }}</div>
          <div class="text-body-2 text-medium-emphasis">{{ s.label }}</div>
        </div>
      </div>
    </section>
    <v-container class="pb-16" style="max-width: 1200px">
      <v-row>
        <v-col v-for="f in FEATURES" :key="f.shot" cols="12" sm="6" lg="4">
          <v-card :to="`/${locale}/game/features`" variant="outlined" rounded="lg" class="h-100">
            <v-img :src="asset(`generated/shots/${f.shot}.png`)" aspect-ratio="16/9" cover />
            <v-card-item>
              <v-card-title class="d-flex align-center ga-2"><v-icon :icon="f.icon" color="primary" />{{ pick(f.title) }}</v-card-title>
            </v-card-item>
            <v-card-text>{{ pick(f.text) }}</v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useLocale } from '../i18n.js';
import meta from '../generated/meta.json';

const { locale, t, pick } = useLocale();
const asset = (p) => `${import.meta.env.BASE_URL}${p}`;

/** The main systems of the game, one card each (the screenshots come from the store page). */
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

const stats = computed(() => [
  { value: meta.items.toLocaleString(locale.value), label: locale.value === 'pt-BR' ? 'itens' : 'items' },
  { value: meta.blocks.toLocaleString(locale.value), label: locale.value === 'pt-BR' ? 'blocos' : 'blocks' },
  { value: '2', label: locale.value === 'pt-BR' ? 'idiomas' : 'languages' },
  { value: meta.version, label: t.value.version },
]);

onMounted(() => { document.title = 'Cubeforge Docs'; });
</script>

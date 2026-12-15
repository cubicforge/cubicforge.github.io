<!-- Top bar: menu button, logo, search, language and theme. -->
<template>
  <v-app-bar flat border="b" height="64">
    <v-app-bar-nav-icon @click="emit('update:drawer', !drawer)" />
    <router-link :to="`/${locale}`" class="d-flex align-center ml-2 mr-4">
      <img :src="icon" alt="" height="28" width="28" class="pixelated mr-2" />
      <span class="brand">{{ GAME_NAME }}</span>
    </router-link>
    <v-btn
      class="search-btn text-medium-emphasis"
      variant="tonal"
      prepend-icon="mdi-magnify"
      :width="smAndUp ? 260 : undefined"
      @click="search = true"
    >
      <span v-if="smAndUp" class="flex-grow-1 text-left">{{ t.search }}</span>
      <v-chip v-if="mdAndUp" size="x-small" label class="ml-2">Ctrl K</v-chip>
    </v-btn>
    <v-spacer />
    <v-menu location="bottom end">
      <template #activator="{ props }">
        <v-btn v-bind="props" icon="mdi-translate" :title="t.language" />
      </template>
      <v-list density="compact" nav>
        <v-list-item
          v-for="l in LOCALES"
          :key="l.code"
          :title="l.label"
          :active="l.code === locale"
          @click="switchLocale(l.code)"
        />
      </v-list>
    </v-menu>
    <v-btn :icon="theme.global.current.value.dark ? 'mdi-weather-sunny' : 'mdi-weather-night'" :title="t.theme" @click="toggleTheme" />
    <SearchDialog v-model="search" />
  </v-app-bar>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useDisplay, useTheme } from 'vuetify';
import { LOCALES, useLocale } from '../i18n.js';
import SearchDialog from './SearchDialog.vue';

defineProps({ drawer: Boolean });
const emit = defineEmits(['update:drawer']);
const route = useRoute();
const router = useRouter();
const theme = useTheme();
const { smAndUp, mdAndUp, lgAndUp } = useDisplay();
const { locale, t } = useLocale();
const search = ref(false);
// Icon and name as text: the logo image still reads the old name (see the rename task).
const icon = `${import.meta.env.BASE_URL}generated/icon.png`;
const GAME_NAME = 'Cubicforge';

/** The same page in the other language. */
function switchLocale(code) {
  const rest = route.path.split('/').slice(2).join('/');
  router.push(`/${code}${rest ? `/${rest}` : ''}`);
}

function toggleTheme() {
  const next = theme.global.current.value.dark ? 'light' : 'dark';
  if (theme.change) theme.change(next); else theme.global.name.value = next;
  localStorage.setItem('cf-theme', next);
}

/** Ctrl+K (or /) opens the search, as in the Vuetify docs. */
function onKey(e) {
  if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !/input|textarea/i.test(e.target.tagName))) {
    e.preventDefault();
    search.value = true;
  }
}
onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => window.removeEventListener('keydown', onKey));
</script>

<style scoped>
.brand { font-weight: 800; font-size: 1.2rem; letter-spacing: 0.04em; color: rgb(var(--v-theme-on-surface)); }
a { text-decoration: none; }
</style>

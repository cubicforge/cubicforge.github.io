<!-- Search (Ctrl+K): the pages and sections of the current language, then items and blocks. -->
<template>
  <v-dialog :model-value="modelValue" max-width="640" scrollable @update:model-value="emit('update:modelValue', $event)">
    <v-card rounded="lg">
      <v-text-field
        v-model="query"
        autofocus
        :placeholder="t.searchHint"
        prepend-inner-icon="mdi-magnify"
        variant="solo"
        flat
        hide-details
        clearable
        @keydown.down.prevent="move(1)"
        @keydown.up.prevent="move(-1)"
        @keydown.enter.prevent="open(results[selected])"
      />
      <v-divider />
      <v-card-text class="pa-2" style="max-height: 60vh">
        <div v-if="query && !results.length" class="pa-6 text-center text-medium-emphasis">{{ t.noResults }}</div>
        <v-list v-else density="compact" nav>
          <template v-for="(r, i) in results" :key="r.to">
            <v-list-subheader v-if="i === 0 || results[i - 1].group !== r.group">{{ r.group }}</v-list-subheader>
            <v-list-item :active="i === selected" :prepend-icon="r.icon" @click="open(r)" @mouseenter="selected = i">
              <v-list-item-title>{{ r.title }}</v-list-item-title>
              <v-list-item-subtitle v-if="r.subtitle">{{ r.subtitle }}</v-list-item-subtitle>
            </v-list-item>
          </template>
        </v-list>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { computed, ref, shallowRef, watch } from 'vue';
import { useRouter } from 'vue-router';
import { PAGES } from '../nav.js';
import { useLocale } from '../i18n.js';
import { slugify } from '../slugify.js';

const props = defineProps({ modelValue: Boolean });
const emit = defineEmits(['update:modelValue']);
const router = useRouter();
const { locale, t, pick } = useLocale();
const query = ref('');
const selected = ref(0);
const catalog = shallowRef(null);

const sources = import.meta.glob('../pages/*/**/*.md', { query: '?raw', import: 'default', eager: true });

/** One entry per page and per h2/h3 section, with its text, for each language. */
const index = computed(() => {
  const entries = [];
  for (const page of PAGES) {
    const md = sources[`../pages/${locale.value}/${page.path}.md`];
    const base = `/${locale.value}/${page.path}`;
    const group = pick(page.section.title);
    entries.push({ group, title: pick(page.title), to: base, icon: 'mdi-file-document-outline', text: (md || '').slice(0, 400) });
    if (!md) continue;
    const parts = md.split(/^(#{2,3}) +(.+)$/m);
    for (let i = 1; i < parts.length; i += 3) {
      const heading = parts[i + 1].trim();
      entries.push({ group, title: heading, subtitle: pick(page.title), to: `${base}#${slugify(heading)}`, icon: 'mdi-pound', text: parts[i + 2] });
    }
  }
  return entries;
});

const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const results = computed(() => {
  const q = norm(query.value || '').trim();
  if (!q) return index.value.filter((e) => e.icon !== 'mdi-pound').slice(0, 12);
  const words = q.split(/\s+/);
  const hits = (e) => words.every((w) => norm(`${e.title} ${e.text}`).includes(w));
  const pages = index.value.filter(hits)
    .sort((a, b) => Number(norm(b.title).includes(q)) - Number(norm(a.title).includes(q)))
    .slice(0, 12);
  const things = [];
  if (catalog.value) {
    const name = (x) => (locale.value === 'pt-BR' ? x.pt : x.en);
    for (const b of catalog.value.blocks) {
      if (things.length >= 8) break;
      if (words.every((w) => norm(`${name(b)} ${b.id}`).includes(w))) {
        things.push({ group: t.value.block, title: name(b), subtitle: b.id, to: `/${locale.value}/game/blocks?q=${encodeURIComponent(name(b))}`, icon: 'mdi-cube-outline' });
      }
    }
    for (const it of catalog.value.items) {
      if (things.length >= 16) break;
      if (words.every((w) => norm(`${name(it)} ${it.key}`).includes(w))) {
        things.push({ group: t.value.item, title: name(it), subtitle: it.key, to: `/${locale.value}/game/items?q=${encodeURIComponent(name(it))}`, icon: 'mdi-sword' });
      }
    }
  }
  return [...pages, ...things];
});

watch(() => props.modelValue, async (open) => {
  if (!open) return;
  query.value = '';
  if (!catalog.value) catalog.value = (await import('../generated/catalog.json')).default;
});
watch(query, () => { selected.value = 0; });

function move(step) {
  if (results.value.length) selected.value = (selected.value + step + results.value.length) % results.value.length;
}

function open(r) {
  if (!r) return;
  emit('update:modelValue', false);
  router.push(r.to);
}
</script>

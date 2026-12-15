<!-- A searchable table of the game's catalog (items or blocks), with the name in the page's language
     and the other one beside it. The filter starts from ?q= (links from the search). -->
<template>
  <div>
    <v-text-field
      v-model="filter"
      :label="t.filter"
      prepend-inner-icon="mdi-filter-variant"
      variant="outlined"
      density="comfortable"
      clearable
      hide-details
      class="mb-2"
    />
    <div class="text-caption text-medium-emphasis mb-2">{{ t.count(filtered.length) }}</div>
    <v-data-table
      :headers="headers"
      :items="filtered"
      :items-per-page="25"
      density="compact"
      class="border rounded-lg"
    >
      <template #item.icon="{ item }">
        <span v-if="item.icon >= 0" class="block-icon" :style="iconStyle(item.icon)" />
      </template>
      <template #item.code="{ item }"><code>{{ item.code }}</code></template>
    </v-data-table>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useLocale } from '../i18n.js';

const props = defineProps({
  /** Rows: { code, pt, en, extra?, icon? }. */
  rows: { type: Array, required: true },
  /** Header of the code column (key or id). */
  codeTitle: { type: String, required: true },
  /** Header of an extra column (e.g. the model); none when empty. */
  extraTitle: { type: String, default: '' },
  /** Sprite sheet of the icons ({ size, perRow, width, height }); none without it. */
  sprite: { type: Object, default: null },
});

const route = useRoute();
const router = useRouter();
const { locale, t } = useLocale();
const filter = ref(route.query.q || '');
watch(filter, (q) => router.replace({ query: q ? { q } : {} }));
watch(() => route.query.q, (q) => { if ((q || '') !== (filter.value || '')) filter.value = q || ''; });

const other = computed(() => (locale.value === 'pt-BR' ? 'en' : 'pt'));
const headers = computed(() => [
  ...(props.sprite ? [{ title: '', key: 'icon', sortable: false, width: 48 }] : []),
  { title: t.value.name, key: locale.value === 'pt-BR' ? 'pt' : 'en' },
  { title: other.value === 'en' ? 'English' : 'Português', key: other.value },
  { title: props.codeTitle, key: 'code' },
  ...(props.extraTitle ? [{ title: props.extraTitle, key: 'extra' }] : []),
]);

const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const filtered = computed(() => {
  const words = norm(filter.value || '').split(/\s+/).filter(Boolean);
  if (!words.length) return props.rows;
  return props.rows.filter((r) => words.every((w) => norm(`${r.pt} ${r.en} ${r.code}`).includes(w)));
});

function iconStyle(i) {
  const s = props.sprite;
  return {
    backgroundImage: `url(${import.meta.env.BASE_URL}generated/blocks.png)`,
    backgroundPosition: `-${(i % s.perRow) * s.size}px -${Math.floor(i / s.perRow) * s.size}px`,
    width: `${s.size}px`,
    height: `${s.size}px`,
  };
}
</script>

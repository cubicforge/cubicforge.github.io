<!-- Blocks page: every block of the game with its texture (from the code map and the atlas). -->
<template>
  <div class="doc-content">
    <h1>{{ locale === 'pt-BR' ? 'Blocos' : 'Blocks' }}</h1>
    <p>{{ locale === 'pt-BR'
      ? `Todos os ${rows.length} blocos do jogo, com a textura da lateral, o nome em português e em inglês e o id.`
      : `All ${rows.length} blocks of the game, with their side texture, their name in Portuguese and English and their id.` }}</p>
    <CatalogTable :rows="rows" :code-title="t.id" :sprite="catalog.sprite" />
  </div>
</template>

<script setup>
import { useLocale } from '../../../i18n.js';
import CatalogTable from '../../../components/CatalogTable.vue';
import catalog from '../../../generated/catalog.json';

const { locale, t } = useLocale();
const rows = catalog.blocks.map((b) => ({ code: b.id, pt: b.pt, en: b.en, icon: b.icon }));
</script>

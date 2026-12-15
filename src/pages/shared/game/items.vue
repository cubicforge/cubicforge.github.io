<!-- Items page: every item of the game (from the code map of the game's repository). -->
<template>
  <div class="doc-content">
    <h1>{{ locale === 'pt-BR' ? 'Itens' : 'Items' }}</h1>
    <p>{{ locale === 'pt-BR'
      ? `Todos os ${rows.length} itens do jogo, com o nome em português e em inglês e a chave usada nos mods e nos comandos.`
      : `All ${rows.length} items of the game, with their name in Portuguese and English and the key used by mods and commands.` }}</p>
    <CatalogTable :rows="rows" :code-title="t.key" :extra-title="t.model" />
  </div>
</template>

<script setup>
import { useLocale } from '../../../i18n.js';
import CatalogTable from '../../../components/CatalogTable.vue';
import catalog from '../../../generated/catalog.json';

const { locale, t } = useLocale();
const rows = catalog.items.map((i) => ({ code: i.key, pt: i.pt, en: i.en, extra: i.model.split('/').pop() }));
</script>

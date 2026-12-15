<!-- Side menu: one group per section, opened on the section of the current page. -->
<template>
  <v-navigation-drawer :model-value="modelValue" :temporary="temporary" border="e" width="280" @update:model-value="emit('update:modelValue', $event)">
    <v-list v-model:opened="opened" nav density="compact" color="primary" class="py-4">
      <v-list-group v-for="section in NAV" :key="section.icon" :value="section.icon">
        <template #activator="{ props }">
          <v-list-item v-bind="props" :prepend-icon="section.icon" :title="pick(section.title)" class="font-weight-medium" />
        </template>
        <v-list-item
          v-for="page in section.pages"
          :key="page.path"
          :to="`/${locale}/${page.path}`"
          :title="pick(page.title)"
          class="pl-12"
        />
      </v-list-group>
    </v-list>
    <template #append>
      <div class="pa-4 text-caption text-medium-emphasis">{{ t.version }}: {{ catalog.version }}</div>
    </template>
  </v-navigation-drawer>
</template>

<script setup>
import { nextTick, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { NAV } from '../nav.js';
import { useLocale } from '../i18n.js';
import catalog from '../generated/meta.json';

defineProps({ modelValue: Boolean, temporary: Boolean });
const emit = defineEmits(['update:modelValue']);
const route = useRoute();
const { locale, t, pick } = useLocale();
const opened = ref([]);

// The section of the page opened from a link is always open (set after the groups have registered).
watch(() => route.meta.page, async (page) => {
  await nextTick();
  if (page && !opened.value.includes(page.section.icon)) opened.value = [...opened.value, page.section.icon];
}, { immediate: true, flush: 'post' });
</script>

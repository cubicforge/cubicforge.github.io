<!-- A documentation page: the content, its "on this page" list on the right and the links to the
     previous and next pages of the menu. -->
<template>
  <div class="d-flex">
    <v-container class="doc-container px-6 px-md-10 py-8" ref="content">
      <slot />
      <v-divider class="my-8" />
      <div class="d-flex ga-4">
        <v-card v-if="prev" :to="`/${locale}/${prev.path}`" variant="outlined" class="flex-1-1 pa-4" rounded="lg">
          <div class="text-caption text-medium-emphasis">{{ t.previous }}</div>
          <div class="text-primary font-weight-medium"><v-icon icon="mdi-chevron-left" size="small" />{{ pick(prev.title) }}</div>
        </v-card>
        <v-spacer v-else />
        <v-card v-if="next" :to="`/${locale}/${next.path}`" variant="outlined" class="flex-1-1 pa-4 text-right" rounded="lg">
          <div class="text-caption text-medium-emphasis">{{ t.next }}</div>
          <div class="text-primary font-weight-medium">{{ pick(next.title) }}<v-icon icon="mdi-chevron-right" size="small" /></div>
        </v-card>
      </div>
    </v-container>
    <aside v-if="lgAndUp && headings.length" class="doc-toc">
      <div class="text-overline text-medium-emphasis mb-2">{{ t.contents }}</div>
      <a
        v-for="h in headings"
        :key="h.id"
        :href="`#${h.id}`"
        :class="['toc-link', `toc-level-${h.level}`, { active: h.id === active }]"
        @click.prevent="go(h.id)"
      >{{ h.text }}</a>
    </aside>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useDisplay } from 'vuetify';
import { PAGES } from '../nav.js';
import { useLocale } from '../i18n.js';

const route = useRoute();
const router = useRouter();
const { lgAndUp } = useDisplay();
const { locale, t, pick } = useLocale();
const content = ref(null);
const headings = ref([]);
const active = ref('');
let observer = null;

const index = computed(() => PAGES.findIndex((p) => p.path === route.meta.page?.path));
const prev = computed(() => (index.value > 0 ? PAGES[index.value - 1] : null));
const next = computed(() => (index.value >= 0 && index.value < PAGES.length - 1 ? PAGES[index.value + 1] : null));

/** Reads the h2/h3 of the page (the markdown gives them ids) and follows which one is on screen. */
function collect() {
  const root = content.value?.$el;
  if (!root) return;
  const els = [...root.querySelectorAll('h2[id], h3[id]')];
  headings.value = els.map((el) => ({ id: el.id, text: el.textContent.trim(), level: Number(el.tagName[1]) }));
  document.title = `${root.querySelector('h1')?.textContent.trim() || 'Cubicforge'} | Cubicforge Docs`;
  observer?.disconnect();
  observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target.id);
    if (visible.length) active.value = visible[0];
  }, { rootMargin: '-72px 0px -70% 0px' });
  els.forEach((el) => observer.observe(el));
}

function go(id) {
  router.replace({ hash: `#${id}` });
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

/** Links of the markdown to other pages of the site open in the router (no reload, base path kept). */
function onClick(e) {
  const a = e.target.closest('a[href^="/"]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  router.push(a.getAttribute('href'));
}

onMounted(() => {
  content.value.$el.addEventListener('click', onClick);
  // Async page components render a moment later: read the headings once they are in.
  nextTick(collect);
  const mo = new MutationObserver(() => collect());
  mo.observe(content.value.$el, { childList: true, subtree: true });
  setTimeout(() => mo.disconnect(), 3000);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

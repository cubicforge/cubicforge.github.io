<!-- The page frame, like the Vuetify docs: top bar, side menu, the page and its contents. -->
<template>
  <v-app>
    <AppBar v-model:drawer="drawer" />
    <AppDrawer v-model="drawer" :temporary="!!route.meta.home" />
    <v-main>
      <router-view v-slot="{ Component, route }">
        <HomePage v-if="route.meta.home" />
        <DocPage v-else :key="route.path">
          <component :is="Component" />
        </DocPage>
      </router-view>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useDisplay } from 'vuetify';
import AppBar from './components/AppBar.vue';
import AppDrawer from './components/AppDrawer.vue';
import DocPage from './components/DocPage.vue';
import HomePage from './components/HomePage.vue';

const { lgAndUp } = useDisplay();
const route = useRoute();
const drawer = ref(false);
// Like the Vuetify docs: no side menu on the home page; a fixed one on the docs pages of a wide screen.
watch(() => route.meta.home, (home) => { drawer.value = !home && lgAndUp.value; }, { immediate: true });
</script>

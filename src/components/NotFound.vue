<!-- Page not found (a path the menu does not have). -->
<template>
  <v-container class="text-center py-16">
    <div class="text-h2 font-weight-bold text-primary mb-2">404</div>
    <div class="text-h6 mb-6">{{ t.notFound }}</div>
    <v-btn color="primary" :to="`/${locale}`" prepend-icon="mdi-home">{{ t.backHome }}</v-btn>
  </v-container>
</template>

<script setup>
import { useLocale } from '../i18n.js';
const { locale, t } = useLocale();
</script>

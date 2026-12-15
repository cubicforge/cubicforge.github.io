import { createApp } from 'vue';
import 'vuetify/styles';
import '@mdi/font/css/materialdesignicons.css';
import { createVuetify } from 'vuetify';
import App from './App.vue';
import { router } from './router.js';
import './styles/docs.css';

/** Theme saved in the browser (light / dark), or the system's. */
const savedTheme = localStorage.getItem('cf-theme')
  || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

const vuetify = createVuetify({
  theme: {
    defaultTheme: savedTheme,
    themes: {
      light: { dark: false, colors: { primary: '#C8561C', secondary: '#3B6E8F', background: '#FFFFFF', surface: '#FFFFFF' } },
      dark: { dark: true, colors: { primary: '#F08A4B', secondary: '#7FB2D4', background: '#121212', surface: '#1A1A1A' } },
    },
  },
  defaults: { VBtn: { style: 'text-transform: none; letter-spacing: normal;' } },
});

createApp(App).use(router).use(vuetify).mount('#app');

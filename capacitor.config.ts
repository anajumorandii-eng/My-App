import type { CapacitorConfig } from '@capacitor/cli';

// O identificador do app vira permanente na primeira publicação em cada loja:
// depois disso, trocar significa publicar outro app. Conferir antes do envio.
const config: CapacitorConfig = {
  appId: 'app.crivo.estudos',
  appName: 'Crivo',
  // Build próprio do app de loja (scripts/build-native.mjs): sem as mídias
  // pesadas, que ficam no servidor, e com VITE_API_BASE_URL apontando para ele.
  webDir: 'dist-native',
  android: {
    // Só HTTPS: o servidor de produção é o Cloud Run, nunca http.
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 800,
      backgroundColor: '#07110d',
      showSpinner: false,
    },
  },
};

export default config;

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
  // Evita a colisão de identidade de pacote do SwiftPM com o plugin de
  // autenticação, e liga só o SDK do Google (o do Facebook ficaria embutido à
  // toa). Exige Capacitor CLI 8.4+ e Xcode 16.3+.
  experimental: {
    ios: {
      spm: {
        swiftToolsVersion: '6.1',
        packageOptions: { '@capacitor-firebase/authentication': { symlink: true } },
        packageTraits: { '@capacitor-firebase/authentication': ['Google'] },
      },
    },
  },
  plugins: {
    // O login nativo só obtém a credencial do Google; quem entra de fato é o
    // SDK web do Firebase (skipNativeAuth). Assim o mesmo User, o mesmo ID
    // token e as mesmas regras do Firestore valem na web e no app.
    FirebaseAuthentication: {
      skipNativeAuth: true,
      providers: ['google.com'],
    },
    SplashScreen: {
      launchShowDuration: 800,
      backgroundColor: '#07110d',
      showSpinner: false,
    },
  },
};

export default config;

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => ({
  plugins: [react(), tailwindcss()],

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) {
            return;
          }

          // `@capacitor-firebase/authentication` casava com o teste de
          // firebase+auth abaixo e ia para o chunk firebase-auth, mas importa
          // `@capacitor/core`, que fica no vendor: o ciclo entre os dois chunks
          // quebrava a abertura do /visual em produção com "Cannot access ...
          // before initialization". Todo o Capacitor fica num chunk só.
          if (id.includes('@capacitor')) {
            return 'capacitor';
          }

          // Both the `firebase/*` wrapper packages and their `@firebase/*`
          // implementations must land in the same chunk per sub-area, or
          // Rollup produces circular chunk dependencies between them.
          if (id.includes('firebase')) {
            if (id.includes('auth')) {
              return 'firebase-auth';
            }

            if (id.includes('firestore')) {
              return 'firebase-firestore';
            }

            return 'firebase-core';
          }

          // re2js é dependência do @firebase/firestore, mas o teste acima não
          // a alcança pelo nome — ela caía no vendor, longe do chunk a que
          // pertence.
          if (id.includes('re2js')) {
            return 'firebase-firestore';
          }

          // Markdown + KaTeX só são usados por src/components/AiText.tsx, que
          // nenhuma das telas de entrada (Hoje, Plano) importa. Juntos passam
          // de 350 KB, e no vendor eles eram baixados em toda abertura do app
          // mesmo sem nenhum texto de IA na tela. Em chunk próprio, só as
          // telas que renderizam resposta de IA os buscam.
          if (
            id.includes('katex') ||
            id.includes('react-markdown') ||
            id.includes('remark') ||
            id.includes('rehype') ||
            id.includes('micromark') ||
            id.includes('mdast') ||
            id.includes('hast') ||
            id.includes('unified') ||
            id.includes('vfile') ||
            id.includes('unist') ||
            id.includes('property-information') ||
            id.includes('character-entities') ||
            id.includes('decode-named-character-reference')
          ) {
            return 'markdown';
          }

          // O three.js só serve às cenas 3D do Hoje, que
          // carregam sob demanda. No vendor ele levava o pacote de 494 kB a
          // 1.425 kB, baixado em toda abertura do app, com cena ou sem.
          if (id.includes('/three/')) {
            return 'cena-3d';
          }

          if (id.includes('recharts') || id.includes('d3-')) {
            return 'charts';
          }

          if (id.includes('react-router')) {
            return 'router';
          }

          return 'vendor';
        },
      },
    },
  },

  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },

  test: {
    environment: 'jsdom',
    setupFiles: ['./src/testSetup.ts'],
    include: [
      'serverCalendar.test.ts',
      'src/features/availability/**/*.test.{ts,tsx}',
      'src/hooks/useDailyPlan.test.tsx',
      'src/views/DailyPlanConsistency.test.tsx',
      // Também é chamado diretamente por `npm run visual:matrix`; mantê-lo
      // no conjunto evita que o Vitest o descarte antes de a matriz ser gerada.
      'src/views/visualCoverage.test.ts',
    ],
    exclude: ['**/.worktrees/**', '**/node_modules/**', '**/.git/**'],
  },

  server: {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify — file watching is disabled to prevent flickering during agent edits.
    hmr: process.env.DISABLE_HMR !== 'true',
    // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true'
          ? null
          : {
              ignored: ['**/.vs/**'],
          },

  },
}));

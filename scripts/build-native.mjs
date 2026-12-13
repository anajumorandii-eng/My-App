// Build do app de loja (Capacitor). Diferenças para o build da web:
// - VITE_API_BASE_URL é obrigatório: dentro do app, '/api/...' relativo não
//   chega ao servidor (src/lib/apiBase.ts);
// - question-media e flashcard-media saem do pacote. Juntas passam de 420 MB,
//   e a Apple limita o download por rede celular a 200 MB; elas são lidas do
//   servidor por src/lib/mediaBase.ts.
import { execSync } from 'node:child_process';
import { rmSync, existsSync } from 'node:fs';

const apiBase = process.env.VITE_API_BASE_URL ?? '';
if (!/^https:\/\//.test(apiBase)) {
  console.error('Defina VITE_API_BASE_URL com o endereço https do servidor (Cloud Run).');
  process.exit(1);
}

const OUT = 'dist-native';
const REMOTE_DIRS = ['question-media', 'flashcard-media'];

execSync('node scripts/buildEnemStudyGuidance.mjs', { stdio: 'inherit' });
execSync(`npx vite build --outDir ${OUT} --emptyOutDir`, { stdio: 'inherit', env: process.env });
for (const dir of REMOTE_DIRS) {
  const path = `${OUT}/${dir}`;
  if (existsSync(path)) rmSync(path, { recursive: true, force: true });
}
console.log(`App de loja pronto em ${OUT}/ (sem ${REMOTE_DIRS.join(', ')}).`);

import { readFileSync } from 'node:fs';

/** Lido como texto: importar o registro traria three.js e JSX para o processo do Playwright. */
const registro = readFileSync('src/views/visual-narrativa/registro.ts', 'utf8');
export const temNarrativa = (id: string) => registro.includes(`'${id}': cena(`);

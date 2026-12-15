import type { DiscursiveTheme } from '../types';
import { unifespBiologia } from './discursivas-biologia';
import { unifespQuimica } from './discursivas-quimica';
import { unifespFisica } from './discursivas-fisica';
import { unifespMatematica } from './discursivas-matematica';

export { unifespTheory, unifespPatterns } from './linguagens';
export { unifespEssayModels } from './redacao';

// Ordem da prova do 2º dia: Biologia, Química, Física, Matemática.
export const unifespDiscursiveThemes: DiscursiveTheme[] = [
  ...unifespBiologia,
  ...unifespQuimica,
  ...unifespFisica,
  ...unifespMatematica,
];

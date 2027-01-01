import { NARRATIVAS } from './registro';
import { MERGULHOS } from '../visual-mergulho/registro';

/** A cena que vira a página inteira do capítulo. Sem ela, a tela abre só o esquema. */
export const lugarDoCapitulo = (chapterId: string) => MERGULHOS[chapterId] ?? NARRATIVAS[chapterId] ?? null;
export const temLugar = (chapterId: string) => lugarDoCapitulo(chapterId) !== null;

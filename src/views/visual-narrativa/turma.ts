import type { Pessoa } from './kit';

/** Gente comum, com pele e roupa variadas pelo índice: multidão igual lia como exército. */
export const PELES = ['#c98f66', '#8a5a3c', '#e0b08a', '#5a3a28'];
export const ROUPAS = ['#c98a2e', '#3f6c94', '#a8433a', '#5b8a5c', '#efe6d2'];
export const BRASIL = ['#3f8a4a', '#e3b83a', '#2f4a8a'];
export const gente = (i: number): Pessoa => ({ pele: PELES[i % 4], cor: ROUPAS[(i * 3) % 5], saia: i % 3 === 1 ? ROUPAS[(i + 2) % 5] : undefined, cabelo: i % 3 === 1 ? 'longo' : undefined });
/** Trabalho no campo ou na obra: chapéu e calça. */
export const lida = (i: number): Pessoa => ({ pele: PELES[(i + 1) % 4], cor: ROUPAS[(i * 2) % 5], calca: '#5b5148', chapeu: i % 3 === 2 ? 'boina' : 'palha' });

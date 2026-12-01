// Ponto único para quem lê os critérios de correção: a tela não precisa saber
// de qual banca veio a lista. Cada banca mantém o próprio arquivo porque as
// regras de pontuação diferem (Famerp 0–4, Fuvest 0–5).

import { famerpExpectedChecks } from './famerpExpectedChecks';
import { fuvestExpectedChecks } from './fuvestExpectedChecks';

export const expectedChecks: Record<string, string[][]> = { ...famerpExpectedChecks, ...fuvestExpectedChecks };

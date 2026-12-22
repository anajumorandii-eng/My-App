// Ponto único para quem lê os critérios de correção: a tela não precisa saber
// de qual banca veio a lista. Cada banca mantém o próprio arquivo porque as
// regras de pontuação diferem (Famerp 0–4, Fuvest 0–5, Unifesp sem
// escala publicada).

import { famerpExpectedChecks } from './famerpExpectedChecks';
import { fuvestExpectedChecks } from './fuvestExpectedChecks';
import { fuvestCienciasExpectedChecks } from './fuvestCienciasExpectedChecks';
import { fuvestGeralExpectedChecks } from './fuvestGeralExpectedChecks';
import { unicampExpectedChecks } from './unicampExpectedChecks';
import { unespExpectedChecks } from './unespExpectedChecks';
import { unifespExpectedChecks } from './unifespExpectedChecks';
import { ufjfExpectedChecks } from './discursiveUfjf';

export const expectedChecks: Record<string, string[][]> = { ...famerpExpectedChecks, ...fuvestExpectedChecks, ...fuvestCienciasExpectedChecks, ...fuvestGeralExpectedChecks, ...unifespExpectedChecks, ...unespExpectedChecks, ...unicampExpectedChecks, ...ufjfExpectedChecks };

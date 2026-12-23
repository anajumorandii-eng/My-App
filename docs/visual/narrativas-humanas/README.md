# Narrativas em 3D de Humanas

Pedido da Ana Júlia em 23/12/2026: a aba Visual tinha cenas imersivas em
Exatas e Biologia, e Humanas seguia com esferas e blocos rotulados. O pedido
foi uma imersão que **conte a história**.

## Situação encontrada

Cenas imersivas por matéria: Biologia, Física, Matemática e Química completas;
Atualidades com 8 de 22; História, Geografia, Filosofia, Sociologia e todas as
de Linguagens com zero.

## Como funciona

- `src/views/visual-narrativa/kit.ts`: peças de cenário em three.js (gente,
  construções, transporte, natureza, mapa em relevo com costa real). O que não
  se mexe vira uma malha só, com cor por vértice.
- `palco.ts`: cada ato é um lugar no mundo e a câmera viaja entre eles. O céu e
  a luz mudam com o ato.
- `NarrativaImmersion.tsx`: "Contar a história" conduz os atos sozinho, com voz
  do aparelho ou no tempo da leitura; linha do tempo e ganchos conduzem à mão.
- `narrativas/*.ts`: texto e cenário por capítulo. `registro.ts` liga ao ID.

## Regras

- A narração sai do texto do capítulo. Nada de fato que ele não sustente.
- De 4 a 7 atos, até 4 rótulos por ato. O gancho leva à causa ou consequência
  seguinte; o fecho traz a tese do capítulo.
- Nenhum cenário é emprestado de outro capítulo.
- Mapa usa fronteiras atuais (Natural Earth, domínio público) e a tela avisa.
- Movimento reduzido mostra o estado final de cada ato, sem voo de câmera.
- Sem WebGL, a história continua no texto e na linha do tempo.

## Estado

Piloto: O Mundo Grego, Primeira Guerra Mundial e Guerra Fria.

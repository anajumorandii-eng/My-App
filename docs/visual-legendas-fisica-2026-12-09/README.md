# Legendas das cenas de Física F2 — 09/12/2026

Evidência visual da PR #574, conforme a regra de entrega de
`docs/visual/PADRAO-VISUAL-OBRIGATORIO.md`.

## O que mudou

- `writeCanvasLabel` (`src/views/visual-immersive/physics3d.ts`) desvia de
  legendas já escritas no mesmo quadro. Tenta primeiro acima e abaixo, depois ao
  lado, antes de aceitar o ponto pedido. Só caixas de legenda contam como
  obstáculo, para não empurrar rótulos ancorados de propósito numa peça.
- Três legendas mudaram de lugar à mão, porque caíam sobre peças e não sobre
  outras legendas:
  - "Mesmos 6.000 J" (Potência), antes sobre a caixa do guincho lento;
  - "Δm = 0,004 u → 3,73 MeV" (Massa-energia), antes atravessada pelo pulso;
  - "Ec_i 24 J" (Teorema da Ec), antes sobre a coluna vizinha.

## Como foi conferido

- Playwright com Chromium (swiftshader), servidor local, `/visual?summary=…`.
- 11 capítulos × 3 combinações:
  - 1366 px, tema claro, com as cinco fases;
  - 1366 px, tema escuro, com a primeira e a última fase;
  - 390 px, tema claro, com a primeira e a última fase.
- `browser-evidence.json` registra largura, tema efetivo do documento, número
  de fases e erros de console por combinação: **zero erros nas 33 execuções**.
- Em `capturas/`, uma folha por capítulo:
  - linha de cima, as cinco fases em 1366 px no tema claro;
  - linha de baixo, o tema escuro e o celular.
- O canvas não expõe as caixas das legendas ao DOM. A colisão foi lida nas
  capturas, fase a fase, e não medida por script.
- `npm run lint` limpo; `npm test` verde (1512 node:test + 3874 vitest).

## Antes → depois

| Capítulo | Antes | Depois |
| --- | --- | --- |
| Trabalho de uma força | "F = 20 N" sobre "W = +42 J" | separadas |
| Teorema da Ec | "Ec_i" sobre "Ec" | "Ec_i" ao lado da própria coluna |
| Usinas | "Turbina" sobre "Caldeira/Reator → vapor" | separadas |
| Massa-energia | dois "Deutério (2,014 u)" sobrepostos; "Δm" atravessada pelo pulso | separadas; "Δm" ao lado do fim do pulso |
| Potência | "Mesmos 6.000 J" sobre a caixa | sobre a base |
| Impulso | "v = 20 m/s" sobre "F = 200 N" | separadas |

Tema escuro e celular mantêm as mesmas legendas, legíveis, sem corte na moldura.
Também foram conferidos cinco capítulos que usam a mesma função (dois de
Química, dois de Termologia, um de Ondas). Nenhum piorou.

## Segunda rodada — legendas sobre colunas

Na primeira rodada sobraram legendas sobre peças, que o desvio entre legendas
não alcança. Três capítulos foram corrigidos à mão, com as folhas de
`capturas/` regeneradas no claro, no escuro e a 390 px, e zero erros de
console:

- **Colisões:** os rótulos das colunas ficam acima da mais alta (Q), em
  zigue-zague. Q e Calor ficam numa linha, Ec na de cima. Antes, "Ec 23 J",
  no topo da sua coluna, caía sobre a coluna de Q.
- **Conservativos:** Ep, Ec e Calor ficam acima da linha dos 100 J, também em
  zigue-zague. Antes, "Ep" ficava espremido sob "v = 9,2 m/s".
- **Potência:** "Calor 400 W" passa para a direita da sua coluna. Antes, o
  texto invadia a coluna útil, mais alta.

## Terceira rodada — Teorema da Ec e Estática

Folhas regeneradas no claro, no escuro e a 390 px, com zero erros de console:

- **Teorema da Ec:**
  - "+90 J − 30 J = +60 J" foi para baixo da bancada.
  - "W_freio = −24 J" foi para cima do bloco, à esquerda. Abaixo da bancada
    ele saía do quadro na frenagem, em que a cena fica mais baixa.
  - Os dois saíram da faixa vermelha, onde o texto vermelho perdia contraste.
  - "Ec" ganhou altura mínima, porque na frenagem a coluna encolhe e o rótulo
    pousava sobre ela.
- **Estática:** as cotas d₁ e d₂ subiram acima do rótulo de F_A. Na altura
  antiga, a cota de d₂ cortava "F_A = 60 N".

## O que ainda não está no nível

- **Conservativos:** no trecho final da descida, "v = 9,2 m/s" passa sobre a
  coluna verde. O texto acompanha o bloco, que cruza a região das colunas.
- **Celular (390 px), Trabalho:** na fase 1, "W" encosta na seta da força.
- **Teorema da Ec, frenagem:** "Ec 9 J" é empurrado para cima pelo desvio entre
  legendas e fica um pouco afastado da sua coluna. Continua legível e na cor
  da coluna.

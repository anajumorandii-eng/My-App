# Química Q5 imersiva — 09/12/2026

Este documento reúne a evidência visual do Bloco Q5 de Química, conforme a regra
de entrega de `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md`. Com estes oito capítulos,
Química chega a 48 de 48 capítulos com cena 3D imersiva.

## Capítulos

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-quimica-introducao-ao-estudo-das-pilhas-e-baterias` | `pilhas` | Ânodo de zinco afinando e cátodo de cobre engrossando, com elétrons no fio. No cenário B, a mesma pilha primária numa recarga forçada: gás, calor e inchaço. |
| `summary-quimica-eletroquimica-de-processos-espontaneos` | `daniell` | Escada de E° (−0,76 / +0,34), voltímetro em 1,10 V e ânions e cátions na ponte salina. No cenário B, um bloco de Mg protegendo o casco. |
| `summary-quimica-eletroquimica-de-processos-nao-espontaneos` | `eletrolise` | Fonte com polaridade, NaCl fundido (Na e Cl₂) e NaCl aquoso (H₂ e NaOH). No cenário B, a cuba de alumínio com os ânodos de carbono se gastando. |
| `summary-quimica-aspectos-quantitativos-da-eletroquimica-e-metalurgia` | `faraday` | 5 A × 3 h = 54.000 C → 0,56 mol e⁻ → 0,28 mol → 17,8 g de Cu. No cenário B, a mesma carga deposita 60 g de Ag (1 e⁻). |
| `summary-quimica-deslocamento-de-equilibrio` | `leChatelier` | Reator N₂ + 3 H₂ ⇌ 2 NH₃ e uma coluna de NH₃. Adicionar N₂ e comprimir elevam a coluna; aquecer a abaixa. O catalisador só antecipa o patamar. |
| `summary-quimica-equilibrios-ionicos` | `ionicos` | Ácido acético a 0,1 mol/L (pH 2,9, α 1,3%), íon comum com acetato (pH 4,7) e tampão diante de uma gota de HCl. No cenário B, diluído 100× (pH 3,9, α 13%). |
| `summary-quimica-equilibrios-ionicos-ii` | `ionicosII` | NaCl neutro, hidrólise do NH₄Cl (pH 5,1), AgCl saturado em vaivém (s = 1,3 × 10⁻⁵ mol/L) e precipitação por íon comum. No cenário B, o acetato básico (pH 8,9). |
| `qui-equilibrio-acidificacao` | `acidificacao` | Trocas de CO₂ na superfície, H⁺ se formando e o mineral alcalino consumindo H⁺, o que faz o HCO₃⁻ subir sem mudar K. A tabela da questão Fuvest não foi recuperada com confiança, por isso não aparece na cena. |

As contas exibidas saem de funções puras (`chemistryElectroModels.ts` e
`chemistryEquilibriumModels.ts`), conferidas em
`chemistryQ5Immersion.test.tsx`. O mesmo teste confere os limites de tipografia
de cada etapa:

- título com até 11 caracteres;
- trilho com até 6;
- rótulo com até 20;
- nenhuma letra grega minúscula no kicker ou na unidade.

## Como foi conferido

- Playwright com o Chromium do ambiente (swiftshader), servidor local, `/visual?summary=…`.
- Os oito capítulos foram abertos em três combinações:
  - 834×1112 no tema caderno, com as cinco etapas e o cenário B da etapa 5;
  - 834×1112 no tema noite (botão "Ver em noite"), com a etapa 1 e a etapa 5 no cenário B;
  - 390×844 no tema caderno, com a etapa 1 e a etapa 5 no cenário B.
- O resultado está em `browser-evidence.json`. Para cada combinação:
  - `changed: true`, ou seja, duas capturas do canvas com 700 ms de intervalo
    diferem e a cena está em movimento;
  - `badChecks: []`, sem rolagem horizontal e sem marcador fora do canvas;
  - `errors: []`, sem erro de console nem de página.
  O resultado vale para as 24 combinações.
- Em `capturas/`, uma folha por capítulo:
  - na linha de cima, as cinco etapas e o cenário B em 834 px;
  - na linha de baixo, o tema noite e o celular.
- Duas legendas mudaram de lugar depois da primeira leitura das capturas:
  - "NO₃⁻ → Zn · K⁺ → Cu" (Daniell, etapa 4), que ficava sobre o voltímetro;
  - a coluna de NH₃ (Le Chatelier), que o marcador de toque cobria à direita do
    reator. Ela passou para a esquerda, e a entrada de N₂ passou para o fundo.
- O E2E `visual-refinement-continuation.spec.ts` trocou o capítulo de pilhas,
  que agora abre a cena imersiva, pelo de Dinâmica Climática de Geografia. O
  arquivo passou junto com `visual-recovery.spec.ts`: 14 de 14. O projeto mobile
  usou Chromium, porque o WebKit não está instalado no ambiente.

## Limites conhecidos

- Em Ionização, a fração ionizada fica exagerada na tela (1 molécula em 12)
  para ser visível. O valor real (1,3%) aparece na leitura.
- Em Daniell, etapa 4, a legenda da ponte salina passa sobre o vidro do béquer
  de zinco. Ela continua legível graças ao contorno.

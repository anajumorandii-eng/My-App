# Entrega Q — Redação R3 (texto)

Base: `origin/main` em `2fcbc2c5`. Trata o texto dos 27 capítulos R3 de
Redação: argumentação (quase-lógica, coerência externa e interna, auditório),
coesão (análise de problemas, referencial, sequencial), leitura da coletânea
(quatro capítulos), direitos humanos (duas gerações), proposta de intervenção
(atores, coerência, direitos humanos, viabilização), recursos argumentativos
(dados, atualidade, intertextualidade, múltiplos domínios, temas já
analisados, vozes prestigiadas), recursos linguísticos, redações na mídia,
refutação e concessão. Não promove aprovação editorial.

## Texto

Os 27 estavam em revisão 1, com cerca de 300 caracteres por seção. Agora são
135 seções de 900 a 1.100 caracteres (o padrão que a oficina confere), em `rev: 2`, aplicadas por
`scripts/aprofundar-resumo.py`. Cada capítulo explica o mecanismo com trechos
autorais declarados como tais, traz seis armadilhas com a correção junto e dois
problemas resolvidos. O primeiro problema continua respondendo à pergunta de
recuperação que já existia (os `expectedElements` não mudaram, para não
orfanar evidência registrada); o segundo pede diagnóstico e reescrita de um
trecho.

Nenhum trecho foi copiado de redação premiada nem de material de terceiros.
Os temas autorais são declarados como autorais; os do Enem são citados pelo
enunciado (2019, cinema; 2023, trabalho de cuidado).

Fatos conferidos, entre outros:
- Enem: desde a edição de 2017, por decisão judicial mantida pelo STF, o
  desrespeito aos direitos humanos deixou de zerar a redação e é penalizado
  na competência 5; trechos copiados da coletânea não contam como linhas.
- Constituição: art. 5º, 6º (alimentação incluída em 2010, transporte em
  2015), 196, 205, 225 e 227.
- Leis: 10.639/2003; Estatuto da Pessoa Idosa (2003); Maria da Penha (2006);
  12.305/2010 (resíduos sólidos); LGPD (2018); 13.935/2019 (psicólogos na
  educação básica); 15.100/2025 (celulares nas escolas).
- Censo 2022: 60 anos ou mais, 15,6% da população (10,8% em 2010).
- Obras: Perelman e Olbrechts-Tyteca (1958); Vasak (1979); *Vidas secas*
  (1938); *Quarto de despejo* (1960); *1984* (1949); *Eichmann em Jerusalém*
  (1963); Antunes, *O privilégio da servidão* (2018).

Onde o número recente é instável (vítimas de enchente, cobertura vacinal de
um ano específico), o texto descreve a tendência ou usa ordem de grandeza, e
o próprio capítulo de fatos da atualidade ensina esse cuidado.

## Derivados regenerados

Subir o `rev` muda os IDs de seção. Foram regenerados a matriz
(`npm run visual:matrix`, sem mudança), o inventário de qualidade (sem
mudança) e `docs/refinamento-visual-613-desafio/challenge-links.json`.

## O que falta

A cena. Os 27 seguem em `writingInstrumentLab.ts`, e a fila pede que mostrem
o efeito de uma decisão num trecho concreto, como a oficina do R1 e do R2
(`WritingOperations.tsx`). Isso é a próxima entrega.

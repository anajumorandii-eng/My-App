# Aquarelas de abertura das leituras

Cada capítulo de História, Geografia, Filosofia, Sociologia, Literatura,
Gramática, Entendimento de Texto, Inglês e Redação abre a Leitura Crivo com uma
ilustração da própria cena 3D (323 capítulos). Em Biologia, 14 capítulos abrem
com a escultura do atlas celular, sem aquarela, para não apagar a textura.

![Amostra](amostra.jpg)

- **Quem escolhe a arte:** `src/lib/readingChapterArt.ts`, pelo id do resumo
  (`data-print-chapter`), nunca pelo título. Ordem: capa preparada, recorte
  editorial já aprovado, arte do capítulo, caderno.
- **Borda transparente:** a mesma imagem assenta em Marfim, Sálvia e Noturno.

## Refazer

```bash
node scripts/aquarelas/capturar.cjs http://127.0.0.1:3000 /tmp/fotos scripts/aquarelas/atos.txt
bash scripts/aquarelas/pintar.sh /tmp/fotos public/reading/aquarelas
```

`atos.txt` guarda o ato escolhido; sem número, vale o do meio. Capítulo novo:
acrescente a linha, pinte e inclua o id em `src/lib/readingChapterArt.data.json`.
Para comparar os atos, use `<id> todos`. Trinta e quatro capítulos saíram do ato
do meio porque ele mostrava uma sala clara quase vazia ou cortava o assunto.

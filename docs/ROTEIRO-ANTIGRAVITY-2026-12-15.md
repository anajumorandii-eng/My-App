# Roteiro de continuidade — 15/12/2026

Para retomar o trabalho em outro agente (Antigravity) sem repetir nem desfazer o
que já foi feito. Leia antes `CLAUDE.md` e `AGENTS.md`: as regras de lá valem
para qualquer agente.

## 1. Antes de qualquer edição

```bash
git fetch origin main && git switch main && git pull --ff-only origin main
npm install
npm run lint   # tsc --noEmit; não há ESLint
npm test       # node:test e depois vitest; tem de terminar verde
git switch -c tipo/nome-curto
```

Confira as PRs abertas (`gh api repos/anajumorandii-eng/My-App/pulls`) para não
repetir trabalho.

## 2. Regras que não se negociam (resumo de `CLAUDE.md`)

- **O repositório é público.** Nunca commitar PDF de apostila ou de prova,
  texto extraído, frame de vídeo nem imagem com a marca d'água (nome, e-mail,
  CPF). `materiais-extraidos/` e `provas-extraidas/` ficam fora do Git.
- Enunciados e resoluções de terceiros não são copiados. Teoria, comentário e
  redação-modelo são escritos do zero.
- Não incluir nome nem versão de modelo de IA em commit, PR ou código.
- Não renomear as chaves `juju_*` do `localStorage`.
- O cronograma da estudante nunca entra no código.
- Antes de todo push: `npm run lint` limpo e `npm test` verde.
- O merge automático é permitido só com a PR completa e fora de rascunho,
  lint e testes verdes, CI que não esteja vermelho e nenhum conflito. Sem
  force-push.
- Tudo o que a estudante lê é em português do Brasil.

## 3. Estado em 15/12/2026

| Área | Estado |
| --- | --- |
| Unifesp em Provas e bancas | Integrada na PR #625: estratégia, teoria do 1º dia, 27 temas de discursiva (120 questões de 2021 a 2026) e 5 redações-modelo. A revisão automática achou um erro (hipercolesterolemia familiar estava como recessiva) e ele foi corrigido junto com este roteiro. |
| Repertórios (`/redacao`, aba Repertórios) | PR #627: 20 repertórios (pertinentes e coringas) com fato, função, encaixe em temas reais e trecho; nove modelos coringa (um por banca, três da Unifesp); lista do repertório de bolso proibido. Dados em `src/data/essayRepertoire.ts`, tela em `src/components/RepertoireBank.tsx`, teste em `src/lib/essayRepertoire.test.ts`. `/redacao?repertorio=<banca>` abre a aba na banca. |
| Cadernos (`/cadernos`) | PRs #619–#624: estilo Notas+, rejeição da palma (`PALM_MIN_PX = 70`), pressão das canetas (`inkPressure`), zoom por pinça e posição da barra. |
| Resumos | R3 de Redação (27 capítulos) e A1 (1) pendentes. Ver `docs/PLANO-GERAL-CRIVO-2026-10-03.md`. |

## 4. Fila, em ordem

### 4.1 Unifesp (prova em 17 e 18/12): prioridade máxima até lá

1. Abrir `/provas/unifesp` no navegador e passar por todas as abas:
   Estratégia, Matérias, Teoria (1º dia e discursivas) e Redação. Conferir que
   as tabelas em markdown e as fórmulas KaTeX aparecem certas (sem texto
   vermelho) e que o filtro da matéria Matemática funciona nas discursivas.
2. Revisar a correção científica dos temas de discursiva. O Codex já achou um
   erro de genética; vale outra leitura atenta, nesta ordem:
   - `src/data/examTheory/unifesp/discursivas-biologia.ts`
   - `src/data/examTheory/unifesp/discursivas-quimica.ts` (o exemplo de CaF₂
     tem um "…" num passo que pode ser limpo)
   - `src/data/examTheory/unifesp/discursivas-fisica.ts`
   - `src/data/examTheory/unifesp/discursivas-matematica.ts`
3. O teste `src/lib/examTheoryUnifesp.test.ts` garante a cobertura: toda
   questão real tem um tipo de cobrança e todas as fórmulas compilam. Se
   mexer num tema, rode esse teste.

### 4.2 Repertórios

- **Regra da Ana Júlia:** nada de repertório de bolso (Utopia, Bauman, "animal político", Constituição sem dado, Kant, Black Mirror, Durkheim). O teste recusa esses nomes.
- Todo repertório novo precisa de fato verificável (data ou número), do que ele prova, de encaixe em tema real com a frase de uso, de trecho de exemplo e de como ele vira de bolso. Um coringa precisa encaixar em pelo menos 3 temas diferentes.
- Próximos passos: temas reais de Fuvest, Unicamp, Unesp, UFMS e ENEM (hoje só Unifesp e Famerp têm a lista de temas no banco) e mais repertórios para eles. Confira cada fato antes de publicar: o Codex já achou um erro de conteúdo neste projeto.

### 4.3 Cadernos: canetas iguais às do Notas+

- Esperando capturas da Ana Júlia, Notas+ e Crivo lado a lado, uma por caneta.
- Com as capturas em mãos, ajustar em `src/lib/notebooks.ts` e
  `src/views/Cadernos.tsx` a espessura, a resposta à pressão e a opacidade de
  cada caneta.
- Se ela relatar que a tela não rola ou que a palma ainda risca, os pontos de
  entrada são `PALM_MIN_PX` e o `onPointerDown` de `Cadernos.tsx`. Os testes
  estão em `src/lib/notebooks.test.ts`.

### 4.4 Pendências antigas

- **Obras:** ciclos 2027–2029 e o ano escolhido no Perfil (`src/lib/courses.ts`
  e lista de obras).
- **Rotina semanal montada no app:** o editor é o da Agenda
  (`src/features/availability/`). Não criar outro editor.
- **Resumos R3 (Redação, 27) e A1 (1):** seguir o padrão de
  `scripts/aprofundar-resumo.py`, subir o `rev` de cada capítulo e regenerar a
  matriz visual (`npm run visual:matrix`).

## 5. Como fechar cada entrega

1. Lint e testes verdes.
2. Commit explicando o que mudou e o que estava errado antes.
3. Push da branch e abertura da PR.
4. Ler os comentários da revisão automática (Codex, Vercel) e corrigir o que
   for real. Só então fazer o merge, se as condições da seção 2 valerem.

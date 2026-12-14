# Relatório técnico de continuidade — 14/12/2026

Este é o ponto de partida para quem continua o trabalho a partir desta data (o
Codex). Leia antes `AGENTS.md` e `CLAUDE.md`: as regras de lá valem aqui.
Principais: o repositório é público, então nada de PDF ou texto de apostila e
nenhuma marca d'água (nome, e-mail, CPF). Os comentários de questão são
autorais. `npm run lint` e `npm test` precisam passar antes de todo push. O
merge só acontece quando a PR está completa, sem rascunho, com o CI verde e sem
conflito. Não ponha o nome de nenhum modelo em commit, PR ou código.

## 1. O que foi feito nesta sessão (todas as PRs em `main`, salvo indicação)

| PR | O quê | Onde olhar |
| --- | --- | --- |
| #601 | Unifesp 2022 e 2024: objetivas de línguas importadas das provas oficiais | `scripts/importar-expansao-oficial.ts`, `scripts/data/unifesp-*` |
| #602 | Unifesp 2026, 1º dia, com o gabarito transcrito | `gabaritos/`, `public/question-media/oficiais/` |
| #603 | Unifesp 2023, 1º dia, com o gabarito transcrito | idem |
| #604 | Aba **Cadernos** (`/cadernos`), escrita à mão livre no estilo GoodNotes/Notas+ | `src/views/Cadernos.tsx`, `src/lib/notebooks.ts`, `src/hooks/useNotebooks.ts` |
| #605 | Cadernos: importar PDF para anotar e inserir imagem. Os arquivos ficam no IndexedDB e em `notebooks/{id}/assets` | idem, com `useNotebooks.test.tsx` |
| #606 | Unesp 2020, 1ª fase V1: 88 questões com comentários autorais. O banco foi de 7.786 para 7.874 questões | `scripts/data/unesp-2020-v1-*.json`, `gabaritos/UNESP/unesp-2020-v1.txt` |
| #607 (aberta) | Obras: listas oficiais Fuvest e Comvest de **2028 e 2029** e campo **Ano do vestibular** no Perfil. A tela de Obras passa a filtrar por ciclo | `server/literary/seedCatalog.ts`, `src/lib/examCycle.ts`, `src/views/Obras.tsx`, `src/views/Perfil.tsx` |
| #608 (aberta) | Revisões abre no dia de hoje da semana recorrente da **Agenda** quando não há cronograma importado | `src/features/availability/routineDay.ts`, `src/views/Revisoes.tsx` |

Se #607 ou #608 ainda estiverem abertas, confira o CI e o conflito com `main`
e faça o merge pelas regras do `CLAUDE.md`. Não refaça o trabalho.

### Detalhes que importam para continuar

- **Ciclos de obras.** Cada `ExamRequirement` tem um `examCycle` ('2027',
  '2028', '2029'). O histórico nunca é sobrescrito: um ciclo novo ganha
  exigências novas com id `<obra>-<banca>-<ciclo>`.
  - O ciclo padrão sai de `defaultExamCycle()`: até janeiro vale o ano
    corrente; de fevereiro em diante, o ano seguinte. O valor é limitado a
    `KNOWN_EXAM_CYCLES`.
  - Quando sair a lista de 2030, acrescente o ciclo em `KNOWN_EXAM_CYCLES` e
    as exigências no seed.
- **Obras novas sem edição.** As 11 obras ficam em `PENDING_MATERIAL_WORKS`:
  Conselhos à minha filha, João Miguel, Dom Casmurro, Nós matamos o cão
  tinhoso!, Incidente em Antares, O direito à literatura, O quinze, Quarenta
  dias, Broquéis, Lésbia e Chá do príncipe.
  - A rota `/seed` grava `ALL_SEED_WORKS`.
  - **Ação manual depois do merge de #607:** clicar em "Semear" em
    `/admin/obras`. Sem isso, o Firestore não recebe as obras novas e as listas
    de 2028/2029 ficam vazias.
- **Rotina.** O editor da rotina é um só, o da Agenda ("Semana recorrente",
  documento `weeklySchedule`). Não crie um segundo editor nem outro documento.
  O cronograma importado (`users/{uid}/data/studyPlan`) continua tendo
  precedência e nunca entra no código.
- **Cadernos.** O traço é vetor e fica uma página por documento no Firestore. Os
  assets sobem antes das páginas. Há dois testes de regressão:
  - fila de assets restaurada na recuperação;
  - inserção de imagem usando o commit atual.
- **Importação de provas.** Em `excludedNumbers` entram só questões anuladas.
  Os capítulos precisam bater com os nomes do currículo. Remova hifens moles.
  Confira os expoentes, que a extração do PDF perde (10⁵, cm³, Cu²⁺).
- **CI.** Uma falha em `apt-get` com 403 em packages.microsoft.com é de
  infraestrutura. Rode os jobs falhos de novo **uma vez**. Não pule testes.

## 2. Próximos passos fora do motor do app

São tarefas de conteúdo e curadoria, que não mexem em arquitetura, rotas, IA nem
persistência.

### 2.1 Flashcards das obras novas (prioridade alta)

**Atualização (PR desta data, após #609):** feitos 20 cartões autorais cada para
Dom Casmurro, Memórias Póstumas de Brás Cubas, O Quinze, Incidente em Antares e
O Direito à Literatura (`source: 'crivo_autoral'`, ids `crivo_<sigla>_NN`). A
tela já filtra pelo ano do Perfil: o ciclo de cada baralho fica em
`src/lib/obraFlashcardCycles.ts`, e o teste confere esse mapa contra as
exigências do seed. **Toda obra nova com cartões precisa entrar nesse mapa**,
senão ela aparece só em "Obras fora da lista deste ano". O segundo lote
acrescentou Os Funerais da Mamãe Grande, No Seu Pescoço, Broquéis e Nós Matamos
o Cão Tinhoso! (20 cada). O terceiro lote acrescentou Canções escolhidas, Prosas
seguidas de odes mínimas e Gonzaga de Sá (a partir dos dossiês do app), mais
Conselhos à minha filha, Lésbia, Quarenta dias e João Miguel (a partir de
artigos acadêmicos sobre as obras), 20 cada. Os de Conselhos à minha filha foram
reescritos depois a partir do texto integral (edição gratuita da Câmara dos
Deputados, 2026, Coleção Vozes Femininas). Chá do príncipe ganhou 20 cartões escritos a partir da leitura
do livro (edição Ímã, 2021). Todas as oito obras novas foram conferidas no texto. Confira cada fato na obra: não escreva cartão de obra que não leu.

- **Onde estão:** os flashcards de obras vêm de `public/flashcards/obras.json`
  (`loadObraFlashcards`, em `src/lib/flashcardContent.ts`). Formato de cada
  cartão: `{ id, work, front, back, tags, source }`.
- **O que existe hoje (228 cartões):**
  - as 9 obras da Fuvest 2027, com 20 a 30 cartões cada;
  - sobras de listas antigas, como Romanceiro da Inconfidência, O Ateneu e
    Quincas Borba;
  - **nenhum** cartão das obras da Unicamp.
- **O que falta:**
  1. As 11 obras novas de 2028/2029 (lista na seção 1).
  2. As obras da Unicamp que seguem em 2028/2029: Brás Cubas, Canções
     escolhidas (14 letras), Os funerais da Mamãe Grande, Prosas seguidas de
     odes mínimas, Vida e morte de M. J. Gonzaga de Sá e No seu pescoço.
- **Como fazer:** de 20 a 30 cartões por obra, cobrindo enredo e estrutura,
  personagens, forma (foco narrativo e gênero), contexto e trechos-chave com
  análise.
  - O texto é autoral. Não copie resumo de cursinho nem a resolução de
    apostila.
  - O campo `work` usa o título exato do catálogo (`seedCatalog.ts`).
- **Atenção a nomes inconsistentes:** "Caminho das Pedras" no json contra
  "Caminho de pedras" no catálogo. Se a tela casa cartões e obra pelo título,
  normalize.
- **Filtro por ciclo:** depois de criar os cartões, a tela
  `ObrasObrigatorias.tsx` deve filtrar pelo ciclo do Perfil
  (`resolveExamCycle(profile.targetExamYear)`), como já faz `Obras.tsx`.
  Hoje ela mostra todos os cartões.
- Atualize `src/data/flashcardDeckCounts.json` se os testes de contagem
  reclamarem.

### 2.2 Dossiês das obras novas

`src/data/obras/dossies/<workId>.json` existe só para as 18 obras de 2027.
Crie os 11 que faltam, um para cada obra nova, no mesmo formato. Os testes
de `ObraDetalhe.dossier.test.tsx` mostram o que é exigido, como fontes com
URL oficial.

### 2.3 Material-fonte das obras novas

Envie as edições pelo painel `/admin/obras`, uma por obra, com hash real. Ao
cadastrar uma edição, tire a obra de `PENDING_MATERIAL_WORKS`, passe-a para
`SEED_WORKS` com `SEED_EDITIONS` e ajuste `seedCatalog.test.ts`. Use apenas
material da própria Ana Júlia ou de domínio público. Nada de PDF no
repositório.

### 2.4 Textos fixos em "2027"

Revise os textos que citam o ciclo 2027 como se fosse o vigente. Uma busca
por `2027` acha os principais:
- `src/data/literaryWorks.ts`;
- `src/data/examPlaybooks.ts` (lista Fuvest 2027);
- `src/data/examTheory/fuvest/discursivas.ts`;
- `src/components/FuvestCurrentRules.tsx`;
- `src/data/studyProtocols.ts`.

Regras e formatos de prova só mudam quando o edital novo sair: não invente o
de 2028. Onde fizer sentido, troque a frase fixa pelo ciclo do Perfil.

### 2.5 Banco de questões (importações oficiais)

- **Unesp 2022:** importar pelo mesmo fluxo de #606
  (`scripts/importar-expansao-oficial.ts`, gabarito em `gabaritos/UNESP/`,
  páginas em WebP passando por `scripts/conferir-marca-dagua.py`).
- **Questões pré-2019 da Unesp:** são 199, vindas da apostila, e falta ligá-las
  às provas oficiais.
- **Outras bancas e anos ausentes:** confira em `docs/auditoria-*` e no
  `officialExamBatches.test.ts`.
- **Bloqueios conhecidos:**
  - os sites da Vunesp e da Unifesp bloqueiam robôs: não tente contornar;
  - não use a Wayback Machine;
  - peça o PDF à Ana Júlia.

### 2.6 Resumos — Redação R3

Faltam 27 capítulos de Redação no lote R3, que ainda estão em revisão 1. Siga o
padrão de `scripts/aprofundar-resumo.py`:
- 900 a 1.100 caracteres por seção;
- 5 ou 6 pegadinhas, cada uma com a correção;
- 2 problemas de prática;
- **subir o `rev`**.

Depois regenere a matriz visual e o inventário (comandos no `CLAUDE.md`, seção
Oficina de redação). Esta é a próxima entrega editorial do plano em
`docs/PLANO-GERAL-CRIVO-2026-10-03.md`.

### 2.7 Rotina do próximo ano (uso, não código)

A Ana Júlia vai refazer o cursinho em 2027. Basta ajustar a "Semana recorrente"
na Agenda com os horários novos. O botão "Carregar rotina do cronograma"
preenche um modelo editável. Se ela importar um cronograma novo, use
`scripts/importar-cronograma.mts` com o JSON **fora** do repositório.

## 3. Como conferir o estado ao retomar

```bash
git fetch origin main && git switch main && git pull --ff-only origin main
npm run lint && npm test
gh api "repos/anajumorandii-eng/My-App/pulls?state=open" --jq '.[]|"\(.number) \(.title)"'
```

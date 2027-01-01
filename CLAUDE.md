# My Crivo

My Crivo é o produto deste repositório (`anajumorandii-eng/My-App`). A interface
também usa a forma curta Crivo, e o assistente de IA se chama CRIVO. Para escolher
a ferramenta para interface, cena interativa ou vídeo, consulte o quadro em
`AGENTS.md`.

App de estudo para vestibulares de Medicina e de Direito (Fuvest, Unicamp,
Unesp, Famerp, Unifesp, UFMS, ENEM). O curso-alvo sai do Perfil e é lido por
`src/lib/courses.ts`; o plano da expansão está em
`docs/expansao-ufms-direito-2026-11-30/README.md`.
React 19 + TypeScript + Vite no cliente, Express no servidor,
Firestore para os dados da estudante.

A estudante é a Ana Júlia. **O assistente de IA do app se chama CRIVO** — nunca
JUJU, nome antigo que já foi removido de todos os prompts e telas. As únicas
sobras de `juju_` são chaves de `localStorage` — `juju_summary_progress_v1`,
`juju_summary_mode`, `juju_onboarding`, `juju-essay-theme`, `juju-essay-draft` e
`juju-essay-rewrite`; renomeá-las apagaria progresso real da estudante sem mudar
nada visível, então **deixe como estão**. A lista antes citava três das seis, o
que era pior que não citar nenhuma: dava a entender que as outras podiam ser
renomeadas.

## Estado atual e precedência — auditoria de 05/10/2026

Base confirmada com `origin/main`: `baa56d9` (30/11/2026).
A Entrega E/Gramática foi integrada na PR #260; isolamento de Resumos e contraste na PR #261. A Entrega F (oito fundamentos de Literatura) foi integrada na PR #262. A Entrega G (século XIX) foi integrada na PR #263. A Entrega H (Machado e Modernismo até 30) foi integrada na PR #264. A Entrega I (45-1980) foi integrada na PR #266. A Entrega J (Literatura final) foi integrada na PR #267. A Entrega K (Sociologia do H3) foi integrada na PR #268. As Entregas L (19 de Filosofia) e N (12 de Sociologia do H2), que encerram Humanas, foram integradas juntas na PR #269. A Entrega O tratou os 16 capítulos R1 de Redação (`docs/visual-integral-2026-10-06/entrega-o/README.md`). A Entrega P (15 capítulos R2) foi integrada na PR #499, com evidências em `docs/visual-integral-2026-11-30/entrega-p/README.md`. A fonte operacional é
`docs/PLANO-GERAL-CRIVO-2026-10-03.md` + `docs/FILA-VISUAL-2026-10-03.json`;
as filas históricas da continuidade não são tarefas novas.

- 613 capítulos de resumo com representação: 7 experimentos, 43 pranchas,
  376 instrumentos e 187 cenas. O catálogo do Visual tem 634 entradas: as 21
  a mais são capítulos de Atualidades (`atu-*`) sem artefato próprio, que
  recebem o aviso como lacuna honesta. Isso mede presença, não aprovação
  editorial.
- 612 resumos profundos: 531 em revisão 2, 78 em revisão 3 e três em revisão 4.
  O texto do R3 (27 de Redação) foi aprofundado na Entrega Q
  (`docs/visual-integral-2026-12-16/entrega-q/README.md`).
- Fila: 298 achados tratados, nenhum pendente, 315 mecanismos preservados. O A1
  (COP30) foi o último (`docs/visual-integral-2026-12-17/a1/README.md`).
- Inventário formal (634 linhas): 553 não revisados, 81 em validação, zero
  aprovações registradas. Não promover aprovação por contagem ou teste
  automático.
- Humanas (H1, H2, H3) sem pendências na proposta. R1 tratado na Entrega O e R2
  na Entrega P (#499). R3 tratado na Entrega Q (texto e oficina) e A1 tratado; a fila está vazia. Defeitos confirmados de persistência/acessibilidade podem
  receber prioridade, conforme o plano geral.
- A personalização visual vigente abrange **todas as matérias**. O escopo antigo
  limitado a Ciências foi substituído; seus números abaixo são históricos.

## Regras que não se negociam

**O repositório é público.** As apostilas em PDF trazem, no rodapé de cada
página, uma marca d'água com o nome, o e-mail e o CPF da licenciada. Nada disso
pode chegar a um commit, nem como texto nem como pixel.

- Não commite o texto extraído nem os PDFs das apostilas. `materiais-extraidos/`
  e `provas-extraidas/` estão no `.gitignore` por isso.
- Toda imagem de página que vai para `public/question-media/` passa por
  `scripts/conferir-marca-dagua.py`, que roda OCR só na faixa inferior e em modo
  de linha única. Rodar OCR na página inteira não acha a marca e daria uma
  checagem que passa sempre — por isso existe a flag `--provar`, que roda contra
  uma página inteira e falha se a checagem *não* acusar.
- As resoluções escritas das apostilas são conteúdo de terceiros. Comentários de
  questão são escritos do zero, nunca copiados.

**Nunca inclua identificador de modelo** (Opus, Sonnet, Claude, nomes de versão)
em mensagem de commit, título ou corpo de PR, comentário de código ou qualquer
outro artefato que vá para o repositório. Isso vale só para a conversa.

**Trabalhe em branches e abra PR automaticamente.** A instrução posterior da
Ana Júlia, reafirmada em 03/10/2026, autoriza publicar alterações em outra
branch e abrir PR sem pedir confirmação novamente. Ela substitui a decisão
de trabalhar somente na `main` de 14/09/2026.

**Merge automático é permitido** (Ana Júlia, 30/11/2026), e substitui a
proibição anterior. Antes de fazer o merge de uma PR, todas estas condições
precisam valer:
- a implementação está completa, e a PR não é rascunho;
- `npm run lint` está limpo e `npm test` está verde no commit final;
- o CI da PR não está vermelho;
- não há conflito com a `main`.

Se faltar qualquer uma delas, a PR fica aberta e o bloqueio é registrado.
PR em rascunho, aberta como checkpoint de trabalho incompleto, nunca recebe
merge.

Antes de editar, atualize e audite `origin/main` e confira PRs abertas para
não repetir nem sobrescrever trabalho recente. Preserve alterações locais.

```bash
git fetch origin main
git switch main
git pull --ff-only origin main
git switch -c fix/nome-da-correcao
```

**Antes de todo push:** `npm run lint` limpo e `npm test` verde.

**Checkpoints também devem chegar ao remoto.** Instrução da Ana Júlia em
07/10/2026: salvar somente no workspace não atende ao pedido de salvar o
trabalho. Concluir as verificações obrigatórias, enviar a branch e abrir ou
atualizar PR em rascunho quando a implementação estiver incompleta. Não
encerrar como salvo apenas localmente; registrar qualquer bloqueio real de
envio e o ponto exato de retomada. Checkpoint em rascunho não recebe merge.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o app em http://localhost:3000 (cliente e servidor juntos) |
| `npm run lint` | `tsc --noEmit` — é este o lint do projeto, não há ESLint |
| `npm test` | `test:node` (node:test, servidor e libs) e depois `test:vitest` (React) |
| `npm run build` | Build de produção do cliente e bundle do servidor |

Para conferir mudança visual, use Playwright com o Chromium já instalado no
ambiente — **não rode `playwright install`**. Nesta auditoria, o executável é
`/usr/bin/chromium`; se indisponível, procure o build em `/opt/pw-browsers/`:


```js
chromium.launch({ executablePath: '/opt/pw-browsers/chromium-<build>/chrome-linux/chrome',
                  args: ['--no-sandbox'] })
```

O caminho e o número do build mudam conforme o ambiente e podem não bater com o que o
`@playwright/test` do projeto espera — confira com `ls /opt/pw-browsers/` e passe
o caminho explicitamente, em vez de deixar o Playwright procurar sozinho.

O modal de onboarding bloqueia a tela; contorne com
`localStorage.setItem('juju_onboarding', 'true')` num `addInitScript`. iPad em
retrato é 834×1112, em paisagem 1366×900.

### O que há em `.claude/`

- `hooks/session-start.sh` roda `npm install` antes de a sessão começar, só no
  ambiente remoto. Sem ele, uma sessão na web abre sem `node_modules` e os dois
  comandos obrigatórios **falham se passando por sucesso**: `npm run lint` morre
  com `MODULE_NOT_FOUND` em vez de erro de tipo, e `npm test` para em
  `tsx: not found` sem rodar um teste sequer.
- `settings.json` registra esse hook e autoriza instalação local (`npm install`,
  `npm ci`), lint/testes/build, leitura Git (`status`, `diff`, `log`, `show`)
  e, a pedido da Ana Júlia em 21/11/2026, o fluxo de branch (`add`, `commit`,
  `push`, `fetch`, `pull`, `switch`, `checkout`, `branch`, `merge`): sem isso o
  verificador do modo automático recusava commits já autorizados por ela.
- `skills/` tem as 36 skills do projeto no formato que o Claude Code lê. Elas
  vivem também em `.agents/skills/`, que é o formato do Codex, e
  `skills-lock.json` continua sendo a fonte da verdade — o README de
  `.claude/skills/` explica como manter as duas cópias iguais.

## Banco de questões

`public/questions.json` guarda 10.030 questões e é mesclado por id com o
Firestore em `src/hooks/useQuestions.ts`. Questões vindas de apostila carregam
`originalPages: {url, page}[]`, apontando para recortes WebP em
`public/question-media/apostilas/<colecao>/<id>-p<N>.webp`.

Os scripts que editam o banco recusam entrada inválida em vez de gravar pela
metade — respeite isso, não contorne:

- `scripts/aplicar-comentarios.py` — aplica `{id: comentario}`; avisa e pula id
  desconhecido.
- `scripts/recuperar-enunciado.py` — aplica `{id: {prompt, options, explanation,
  correct?}}`; recusa id inexistente e letra de alternativa inexistente, e
  registra toda troca de gabarito. O campo `correct` só deve ser usado quando a
  resolução for inequívoca e a chave impressa divergir dela.
- `scripts/conferir-marca-dagua.py` — descrito acima.

**Quando a imagem não permite reconstruir o enunciado, diga isso no enunciado.**
`ap_mat_fuvest_110` é o precedente: a primeira equação do sistema ficou fora do
recorte, então o enunciado declara o fato e o comentário ensina o método sem
inventar a equação que falta. Inventar conteúdo para tapar buraco é pior que o
buraco.

As 90 questões `fuvest_2025_q*` tiveram seus enunciados restaurados em
01/10/2026; 88 possuem alternativas textuais e as questões 60 e 69 preservam
as alternativas gráficas na página original. Não repetir a recuperação nem
substituir alternativas gráficas por conteúdo inventado. Referência:
`docs/REVISAO-CONTEUDO-CIENCIAS-2026-10-01.md`.

## Resumos profundos

`src/data/deepSummaryContent.json` guarda 612 capítulos, cada um com 5 seções
(`title` + `content`) e uma pergunta de `recall`. `src/data/applyDeepSummaries.ts`
mescla esse conteúdo com o currículo de `src/data/summaryCurriculum.ts` e atribui
estágio pedagógico e profundidade a cada seção, na ordem
`intuicao, conceito, aplicacao, estrategia, exercicio`.

**Os arrays `stages` e `depths` têm 5 posições.** Os 612 registros de
`deepSummaryContent.json` têm cinco seções. O catálogo interativo tem 613 IDs,
incluindo COP30 fora desse corpus. Ao alterar a quantidade de seções, conferir
seu estágio no catálogo aplicado; testes devem contar os nós do capítulo.

### Aprofundamento em curso

O padrão aprovado pela Ana Júlia, aplicado por `scripts/aprofundar-resumo.py`:

- **900 a 1.100 caracteres por seção**, contra os ~350 originais. O script recusa
  seção abaixo de 800 caracteres ou mais curta que a versão atual — aprofundar
  nunca encurta.
- Explicar o **mecanismo por inteiro**, não apresentá-lo. De onde vem cada
  número, por que a adaptação funciona.
- Números e nomes concretos (a transferência de 10% entre níveis tróficos, os
  420 ppm da curva de Keeling, o padrão 9+2 do axonema).
- Seção de pegadinhas com **5 ou 6 itens**, cada um com a correção junto, não só
  o apontamento.
- Seção de prática com **dois problemas**, o segundo mais analítico, no nível da
  2ª fase.

Cada capítulo reescrito recebe `rev: 2`, e `applyDeepSummaries.ts` põe essa
revisão no id das seções (`-editorial-v${rev}-`). **É isso que impede o
progresso de leitura dos 612 capítulos de zerar** a cada mudança de texto: só o
capítulo que mudou volta a pedir leitura. Ao reescrever, sempre suba o `rev`.

Estado após a Entrega Q: os 612 têm aprofundamento (531 em revisão 2, 78 em
revisão 3 e três em revisão 4). O R3 de Redação (27) foi o último, depois dos
16 de R1 e dos 15 de R2; Literatura (37), Filosofia (35) e Sociologia (27) foram tratadas. Executar
junto à fila visual por ID; LG3 continua; fundamentos (F, #262), século XIX
(G, #263) Machado/Modernismo até 30 (H, #264), 45-1980 (I, #266) e os finais (J, #267) já foram tratados. Reconciliar a integração de K antes de repetir os capítulos. Não repetir Gramática.

## Visual

A aba `/visual` (`src/views/Visual.tsx`) transforma um capítulo de resumo em
prancha de relações, com três modos: Explorar, Testar e Reconstruir. As regras
ficam em `src/lib/visualStudy.ts`, módulo puro, sem React, para rodar em
`node:test`. A especificação completa está em `docs/visual/README.md`. O padrão
vinculante está em `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md`; toda prancha nova
e toda alteração na interface precisam cumpri-lo.

O mapa não é um dado novo: os nós saem das cinco seções do capítulo, as arestas
saem da sequência fixa de estágios, e as relações avaliáveis saem de
`retrieval[0].expectedElements`. Nada disso é gravado — é derivado a cada
render.

### Pranchas ilustradas

A tela só abre a prancha de um capítulo que tenha **cena autoral própria**. Quem
não tem recebe o aviso de "prancha necessária" — e isso é escolha, não lacuna:
reutilizar a ilustração de outro assunto para preencher a tela é o mesmo erro de
inventar enunciado para tapar buraco (`ap_mat_fuvest_110`).

Quais capítulos têm prancha, e qual, sai de `src/views/visual-boards/registry.ts`.
Antes era uma condição solta dentro de `Visual.tsx`, que exigiria um `if` novo a
cada conteúdo desenhado. O registro é também o inventário do que já foi
ilustrado, e `registry.test.ts` cobre o que o tipo não pega: prancha que nenhum
capítulo alcança (escrita e nunca exibida), prancha de uma matéria casando com
capítulo de outra, e a recusa de emprestar ilustração alheia.

**A cena é desenhada em SVG no componente, nunca um arquivo de imagem.** Não é
preferência de estilo: `adiabatic-piston.webp` e `knowledge-landscape.webp`
existiam, respondiam 200 e decodificavam sem erro — e tinham 100% dos pixels em
`rgba(0,0,0,0)`. A prancha reservava 360×360 e não desenhava nada, e nenhum
teste pegou, porque a imagem carregava. Um raster também não acompanha o tema,
não reage ao nó selecionado e não anima, que é o que a tela precisa.

`BoardShell` e `boardPair` existem para que a cena seja a única coisa que muda de
uma prancha para outra. **O par de cartões sai sempre dos nós 1 e 2 do mapa**: se
uma prancha pegasse o nó 3 e outra o último, o mesmo estado apareceria em
posições diferentes e a leitura de cor deixaria de significar o mesmo entre
capítulos.

Escopo vigente: **613 capítulos de todas as matérias**, com artefato fiel ao
mecanismo específico. Literatura e Gramática pedem operações de leitura e
transformações em exemplos próprios. A decisão antiga limitada aos 288
capítulos de Ciências/Matemática foi superada pela expansão e pelos lotes
atuais; não serve para recusar as outras matérias.

Registro histórico desta arquitetura: 27 pranchas cobriam 39 dos 288
capítulos então priorizados, 14 com anotação manuscrita. O inventário atual é
a matriz gerada, com 43 capítulos cuja representação primária é prancha.
**As pranchas desse registro usavam o `BoardShell`** —
a `AdiabaticBoard` era a última que não usava, escrita antes da casca existir, e
por isso não recebia nenhuma melhoria feita nela.

**Desenhar prancha não é caminho para cobertura.** A auditoria do registro
mostrou que 18 das 26 pranchas então existentes alcançavam **exatamente um**
capítulo: o currículo
tem um capítulo por fenômeno, então a premissa de que uma prancha "continua
valendo para o capítulo que trate do mesmo fenômeno" quase nunca se realiza.
Alargar palavra-chave também não resolve — a varredura dos 251 capítulos do
escopo sem prancha achou um único casamento perdido de verdade
(`fis-termologia-calor`, já corrigido). Os outros 250, mais os 325 fora do
escopo, precisam de outra resposta que não seja cena autoral.

**O aviso é uma peça da tela, nunca a tela.** Havia um `return` antecipado em
`Visual.tsx` que, sem prancha, descartava mapa, três modos e diagnóstico junto
com a ilustração — em 576 dos 613 capítulos a aba inteira virava um parágrafo
explicando que não havia nada. Hoje a tela resolve a prancha
por `resolveVisualRepresentation` e renderiza o resto sempre. O resolvedor
vigente, que hoje escolhe só o **Esquema**, prioriza experimento exato, prancha, instrumento e cena; cenas autorais
dos IDs de História/Geografia em `HG_AUTHORED_IDS` têm precedência explícita.

### A tela inteira como lugar

Pedido da Ana Júlia em 29/12/2026: "não quero que seja um bloco na tela, quero
que tudo faça parte". Capítulo com narrativa ou mergulho (`temLugar`) não tem
cartão de cena: o canvas é o fundo da janela (`.nv-camada`, em portal), e o
topo, o menu, a barra, a leitura, Testar e Reconstruir leem a cor do ato em
`--lugar-veu` e `--lugar-luz` (`src/views/visual-narrativa/lugar.ts` e
`Lugar.css`). Regras que decorrem disso:

- A cena mora fora do painel do modo. Trocar de modo não remonta nada; em
  Testar, Reconstruir e Esquema ela fica atrás, desfocada, parada e sem rótulo.
- Texto novo nessas telas se apoia na sombra da cena, sem caixa própria. Use os
  tokens `--vs-*`/`--amb-*`, já refeitos a partir do lugar, e não cor fixa.
- **Órgão ou objeto que ela conhece de foto usa modelo 3D anatômico, nunca
  forma feita por fórmula.** O coração modelado com bolas e canos foi recusado
  em 30/12/2026 ("ficou horrível"). Os modelos ficam em `public/visual/orgaos/`,
  só com licença CC BY ou CC0 (as NC ficam de fora), passam por
  `scripts/preparar-modelo-visual.py` e recebem a luz do lugar em `tecido`
  (`mapa`, `mapaRelevo`). O crédito vai em ATTRIBUTION.md e em
  `CREDITO_DO_ORGAO`, que aparece na tela. Fórmula segue valendo para o
  microscópico: célula, membrana, molécula.
- Os 613 capítulos têm tela inteira (`visual-narrativa/lugares.ts`), e
  `Visual.test.tsx` exige isso. Cena nova em cartão é regressão: as antigas
  (`visual-immersive/`, `visual-optics/` e os modelos espaciais) foram apagadas.

### Pranchas manipuláveis

`src/views/visual-instruments/` é o irmão do registro de cenas autorais, e é
consultado **depois** dele: desenho à mão sempre ganha do instrumento genérico.

A diferença entre os dois é de economia. Cena autoral atende 1 capítulo; um
instrumento atende dezenas, porque muitos capítulos compartilham o mesmo
*objeto* mesmo tendo fenômenos diferentes. O plano cartesiano de
`src/lib/curveFamilies.ts` (módulo puro, em `node:test`) serve treze capítulos de
Matemática em sete famílias — afim, quadrática, exponencial, logarítmica,
senoidal, modular e polinomial.

**A regra de não emprestar ilustração continua valendo, e é ela que limita o
registro:** o instrumento só entra onde ele é o objeto do capítulo. "Função
Quadrática" recebe a parábola porque a parábola é o assunto; "Determinantes" e
"Prismas" não recebem nada e seguem no aviso até existir instrumento de matriz e
de sólido. `registry.test.ts` nomeia esses três capítulos.

O instrumento usa o `BoardShell` de propósito: enquadramento, par de cartões dos
nós 1 e 2 e leitura de cor por estado ficam idênticos aos da cena desenhada. Só
a cena muda — que é o contrato que o `BoardShell` existe para garantir.

Estado: os 83 capítulos de Matemática têm artefato próprio — 71 instrumentos,
11 pranchas autorais e 1 experimento (a contagem sai de
`docs/visual-personalizado/18-matriz-cobertura.md`, regenerada por
`npm run visual:matrix`). Plano analítico, figura plana, sólido, contagem e
probabilidade, matriz e estatística, que esta seção listava como faltantes, já
existem. Várias famílias ainda servem mais de um capítulo; quando isso acontece,
título e leitura central precisam ser do capítulo, não da família — foi o
defeito de "Inversão de Funções" abrindo "Função logarítmica".

**O par de cartões é do `boardPair`, texto e cor.** 23 instrumentos escreviam no
cartão o texto do nó 0 enquanto o `boardPair` coloria ali o nó 1.
`pairContract.test.tsx` renderiza todo instrumento registrado e falha se isso
voltar.

### Oficina de redação

`src/views/visual-instruments/WritingOperations.tsx` atende R1, R2 e R3 (58
capítulos). Cada estado cita literalmente uma seção do resumo
(`WritingOperations.test.tsx` confere a âncora), e a cena mostra o efeito de
uma decisão sobre um trecho: versões do mesmo trecho, notas por competência,
corte do mapa de ideias, proporção da introdução, marcas da redação-modelo.
Cena que só nomeia fatores ("quem lê / voz / função / efeito") foi o achado
que tirou esses capítulos de `writingInstrumentLab.ts`; o R3 saiu na Entrega Q,
e o laboratório não é mais alcançado pelo registro.

- **A cena é remontada a cada estado** (`key={state}`). Dois estados seguidos
  com versões reaproveitavam o índice escolhido, e o índice 2 num estado de
  duas versões quebrava a tela.
- **Botão interno não pode ter o nome de um estado.** O teste e a leitura por
  leitor de tela procuram o estado pelo nome; "Tese" como versão e como
  estado era ambíguo.
- **Projeto de Texto saiu do experimento exato `argument`.** O experimento
  vence o instrumento no resolvedor, e a lista de parágrafos escondia a
  oficina. Ao trocar a representação, regenere a matriz (`npm run
  visual:matrix`), o inventário (`UPDATE_VISUAL_QUALITY=1 npx vitest run
  src/views/visualQuality.test.ts`) e `challenge-links.json`; subir o `rev`
  muda os IDs de seção, e os testes desses arquivos falham até isso.
- Para capturar, a tela abre na **Cena 3D**; a oficina fica no botão
  **Esquema**.

### Anotação manuscrita

`SceneNote` (cenas autorais) e `Family.annotations` (instrumento) põem rótulo à
mão com seta curva até o ponto comentado. Não é enfeite: a referência aprovada
pela Ana Júlia não rotula eixo, rotula **achado**.

- **No instrumento a âncora é calculada**, então a anotação anda com o parâmetro:
  subir o vértice move o rótulo do vértice, e quando a raiz deixa de existir o
  texto vira "não cruza o eixo" em vez de apontar para o vazio. A cúbica tem
  busca de raiz por bisseção (`primeiraRaiz`) só para a seta aterrissar onde a
  curva cruza de fato.
- **O clamp mora no `SceneNote`**, não em cada cena: o texto cresce para os dois
  lados da âncora e vaza do viewBox em legenda comprida.
- **Nem toda cena precisa de anotação.** `QuadraticBoard`, `ExponentialBoard`,
  `LogarithmBoard`, `CircuitBoard`, `KinematicsBoard` e `MendelBoard` já rotulam
  vértice, raízes, Δ, o cruzamento, a área sob a curva e as classes do quadro de
  Punnett. Anotar o que a cena já diz é ruído, pela mesma régua dos comentários
  de código. A anotação rende onde há **processo** — pistão, curva de
  aquecimento, pirâmide, onda, lente, membrana —, não onde há tabela já legendada.
- **`npx tsx scripts/conferir-anotacoes.mts` confere todas de uma vez.** Ele
  descobre sozinho qual capítulo abre cada prancha, e compara a caixa de cada
  anotação com a dos vizinhos da cena — texto, retângulo, círculo, polilinha —
  além da moldura. Foi ele que achou a colisão da pirâmide trófica com o nível
  de baixo, que eu tinha posicionado por estimativa errada da largura.
- **Lado vazio, não lado bonito.** Quando a parábola não cruza o eixo, ela está
  inteira de um lado dele, e o outro é o único pedaço do quadro garantidamente
  livre. Foi assim que o rótulo parou de cair em cima do braço da curva.

**`Kalam` era declarada e nunca carregada.** O `Visual.css` pede a fonte
manuscrita no título de toda prancha desde sempre, mas o `index.html` só pedia
Newsreader e Inter ao servidor de fontes: a família caía calada no serif. Mesma
família de defeito do `.webp` transparente — declarado, aparentemente certo, sem
efeito. Ao mexer em tipografia aqui, confira que a família está no `<link>`.

**Fontes precisam ser conferidas por ambiente.** Houve sessões remotas em que
`fonts.googleapis.com` estava bloqueado e as capturas usavam fallback. Não
presuma que isso ainda ocorre. Se `document.fonts` está vazio,
`document.fonts.check()` pode devolver `true` sem comprovar o carregamento.
Confira a requisição, os FontFace carregados e a fonte efetiva nas capturas.

### Cadeia de conceitos

`src/views/ConceptChain.tsx` desenha os nós do capítulo em fileira, com o estado
de cada elo. A referência traz isso como "Q = 0 → Trabalho → Energia interna →
Temperatura"; aqui a sequência não foi inventada, são os nós do mapa na ordem
fixa de estágios.

Vive **fora** do `BoardShell`, na tela: assim vale para as 27 pranchas, para o
instrumento e também para o capítulo que só tem o aviso — que é justamente quem
mais precisa de alguma estrutura visível.

Em Reconstruir, o elo cujo vínculo o diagnóstico escondeu vira `?`. **É leitura,
não uma segunda porta de resposta**: a reconstrução continua acontecendo no
formulário abaixo, com a mesma avaliação de sempre. Duas portas fariam o mapa e o
Caderno discordarem sobre a mesma aluna.

### Zoom da cena

`SceneViewport`, dentro do `BoardShell`, dá ampliação e arraste a toda cena. Duas
regras que não são preferência:

- **Os botões existem mesmo havendo pinça.** Pinça não é alcançável por teclado
  nem por mouse, e o gesto sozinho deixaria a ampliação fora do alcance de parte
  das pessoas.
- **O arraste ignora evento vindo de `input`, `button`, `select`, `textarea` ou
  link.** A cena do instrumento tem cursores de parâmetro dentro: sem a guarda,
  mexer no parâmetro arrastava a prancha junto.

As legendas de `sceneNotes` moram dentro da janela do zoom, não no wrap — o wrap
termina numa barra de controles e a legenda de baixo caía em cima da dica de
gesto.

### Faces no celular

Abaixo de 900px o `BoardShell` divide o conteúdo em **duas** faces alternáveis,
Essencial e Relações, porque a prancha inteira passava de dois mil pixels de
rolagem. São duas, e não as três da referência, porque só há dois blocos com
sentido próprio: uma terceira aba precisaria de conteúdo inventado, e estrutura
que não codifica nada verdadeiro é enfeite.

### Mostrar domínio

O interruptor ao lado dos modos abre a leitura do capítulo inteiro de uma vez —
os cinco nós com o estado de cada um, mais a legenda dos sete estados. Não é
dado novo: é o mesmo `states` que já colore os cartões. A legenda não é opcional;
sem ela a cor sozinha não significa nada para quem abre a tela pela primeira vez.

A 27ª prancha é a cena radial autoral das Leis de Newton, integrada em
14/09/2026 com movimento explicativo e alternativa estática para movimento
reduzido.

Ao desenhar uma prancha nova, três armadilhas já custaram retrabalho:

- **Confira no navegador, e meça colisão, não só vazamento.** Sete defeitos desta
  série passaram por lint e testes verdes e só apareceram na captura: legenda
  sobre a haste do pistão, punho saindo do viewBox, texto de duas palavras
  transbordando a cena,
  rótulos de gráfico disputando o mesmo pedaço do quadro, o balão da condição
  vazando com valor de mais de dez caracteres, a anotação da expansão em cima do
  selo do `Q` riscado e a da hidrostática encostando na legenda da cena. Os dois
  últimos passaram por uma checagem que só media a moldura — o roteiro de
  conferência agora compara a caixa da anotação com a dos vizinhos da cena, e foi
  ele que achou o segundo sozinho.
- **Legenda curta.** `sceneNotes` e `condition.value` são espaços apertados; o
  CSS hoje quebra e reduz em vez de estourar, mas texto curto continua melhor.
- **Anime peça única com um só `translate`.** Placa, haste e punho do pistão
  animados em separado descolavam no meio da transição.

**A evidência é a mesma do Caderno de Erros.** Testar e Reconstruir passam por
`evaluateRetrievalAnswer` + `applySummaryAttempt`, exatamente como a recuperação
ativa dos Resumos, e o estado de cada relação é lido de
`matchedElements`/`firstMissingElement` das tentativas já registradas. Criar um
histórico próprio do Visual faria o mapa e o Caderno discordarem sobre a mesma
aluna.

Decorrências que devem ser preservadas:

- Os sete estados vêm da evidência, não de um campo salvo. `possivel-regressao`
  fica fora da escada (`NODE_STATE_RANK`) de propósito: é alerta sobre um degrau
  perdido, não um degrau.
- A confiança reusa `confidenceFromUncertainty`. Sem tentativa nenhuma o
  diagnóstico lê "dados insuficientes", e o inspetor diz que aquilo é hipótese.
- Resposta que corresponde a **outra** relação do mesmo mapa é `parcial`, não
  erro: o conteúdo estava certo e o vínculo saiu trocado.
- A ocultação em Reconstruir vai da evidência mais frágil para a mais firme, e
  "Por que estas?" mostra o motivo de cada uma.
- Os rótulos de `expectedElements` estão em caixa baixa e sem acento. **Não
  corrija o dado**: o mesmo texto é gravado em `matchedElements` a cada
  tentativa, e renomeá-lo orfanaria a evidência já registrada. A tela corrige só
  a inicial, na exibição.

## Leitura Crivo por matéria

`src/components/StudyReader.tsx` abre qualquer material em página inteira.
Até 30/11/2026, toda leitura tinha a mesma capa: vinheta de caderno, "Seu
caderno de leitura.", "Recordar · Conectar · Aplicar" e destaque vinho; só
Literatura trocava a imagem. Agora `src/lib/readingIdentity.ts` (módulo puro,
em `node:test`) dá a cada matéria destaque, frase, nota do índice e três
verbos. A PR #500 introduziu as vinhetas desenhadas em SVG. A capa editorial
amplia a arte e usa uma composição com espaço próprio para o texto.

- **A matéria vem de `data-print-subject`**, com nomes variados ("Língua
  Portuguesa", "Gramática", "Língua Inglesa", "Entendimento de Texto").
  `readingSubjectKey` reconhece os apelidos. Não deduza a matéria do tópico:
  o ateliê de Redação gravava "Língua Portuguesa" com o tema da estudante no
  tópico, e a redação com tema preenchido abria como Gramática; o ateliê
  agora grava "Redação". Material novo com nome de matéria inédito cai na
  capa neutra: acrescente o apelido.
- **O destaque substitui `--wine`** pela especificidade de `[data-subject]`,
  inclusive no tema noturno e na impressão. A cor não vem de
  `SUBJECT_REGISTRY`, desenhada para fundo escuro de cena; o teste confere
  4,5:1 contra Marfim, Sálvia e Noturno.
- **Ordem da arte:** capa preparada para o material, arte editorial da matéria
  (a arte aprovada `literature.png` em Literatura) e `notebook.png` na leitura
  sem matéria. As artes editoriais são decorativas e as novas imagens ficam
  em `public/reading/editorial/`.
- **Composição:** texto e arte editorial ficam em colunas próprias no desktop.
  Em telas menores, a ilustração fica abaixo do texto. A capa neutra e a
  preparada mantêm o encaixe original.

## Cadernos

`/cadernos` (`src/views/Cadernos.tsx`) é o caderno à mão livre, inspirado no
GoodNotes e no Notas+: caneta com pressão, marca-texto, borracha de traço,
laço (mover, recolorir, apagar), caixa de texto, onze modelos de papel
(essenciais, folhas de estudo e planejamento) em três cores de folha, páginas, zoom, "Só caneta" (o dedo rola e não
risca) e exportação PNG. Geometria e leitura ficam em `src/lib/notebooks.ts`,
módulo puro em `node:test`.

- **O traço é vetor (x, y, pressão), nunca imagem**, pela mesma razão das
  pranchas: raster não deixa apagar um traço só nem mover a seleção.
- **Uma página por documento** em `users/{uid}/notebooks/{id}/pages/{pageId}`,
  com os pontos codificados em base 36: um caderno inteiro estoura 1 MiB.
- A criação segue o fluxo pedido pela Ana Júlia a partir do GoodNotes: menu
  Novo (caderno ou nota rápida) e diálogo com prévia de capa e papel. Na folha
  escura a caneta começa branca, porque preto sobre escuro não aparece.
- **Importar PDF e inserir imagem.** Cada folha do PDF vira uma página com a
  imagem por baixo da tinta (`background`); imagem colada é `images[]`, movida
  e redimensionada pelo laço. O conteúdo fica fora da página: IndexedDB
  (`crivo-notebook-assets`) no aparelho e `notebooks/{id}/assets/{assetId}`
  na nuvem, comprimido até caber em 900 mil caracteres. No localStorage um PDF
  de vinte folhas já estouraria os ~5 MB. O envio sobe os assets antes das
  páginas, para nenhuma página na nuvem apontar para imagem que lá não existe.
- Local primeiro: `crivo-notebooks-v1:<uid|local>` no `localStorage`. A chave
  leva o uid para quem troca de conta não abrir cadernos alheios.

## Cronograma na aba Revisões

Com um cronograma importado, `/revisoes` abre pelo dia dele (`StudyPlanToday`):
fase, blocos com horário e o botão que abre a atividade dentro da central,
provas e prazos. Sem cronograma, o dia vem da semana recorrente da Agenda
(`routineStudyPlan`, em `src/features/availability/routineDay.ts`), com o
roteiro genérico logo abaixo. A rotina tem um editor só, o da Agenda: não crie
outro. Os dois
não aparecem juntos: o roteiro monta blocos de 5 a 15 minutos e discordaria
dos blocos de 2h do cronograma.

**O cronograma nunca entra no código.** Ele traz rotina, turma e horários da
estudante, e o repositório é público. Mora em `users/{uid}/data/studyPlan`,
gravado por `scripts/importar-cronograma.mts` a partir de um JSON fora do
repositório. O script recusa o arquivo inteiro se um item for inválido; o
leitor do app (`parseStudyPlan`) descarta item a item, para não quebrar a tela.
Sem conta, o app lê `crivo-study-plan` do `localStorage`, e é assim que as
capturas carregam um cronograma.

Ao capturar com relógio falso do Playwright, crie a página com
`timezoneId: 'America/Sao_Paulo'`: com `clock.install` antes do carregamento,
`TZDate` devolve a hora em UTC e o bloco "agora" sai três horas adiantado.

## IA

O cliente chama `/api/ai/<task>` por `src/lib/aiClient.ts`. Cada tarefa precisa
existir em **quatro lugares** no servidor, e faltar um deles quebra silenciosamente:

1. `server/ai/types.ts` — a união `AiTask`
2. `server/ai/routes.ts` — a entrada em `ROUTES`
3. `server/ai/validation.ts` — o `case` em `validateAiPayload`
4. `server/ai/prompts.ts` — o `case` em `buildAiPrompt`

Foi exatamente esse buraco que deixou `error-diagnosis` sem rota: a tela pedia
diagnóstico, recebia 404 e mostrava "não consegui diagnosticar agora", o que
parecia instabilidade da IA. Um teste em `server/ai/prompts.test.ts` agora
compara as chamadas do cliente com as rotas do servidor — mantenha-o passando.

Capas por IA, PDF e streaming de revisões: ler antes
`docs/CONTEXTO-IA-IMAGENS-PDF-2026-10-27.md`. As variáveis `OMNIROUTE_*` são
nomes legados e não identificam o provedor atual.

Capas: a direção aprovada em 09/11/2026 para todas as matérias está em
`docs/capas-vivas-2026-11-09/README.md`, com referências visuais. Exige cenas
vivas e amplas, integradas à página e conectadas através da dobra por um
elemento do próprio recorte, preservando tipografia e moldura nativas.
O refinamento de cor exige pigmentos vivos nos protagonistas e aquarelas
leves nas margens. Conferir a saída pela rota real e pelo compositor nativo;
uma prévia feita fora desse fluxo não certifica o resultado do motor ativo.

Prompts que produzem JSON estruturado são analisados por parsers tolerantes
(`src/lib/errorDiagnosis.ts`), que nunca lançam e rebaixam confiança que o
modelo tenha inflado. Saída de modelo é dado suspeito, não fato.

## Caderno de erros

O tipo do erro começa em `'unknown'` — "Não sei o motivo do meu erro". Antes
começava em `'conceptual'`, e quem salvasse sem escolher gravava um erro de
conceito que podia ser de conta ou de leitura, com confiança `confirmado`. A
estatística herdava o padrão do formulário, não a realidade.

Regras que decorrem disso e devem ser preservadas:

- Registrar sem saber grava `unknown` com confiança `baixa` — dado honesto, que
  segue sinalizando que aquele erro ainda pede diagnóstico.
- `'confirmado'` só quando a estudante validou uma explicação de fato.
- O relato dela ("o que passou pela sua cabeça") é a evidência mais forte do
  diagnóstico: a mesma alternativa errada pode vir de erro de conta ou de
  conceito trocado, e só o relato separa os dois. O prompt manda priorizá-lo.
- Recusar a hipótese ("Não foi isso") devolve o tipo para `unknown` e reabre o
  campo, em vez de deixar selecionado o palpite recém-negado.
- A IA nunca pode produzir `unknown`: `ERROR_TYPES`, em `src/lib/errorDiagnosis.ts`,
  não inclui esse valor de propósito.

## Interface

O design system vive em `src/design-system/css/`. `nucleo-instrumental-prototype.css`
veio de um protótipo estático e ainda guarda enfeite herdado — **valores fixos ali
não são necessariamente dados**. A barra de precisão tinha `width: 62%` no CSS e
aparecia meio cheia num treino 0/0; hoje lê `var(--bar-fill)`. Ao encontrar uma
métrica na tela, confirme que ela vem do estado, e não do CSS.

Breakpoints: 900px (layout móvel, com barra inferior fixa e menu lateral em
gaveta) e 560px. A folga inferior de `.ni-production-main` precisa acompanhar a
altura real da barra fixa mais `env(safe-area-inset-bottom)`, senão o último
cartão fica por baixo dela no retrato.

Nos fundos "Caderno" (padrão) e "Papel", `src/design-system/css/caderno.css`
troca a linguagem de vidro e néon pela de caderno: cartão é folha, botão é
carimbo de tinta, aba ativa é sublinhado. Ao criar componente novo, use
`.ni-panel` e os tokens (`--surface-*`, `--action-primary`), não cor fixa: é
por eles que o caderno chega à tela. Controles preenchidos usam o par
`--action-primary` / `--text-inverse`; `--primary` é acento decorativo e não
assegura contraste com uma tinta constante. Papel atrás de vidro foi recusado
pela Ana Júlia como "não integrado".

Listas longas de filtro viram campos agrupados, não fileiras de chips: em
"Todas", os tópicos são mais de sessenta e transbordam a tela.

## Como escrever aqui

Comentário de código explica **por que**, com a evidência: qual bug apareceu,
que caminho foi descartado e por quê. Comentário que repete o que a linha já diz
é ruído. Mensagem de commit segue a mesma régua — o que mudou, e o que estava
errado antes.

Tudo que a estudante lê é em português do Brasil.

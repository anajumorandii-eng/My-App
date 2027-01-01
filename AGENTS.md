# My Crivo

My Crivo é o app de estudo para vestibulares de Medicina e Direito neste
repositório `anajumorandii-eng/My-App`. A interface também usa a forma curta
Crivo. O assistente de IA do app se chama CRIVO. JUJU/Joju é nomenclatura
histórica. Use My Crivo em novos registros sobre o produto.

React 19 + TypeScript + Vite no
cliente, Express no servidor e Firestore para os dados da estudante.

**`CLAUDE.md` é a fonte completa das regras deste projeto.** Leia esse arquivo
antes de alterar qualquer coisa. Este `AGENTS.md` repete o que não pode ser
esquecido em nenhuma sessão; se os dois divergirem, vale o `CLAUDE.md`.

A fonte operacional do trabalho em andamento é
`docs/PLANO-GERAL-CRIVO-2026-10-03.md` + `docs/FILA-VISUAL-2026-10-03.json`.
Contagens e estados registrados têm data: confira o repositório antes de
repeti-los.

## Regras que não se negociam

**O repositório é público.** As apostilas em PDF trazem, no rodapé de cada
página, uma marca d'água com o nome, o e-mail e o CPF da licenciada. Nada disso
pode chegar a um commit, nem como texto nem como pixel.

- Não commite o texto extraído nem os PDFs das apostilas. `materiais-extraidos/`
  e `provas-extraidas/` estão no `.gitignore` por isso.
- Toda imagem de página que vai para `public/question-media/` passa por
  `scripts/conferir-marca-dagua.py`.
- As resoluções escritas das apostilas são conteúdo de terceiros. Comentários de
  questão são escritos do zero, nunca copiados.
- Nunca coloque segredos no repositório.

**Nunca inclua identificador de modelo** em mensagem de commit, título ou corpo
de PR, comentário de código ou qualquer outro artefato que vá para o repositório.

**Trabalhe em branches e abra PR.** Publicar em outra branch e abrir PR não exige
nova confirmação. Merge automático é permitido (Ana Júlia, 30/11/2026), desde que
a PR não seja rascunho, `npm run lint` e `npm test` estejam verdes, o CI não
esteja vermelho e não haja conflito; checkpoint em rascunho nunca recebe merge.
Antes de editar, atualize e audite
`origin/main` e confira PRs abertas para não repetir nem sobrescrever trabalho
recente. Preserve alterações locais.

**Antes de todo push:** `npm run lint` limpo e `npm test` verde. Se `node_modules`
estiver ausente, esses comandos falham de um jeito que parece sucesso: instale as
dependências antes e leia a saída até o fim.

**Checkpoints também devem chegar ao remoto.** Salvar só no workspace não conta
como salvar. Com a implementação incompleta, envie a branch e abra ou atualize um
PR em rascunho, registrando bloqueios e o ponto exato de retomada.

**Não invente conteúdo.** Quando a imagem não permite reconstruir um enunciado,
diga isso no enunciado. Os scripts que editam o banco recusam entrada inválida;
respeite isso, não contorne.

As chaves legadas de `localStorage` com prefixo `juju_` e `juju-` ficam como estão: renomeá-las apagaria progresso real
da estudante.

**Resumos profundos:** ao reescrever um capítulo, sempre suba o `rev`. É isso que
impede o progresso de leitura dos demais capítulos de zerar.

**Autorizações antigas** registradas em históricos não valem para novas
publicações ou ações externas.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o app em http://localhost:3000 (cliente e servidor juntos) |
| `npm run lint` | `tsc --noEmit`; é este o lint do projeto, não há ESLint |
| `npm test` | `test:node` (servidor e libs) e depois `test:vitest` (React) |
| `npm run build` | Build de produção do cliente e bundle do servidor |

Para conferir mudança visual, use Playwright com um Chromium já disponível e não
rode `playwright install`. O modal de onboarding bloqueia a tela; contorne com
`localStorage.setItem('juju_onboarding', 'true')` num `addInitScript`.

## Interface

Qualquer tela nova ou mudança visual segue `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md`
e a seção Interface do `CLAUDE.md`. Preserve persistência, navegação, filtros e
progresso, e confira a experiência no celular.

Quando estas skills estiverem disponíveis, use-as sem precisar de pedido:

- `ui-consistency`: em telas novas ou ajustes, siga as fases `finding-patterns`,
  `planning`, `implementing` e `verifying`; em mudança pequena, `adjusting`,
  `implementing` e `verifying`.
- `ux-ui-audit`: para medir contraste, área de toque, foco e nomes acessíveis na
  página real.
- `usability-audit` e `audit-cuj`: para avaliar usabilidade e jornadas completas,
  como Resumos, Visual e Caderno de Erros.

Testes automatizados não equivalem a aprovação editorial ou visual. Não promova
aprovação por contagem ou por teste.

## Skills do projeto

As skills deste repositório estão em `.agents/skills/`, e `skills-lock.json` é a
fonte da verdade. Mantenha as cópias sincronizadas conforme o `README.md` das
skills.

## Como escolher a ferramenta no My Crivo

Comece pelo resultado pedido e pela implementação que já atende à rota. Use
`.agents/skills/` e `skills-lock.json` para confirmar as habilidades do projeto.
Leia apenas as habilidades que correspondem ao trabalho e confirme que as
dependências estão disponíveis no ambiente antes de planejar uma renderização.

| Pedido | Ponto de partida e ferramenta |
| --- | --- |
| Tela, navegação, filtros ou microinteração | Leia a seção Interface de `CLAUDE.md` e o padrão visual. Reuse os componentes e tokens de `src/design-system/`. Use o pacote `motion` já instalado para movimento de interface quando ele esclarecer estado, navegação ou continuidade. Confira teclado, toque e movimento reduzido. |
| Prancha, simulação ou anatomia 3D que a estudante manipula | Comece em `src/views/Visual.tsx`, `src/views/visualRepresentation.ts` e no registro relevante. Para imersões, consulte `src/views/visual-narrativa/lugares.ts` e os roteiros de `visual-mergulho/` e `visual-narrativa/`. Preserve a seleção por capítulo e a evidência de aprendizagem. Reuse SVG/Canvas/Three.js conforme o mecanismo e teste a interação na rota real. |
| Clipe narrado, demonstração ou vídeo final em MP4 | Para HTML/SVG/Canvas animado por timeline, escolha HyperFrames com GSAP e use HyperFrames Motion Reel se a batida fizer parte do roteiro. Para composição React controlada por quadros, escolha Remotion e a habilidade específica da tarefa. Para editar material bruto, cortes, legendas ou B-roll, use Herk Edit Kit no ambiente do kit original. Confirme duração, proporção e áudio na saída renderizada. |
| Questões, resumos, recuperação ativa e caderno de erros | Comece pelos dados e contratos descritos em `CLAUDE.md` e em `docs/FUNCTIONALITY_MAP.md`. Preserve IDs, progresso e evidências. Suba o `rev` somente dos capítulos reescritos e siga os padrões editoriais e as validações da área. |
| Tutor CRIVO, geração ou diagnóstico por IA | Confira `src/lib/aiClient.ts` e os contratos em `server/ai/`. Ao incluir uma tarefa, alinhe tipo, rota, validação e prompt. Para streaming, capas e PDFs, leia também `docs/CONTEXTO-IA-IMAGENS-PDF-2026-10-27.md`. |

Para anatomia na aba Visual, consulte o
[Anatomy Atlas](https://github.com/SampleSize1/Anatomy-Atlas) como referência
de posição, proporção, enquadramento e inspeção por camadas. O
[guia de sistemas humanos](docs/visual/sistemas-anatomia/README.md#referências)
registra a revisão consultada e indica qual atlas abrir para cada cena.

Habilidades de vídeo instaladas na conta podem orientar um trabalho específico.
Integração de motor de vídeo ou dependência nova ao app exige uma necessidade
da tarefa. Para validar uma cena interativa, exercite seus controles, estados
e comportamento no celular na página real.

## Continuidade

Antes de começar, leia `docs/RELATORIO-CONTINUIDADE-CODEX-2026-12-14.md`: estado em 14/12/2026 e próximos passos de conteúdo.

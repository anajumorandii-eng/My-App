# Auditoria de prontidão para publicação — 13/12/2026

Destino decidido pela Ana Júlia: **web, App Store e Google Play**.
Base auditada: `origin/main` em `be3dadbd`. Esta auditoria só lê; nenhuma
correção entrou nesta PR.

## Como foi conferido

- `npm run build`, `npm run lint` e `npm test` no commit auditado.
- Servidor de produção (`NODE_ENV=production node dist/server.cjs`) e
  Playwright em 27 rotas, em desktop (1366×900) e iPhone (390×844), sem
  login: erros de página e de console, respostas HTTP ≥ 400, rolagem
  horizontal e tempo até a rede ficar ociosa.
- Leitura de `server.ts`, `server/auth`, `server/ai/rateLimit.ts`,
  `firestore.rules`, `public/manifest.webmanifest` e das chamadas `/api` do
  cliente.

## Resultado geral

| Item | Estado |
| --- | --- |
| Build de produção | passa |
| Lint (`tsc --noEmit`) | limpo |
| Testes | 1.512 (node:test) + 4.246 (Vitest, 307 arquivos), zero falhas |
| Erros de página (JS) nas 27 rotas × 2 telas | nenhum |
| Rolagem horizontal no iPhone | nenhuma |
| Regras do Firestore | cada conta só lê/grava `users/{uid}`; credenciais OAuth só pelo Admin SDK |
| Servidor | cabeçalhos de segurança, HSTS em produção, IA atrás de login + limite de 30 req/10 min e 100/dia, rotas admin com e-mail verificado e checagem de revogação |

A base técnica é boa. Os bloqueios abaixo são, quase todos, de **produto
para várias pessoas** e de **empacotamento nativo**, não de qualidade de
código.

## Bloqueios — precisam ser resolvidos antes de publicar

### B1. Não existe app nativo
Não há Capacitor nem projeto iOS/Android. Proposta: Capacitor, reaproveitando
o mesmo build do Vite.

### B2. O cliente chama a API por caminho relativo
22 chamadas `fetch('/api/...')` em 14 arquivos (`src/lib/aiClient.ts`,
`push.ts`, `podcastAudio.ts`, `savedStudyPdf.ts` e outros). Dentro do app
nativo, a origem é `capacitor://localhost` / `https://localhost`, e esses
caminhos não chegam ao servidor. É preciso:
- um único `apiUrl()` com base configurável (`VITE_API_BASE_URL`), usado por
  todas as chamadas;
- CORS no Express liberando só as origens do app nativo — hoje não existe
  CORS, o que é correto para a web, mas bloqueia o nativo.

### B3. Login do Google não funciona no app nativo
`src/lib/auth.ts` usa `signInWithPopup`/`signInWithRedirect`, que dependem do
navegador. No nativo é preciso o login nativo (plugin de autenticação do
Firebase para Capacitor) e repassar a credencial ao SDK web.

### B4. Exigências da Apple
- **Entrar com Apple** é obrigatório quando o app oferece login com Google
  (diretriz 4.8).
- **Excluir a conta dentro do app** é obrigatório (5.1.1(v)). Não existe hoje:
  precisa apagar `users/{uid}/**`, as concessões OAuth da raiz, assinaturas de
  push e o usuário do Firebase Auth.

### B5. Privacidade e termos (LGPD e as duas lojas)
Não há página de política de privacidade nem de termos de uso. As lojas exigem
URL pública da política e a declaração dos dados coletados (conta Google,
progresso de estudo, textos enviados à IA, agenda/Drive quando conectados).

### B6. Cota de IA em memória
`AI_QUOTA_STORE` tem padrão `memory`: com mais de uma instância, ou a cada
reinício, o limite diário de cada pessoa zera. Em produção aberta, deve ser
`firestore` (já implementado; é só configurar e documentar). Além disso, falta
uma estimativa de custo mensal por usuário ativo antes de abrir o cadastro.

### B7. Tamanho do conteúdo
`public/` tem 527 MB (227 MB de `question-media`, 200 MB de
`flashcard-media`) e `dist/` 564 MB. Isso **não pode** ir dentro do pacote do
app. Mídia e JSONs grandes devem ser servidos do servidor/CDN e carregados sob
demanda; o pacote nativo leva só o shell. Os maiores pedaços de JS:
`printStrategyGuide` 8,0 MB, `deepSummaryContent` 3,9 MB, `Visual` 2,1 MB.

### B8. Direitos do conteúdo (decisão da Ana Júlia, não técnica)
1.094 questões `ap_*` vêm de apostilas licenciadas, com recortes de página em
`public/question-media/apostilas/`. Distribuir isso num app público é diferente
de uso pessoal, e a revisão da Apple pode pedir comprovação de direitos.
Precisa de uma decisão: manter, remover da versão pública ou deixar só para a
conta dela.

## Ajustes de produto — o app ainda fala com uma estudante só

- `SummaryProgressDashboard.tsx:24`: título fixo "Evolução dos resumos de Ana
  Júlia" e "Medicina · prioridade Fuvest". Deve vir do Perfil.
- `manifest.webmanifest`: "vestibulares de Medicina" — o app já cobre
  Direito. `index.html` não tem `meta description` nem Open Graph.
- Onboarding: confirmar que uma conta nova escolhe curso, bancas e data da
  prova antes de qualquer tela que pressuponha esses dados.

## Defeitos encontrados na varredura

1. **"UNESP em 0 dias"** na tela inicial (`Dashboard.tsx:277`).
   `StudyPlanToday.tsx` já tem `inDays` ("hoje", "amanhã", "em N dias");
   reaproveitar.
2. **Data com "De" maiúsculo** ("Sábado, 12 De Dezembro") na tela inicial.
3. **`/laboratorio` sem login** registra
   `Missing or insufficient permissions` ao ler métodos de estudo
   (`useStudyMethods.ts:19`): a coleção compartilhada só é legível com
   login. Ou a tela espera o login, ou o erro vira estado vazio silencioso.
4. **Seis rotas nunca ficam ociosas na rede** (`/sessao`, `/questoes`,
   `/revisoes`, `/laboratorio`, `/provas`, `/diagnostico`): o conteúdo
   aparece, mas há conexão aberta contínua (provável escuta do Firestore ou
   carga do `questions.json` de 16 MB). Investigar antes de medir desempenho
   no celular, e porque afeta bateria e dados móveis.

## O que depende da Ana Júlia

- Conta Apple Developer (US$ 99/ano) e Google Play Console (US$ 25).
- Um Mac com Xcode, ou serviço de build na nuvem, para gerar o iOS.
- Hospedagem do servidor (o `Dockerfile` serve para Cloud Run, Render,
  Railway…) e domínio.
- Decisão B8 sobre o conteúdo de apostila.
- Público: aberto para qualquer pessoa ou só convidadas — define B6 e o
  texto da política.

## Ordem proposta de PRs

1. Defeitos 1–3 e textos de uma estudante só (pequeno, já dá para fazer).
2. `apiUrl()` + CORS + cota em Firestore + exclusão de conta (B2, B4 parcial, B6).
3. Política de privacidade, termos e metadados (B5).
4. Capacitor iOS/Android, login nativo e Entrar com Apple (B1, B3, B4).
5. Mídia fora do pacote e carregamento sob demanda (B7).
6. Material das lojas e envio para teste (TestFlight e teste interno).

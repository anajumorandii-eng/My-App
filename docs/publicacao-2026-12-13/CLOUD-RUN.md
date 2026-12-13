# Variáveis para produção (Cloud Run + app de loja)

Público decidido pela Ana Júlia em 13/12/2026: **aberto para qualquer pessoa**,
servidor no **Cloud Run** (imagem do `Dockerfile`).

| Variável | Onde | Valor | Por quê |
| --- | --- | --- | --- |
| `NODE_ENV` | servidor | `production` | Liga HSTS e a cota de IA no Firestore por padrão. |
| `AI_QUOTA_STORE` | servidor | omitir (ou `firestore`) | Em memória, cada instância contava a sua cota e tudo zerava ao reiniciar. |
| `CORS_ALLOWED_ORIGINS` | servidor | opcional, separado por vírgula | `capacitor://localhost` e `https://localhost` já vêm liberadas para o app nativo. |
| `VITE_API_BASE_URL` | build do app nativo | URL do Cloud Run, sem `/` no fim | Dentro do app, `/api/...` relativo não chega ao servidor. Na web fica vazio. |

## Exclusão de conta (`DELETE /api/account`)

Exige login com revogação checada e o corpo `{ "confirm": "EXCLUIR" }`. Apaga,
nesta ordem: concessão do Google (revogação tentada, sem bloquear),
`users/{uid}/**`, `aiEvaluationUsers/{uid}/**`, `googleOAuthGrants/{uid}`, os
PDFs em `study-pdfs/<sha256(uid)>/` e por último a conta do Firebase Auth. Se
um passo de dados falha, a conta de login fica, para que o pedido possa ser
repetido.

Fica de fora, de propósito: os contadores diários em `aiQuotaDays/*/users/{uid}`
(só um número por dia, sem conteúdo) e o cache de áudio do podcast, que é
indexado pelo texto e compartilhado, não pela pessoa. A política de privacidade
deve dizer isso.

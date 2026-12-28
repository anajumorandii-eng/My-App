# Servidor reserva em hospedagem gratuita

Em 28/12/2026 o Cloud Run respondia 503 e o DNS de `mycrivo.com` recusava
consultas, com o projeto sem faturamento ativo. As telas e as questões seguem no
Firebase Hosting (`gen-lang-client-0346381323.web.app`). Falta o servidor, que
faz a IA. O `render.yaml` da raiz sobe uma cópia dele no plano gratuito do
Render. **Nada foi publicado:** o arquivo só tem efeito quando alguém cria o
serviço no painel.

## O que volta e o que não volta

| Recurso | No servidor reserva |
| --- | --- |
| Tutor, correção de redação, diagnóstico de erro | Sim, no nível gratuito do Gemini, com limite diário |
| Podcast | A testar, com a voz gratuita do Gemini |
| Capas por IA | Não: o modelo de imagem não tem nível gratuito |
| PDF pelo servidor | Incerto: o Chromium divide 512 MB com o servidor |
| PDFs salvos na nuvem, agenda e Drive | Não, até o Google Cloud voltar |

O serviço dorme após 15 minutos sem uso, e a volta leva cerca de um minuto. No
nível gratuito, o Google pode usar os textos enviados para melhorar os produtos
dele.

## Passo a passo

1. **Chave do Gemini:** criar em aistudio.google.com, em projeto sem faturamento.
2. **Credencial do Firebase:** no console do Google Cloud, criar uma conta de
   serviço só para isto, com os papéis *Cloud Datastore User* e *Firebase
   Authentication Viewer*, e baixar a chave JSON. Ela dá acesso aos dados das
   contas: não vai para o repositório, para a conversa nem para e-mail.
3. **Render:** criar a conta **sem cadastrar cartão**. Sem cartão, passar da cota
   suspende o serviço; com cartão, gera cobrança.
4. *New > Blueprint*, escolher este repositório e conferir que o plano é **Free**.
   Preencher `GEMINI_API_KEY`, `ADMIN_EMAILS` e `APP_URL` (o endereço
   `https://….onrender.com` do serviço, sem barra no fim).
5. Em *Environment > Secret Files*, criar `firebase.json` com o conteúdo da chave.
6. Abrir `/api/health` no endereço do serviço: precisa responder `status: ok`.
7. Reconstruir o cliente apontando para ele e publicar no Firebase Hosting:

   ```bash
   VITE_FIREBASE_AUTH_DOMAIN=gen-lang-client-0346381323.firebaseapp.com \
   VITE_API_BASE_URL=https://ENDERECO.onrender.com VITE_MEDIA_BASE_URL= npm run build
   ```

   **Sem `VITE_FIREBASE_AUTH_DOMAIN` ninguém consegue entrar.** O padrão do
   login é `mycrivo.com`, que é justamente o que está fora do ar. O endereço
   precisa ser o `firebaseapp.com`: em 28/12/2026 o Google o aceitou e recusou o
   `web.app` com `redirect_uri_mismatch`. Isso vale para toda publicação no
   Firebase Hosting enquanto o domínio não voltar, com ou sem servidor reserva.

   `VITE_MEDIA_BASE_URL` vazio mantém as imagens das questões no Firebase. Sem
   ele, elas sairiam do Render e gastariam a cota de tráfego.

**Não use "Excluir conta" no app enquanto ele apontar para cá.** Os dados do
Firestore são apagados primeiro, e os passos seguintes (arquivos e login) falham
por falta de permissão: a conta continuaria existindo, vazia.

## Voltar ao Cloud Run

Reconstruir sem `VITE_API_BASE_URL`, publicar, apagar o serviço no Render e
**revogar a chave JSON**.

## Conferido

- O bundle de produção sobe sem credencial do Google, responde `/api/health` e a
  página inicial, usa 264 MB parado, libera a origem do link alternativo e recusa
  a IA sem login.
- Limites e campos conferidos na documentação do Render e na tabela de preços do
  Gemini em 28/12/2026.
- **Não conferido:** build da imagem no Render, login e resposta da IA com chaves
  reais. A imagem leva cerca de 760 MB de `dist`.

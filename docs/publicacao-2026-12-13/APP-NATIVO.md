# App de loja (Capacitor 8) — iOS e Android

Projetos nativos em `ios/` e `android/`, gerados pelo Capacitor 8.7. A versão 9
exige Node 24, e o projeto (e o `Dockerfile`) está no Node 22.

## O que vai dentro do app e o que fica no servidor

`npm run build:native` gera `dist-native/` com `VITE_API_BASE_URL` obrigatório
e **sem** `question-media/` (227 MB) e `flashcard-media/` (200 MB). O pacote
fica com cerca de 133 MB, abaixo do limite de 200 MB que a Apple aplica ao
download por rede celular. As imagens que saíram são lidas do servidor:
`src/lib/mediaBase.ts` reescreve `/question-media/...` e `/flashcard-media/...`
para o endereço absoluto ao carregar questões (arquivo local e Firestore),
flashcards e as discursivas da Famerp. Na web a base é vazia e nada muda.

## Como compilar (no seu computador)

```bash
npm install
VITE_API_BASE_URL=https://<servico>.run.app npm run cap:sync
npx cap open ios       # precisa de Mac com Xcode
npx cap open android   # precisa do Android Studio
```

`cap:sync` refaz o build nativo e copia para os dois projetos. As cópias
(`ios/App/App/public`, `android/app/src/main/assets/public`) não vão para o
repositório.

Ícones e telas de abertura saem de `assets/native/` (derivados de
`assets/brand/app-icon-master.png`) com
`npx capacitor-assets generate --assetPath assets/native --ios --android`.

## Decisões tomadas

- **Identificador `app.crivo.estudos`** (`capacitor.config.ts`), confirmado
  pela Ana Júlia em 13/12/2026. Vale para iOS (bundle ID) e Android
  (applicationId) e vira permanente na primeira publicação em cada loja: não
  trocar.

## Login com Google no app

O Google recusa login em WebView embutida, então dentro do app o login usa o
SDK nativo (`@capacitor-firebase/authentication`) só para obter o ID token do
Google; quem entra é o SDK web do Firebase, com a mesma credencial
(`skipNativeAuth`). O usuário, o ID token enviado ao servidor e as regras do
Firestore são os mesmos da web. A conexão de agenda e Drive abre a tela de
consentimento no navegador do sistema; ao voltar para o app, Conexões relê o
status.

### Registro no Firebase (feito em 13/12/2026)

Os dois apps estão cadastrados no projeto `gen-lang-client-0346381323`:

- **Android** "Crivo Android", pacote `app.crivo.estudos`
  (`1:150170824812:android:ac40eb1c2091e05e832849`). O arquivo
  `android/app/google-services.json` já está no repositório.
- **iOS** "Crivo iOS", bundle `app.crivo.estudos`
  (`1:150170824812:ios:df9299ab577fb3af832849`). O arquivo
  `ios/App/App/GoogleService-Info.plist` já está no repositório e incluído no
  target pelo `project.pbxproj`; o `REVERSED_CLIENT_ID` já é *URL Type* no
  `Info.plist`.

Os dois arquivos trazem só identificadores públicos do projeto (como
`firebase-applet-config.json`). Se o app for recadastrado, baixe de novo os
dois: cada um é específico de um app.

**Falta no Android:** cadastrar no console do Firebase as impressões SHA-1 e
SHA-256 da chave de depuração e, depois, da chave do Google Play App Signing.
Elas não existem neste ambiente (sem Android SDK nem conta do Play). Sem a
impressão da chave que assinou o APK, o Google recusa o login com
`DEVELOPER_ERROR`. Depois de cadastrar, baixe de novo o
`google-services.json`, que passa a trazer o cliente OAuth do Android.

Sem esses arquivos o app compila, mas o login do Google falha ao abrir.

## Ainda falta (próximas PRs)

1. **Entrar com Apple.** Exigido pela App Store porque o app oferece Google;
   depende da conta Apple Developer.
2. **Conferir no aparelho:** áreas seguras (o `index.html` não usa
   `viewport-fit=cover`, então o WebView do iPhone mantém o conteúdo dentro da
   área segura; conferir a barra inferior no Android 15, que força
   edge-to-edge) e o tempo de carregamento das imagens remotas.
3. **Lembretes:** o push da web não existe no WebView. O Perfil avisa que os
   lembretes ainda não chegam pelo app; o push nativo fica para depois.
4. **Ícone da Apple:** o ícone é a arte quadrada inteira; o iOS aplica o
   arredondamento sozinho.

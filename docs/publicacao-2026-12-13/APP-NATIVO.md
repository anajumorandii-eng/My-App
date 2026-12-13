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

## Ainda falta (próximas PRs)

1. **Login nativo com Google e Entrar com Apple.** O popup e o redirect do
   Firebase não funcionam dentro do app; o Google bloqueia login em WebView
   embutida. Precisa do app registrado no Firebase (iOS e Android), de
   `GoogleService-Info.plist` / `google-services.json` e da conta Apple
   Developer para o Entrar com Apple.
2. **Conferir no aparelho:** áreas seguras (o `index.html` não usa
   `viewport-fit=cover`, então o WebView do iPhone mantém o conteúdo dentro da
   área segura; conferir a barra inferior no Android 15, que força
   edge-to-edge) e o tempo de carregamento das imagens remotas.
3. **Lembretes:** o push da web não existe no WebView. O Perfil avisa que os
   lembretes ainda não chegam pelo app; o push nativo fica para depois.
4. **Ícone da Apple:** o ícone é a arte quadrada inteira; o iOS aplica o
   arredondamento sozinho.

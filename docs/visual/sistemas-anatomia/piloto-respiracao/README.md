# Piloto da aba Visual — Fisiologia da Respiração

Auditoria em 05/12/2026 sobre a `origin/main` em `5324498d`. O GitHub retornou zero PRs abertas no início da auditoria.

## Achados reproduzidos

| Etapa e janela | Como reproduzir e efeito observado | Ajuste |
| --- | --- | --- |
| Expiração → Alvéolo, 834 × 1112 | Avance na Expiração. O botão «Avançar» e a troca de imagem não indicavam de onde vinha o alvéolo ampliado. | A vista geral aponta para uma região terminal das ramificações e o botão «Ampliar o alvéolo» nomeia o destino. |
| Gradiente, 390 × 844 | Abra Gradiente e role até o controle de PO₂. A diferença estava acima da ilustração e saía da janela enquanto se ajustava o controle. | Pressão alveolar, controle e diferença ficam juntos, com a pressão do sangue que chega explicitada. |
| Gradiente, 390 × 844 | Alterne entre Alvéolo e Gradiente pelo trilho. Na leitura rápida, a etapa ativa dependia de uma linha fina, da cor e de uma diferença pequena no peso do texto. | A etapa ativa também tem um fundo próprio e mantém `aria-current="step"`. |

O Organ Atlas orientou a conferência da vista anterior do tórax, com a traqueia e sua bifurcação entre os pulmões e o diafragma abaixo. O Heart Atlas serviu de referência para comparar o enquadramento regional e a inspeção de estruturas internas. A ilustração autoral e a função `oxygenGradient` compartilhada com o Esquema dão continuidade ao currículo do My Crivo. A região marcada no pulmão indica a procedência do detalhe em escala didática. [Organ Atlas](https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/organ-atlas) · [Heart Atlas](https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/heart-atlas)

## Capturas no Chromium

As capturas mostram a cena inteira na rota real, com movimento reduzido. As barras fixas do app foram ocultadas somente na composição das imagens para evitar que a captura longa as sobreponha ao desenho. Os testes de interação usaram a página com as barras visíveis.

| Janela | Antes | Depois |
| --- | --- | --- |
| Celular, 390 × 844 | [Pulmões](antes-celular-pulmoes.jpg) · [Gradiente](antes-celular-gradiente.jpg) | [Pulmões](depois-celular-pulmoes.jpg) · [Gradiente](depois-celular-gradiente.jpg) · [Gradiente no escuro, 0 mmHg](depois-celular-gradiente-noite.jpg) |
| Tablet, 834 × 1112 | [Pulmões](antes-tablet-pulmoes.jpg) · [Expiração](antes-tablet-expiracao.jpg) · [Alvéolo](antes-tablet-alveolo.jpg) · [Gradiente](antes-tablet-gradiente.jpg) | [Pulmões](depois-tablet-pulmoes.jpg) · [Expiração](depois-tablet-expiracao.jpg) · [Alvéolo](depois-tablet-alveolo.jpg) · [Gradiente](depois-tablet-gradiente.jpg) |
| Desktop, 1440 × 900 | [Pulmões](antes-desktop-pulmoes.jpg) · [Gradiente](antes-desktop-gradiente.jpg) | [Pulmões](depois-desktop-pulmoes.jpg) · [Gradiente](depois-desktop-gradiente.jpg) |

## Validação técnica

- Respiração na rota `/visual?summary=summary-biologia-fisiologia-da-respiracao`. Conferidos toque no celular e no tablet, teclado com foco visível, temas claro e escuro, zoom e retorno do zoom, movimento reduzido, ausência de rolagem horizontal da página e retorno ao Esquema. No desktop, o desenho parou ao pausar e voltou a se mover ao retomar.
- Em 360 × 800, o tema global escuro chegou à cena, as quatro etapas ficaram sem rolagem horizontal e o toque moveu o controle de 100 para 45 mmHg.
- O controle respondeu a Home, seta direita e End. A PO₂ alveolar de 40, 45 e 105 mmHg mostrou respectivamente 0, 5 e 65 mmHg de diferença. O Canvas ficou sem marcadores de transferência líquida em 40 mmHg e apresentou mais marcadores conforme o gradiente aumentou. O valor escolhido persistiu ao trocar de etapa dentro da cena.
- Coração na rota `/visual?summary=summary-biologia-coracao-e-vasos-sanguineos`. Conferidos Corte anatômico, carregamento HTTP 200 do GLB, exibição do Modelo 3D e retorno ao corte. A navegação pela biblioteca Visual, saindo de Respiração e abrindo Coração, selecionou a cena anatômica do capítulo de destino.
- Console e rede. O Chromium reportou `ERR_CERT_AUTHORITY_INVALID` nas folhas do Google Fonts antes e depois. As capturas usam as fontes de fallback. As ilustrações, os módulos das cenas e o GLB carregaram localmente, sem exceção JavaScript observada nas duas rotas.

- `npm run lint`, `npm run build` e `git diff --check` passaram. O `npm test` passou com 1.512 testes Node e 3.677 Vitest. O teste de paginação que a execução padrão pulou passou em execução isolada com `CHROMIUM_PATH=/usr/bin/chromium`.

## Continuidade

A aprovação editorial do piloto permanece pendente. O próximo lote começa por coração e circulação. Usar Corte anatômico e Modelo 3D como base de regressão e conferir se a aproximação da mitral mantém reconhecíveis os ventrículos e os vasos de referência. Depois, aplicar a mesma conferência de passagem de escala à vilosidade na digestão e ao néfron na excreção. Nesses três capítulos, conferir se a leitura e os controles continuam juntos em 360–390 px e se a etapa ativa permanece visível com movimento reduzido.

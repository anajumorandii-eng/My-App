# Pranchas de atlas em Biologia (Divisão Celular e Embriologia Animal)

**Divisão Celular** (`summary-biologia-divisao-celular`) e **Embriologia Animal** (`summary-biologia-embriologia-animal`) usam o mesmo palco de pranchas de atlas (`AnatomyImmersion`) dos onze sistemas humanos, com ilustrações autorais em corte com fundo transparente (`public/visual-assets/biology-atlas/*.webp`), controles no topo e tema escuro em degradê suave por área (`genetica` e `embriologia`).

## O que foi construído e verificado

| Capítulo | Pranchas e movimento | Evidências |
| --- | --- | --- |
| Divisão Celular | `mitosis.webp`: fibras do fuso puxando cromátides irmãs na anáfase (`2n → 2n`), plano equatorial e foco no centrômero. `meiosis.webp`: sinapse e quiasmas de crossing-over com tração dos homólogos (`2n → n`). | [Mitose (834 px · noite)](divisao-mitose-noite-834.jpg), [Meiose I (834 px · noite)](divisao-meiose-noite-834.jpg) |
| Embriologia Animal | `blastula.webp`: corte da blástula com destaque da blastocele e fluxo de clivagem na blastoderme. `gastrula.webp`: invaginação pelo blastóporo formando o arquêntero (endoderme), bolsas laterais da mesoderme e ectoderme externa. | [Blástula (834 px · noite)](embrio-blastula-noite-834.jpg), [Gástrula (390 px · noite)](embrio-gastrula-noite-390.jpg) |

Todas as etapas foram verificadas em Chromium nas rotas reais (`/visual?summary=...`) em 834 px (claro e escuro) e 390 px (escuro), com `overflowX === 0`, sem colisão entre título e leitura e sem salto de rolagem na alternância de tema.

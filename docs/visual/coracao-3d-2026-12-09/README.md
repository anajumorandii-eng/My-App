# Coração e vasos sanguíneos 3D — revisão anatômica, fluxo e enquadramento

Revisão técnica e visual realizada em 09/12/2026 sobre a revisão `89949d9b` da `main`, na rota `/visual?summary=summary-biologia-coracao-e-vasos-sanguineos`.

## Defeitos corrigidos

| Área | Comportamento anterior | Correção aplicada |
| --- | --- | --- |
| Sincronismo valvular (`heartModel3d.ts`) | `jointPoses` usava `t = 0` como fechado e `t = 0,25` como aberto para todos os ossos, invertendo mitral e tricúspide (fechavam no enchimento e abriam na ejeção) e perdendo os picos reais de cada grupo. | Cada grupo lê os tempos reais de pico do `heart-3d.glb` (`AV`: fechada em `0,200`, aberta em `0,000`; `semilunares`: fechadas em `0,000`, abertas em `0,267`; `ventrículos`: `0,000 → 0,133`; `átrios`: `0,133 → 0,000`). |
| Sangue nas câmaras (`bloodFluid.ts`, `heartModel3d.ts`) | Elipsoides grandes demais atravessavam a parede da veia cava superior, do teto do átrio esquerdo e do ápice, cobriam as valvas e exibiam aspecto plástico enrugado. | Volumes ajustados às paredes internas medidas nos vértices da malha, recuados atrás do plano das valvas e cordas tendíneas, com shader suave de borda esfumada e opacidade diferenciada por etapa. |
| Fluxo direcional 3D (`heartModel3d.ts`) | A ênfase por circuito era descartada (`emphasis > 0`), sem indicação clara de entrada e saída nos grandes vasos em Pulmões, Tecidos e Capilares. | Setas direcionais 3D sincronizadas às fases do ciclo nas veias cavas, tronco e artérias pulmonares, veias pulmonares e ramos do arco aórtico; fluxo coronariano superficial em Capilares (`1×` em Área 8×, `2×` em Área 4×). |
| Enquadramento, zoom e layout (`HeartImmersion.tsx`, `HeartImmersion.css`) | O canvas 3D usava largura `1,28×` com máscara de fade retangular, cortando o lado direito do coração e jogando a valva ampliada para fora do topo; `.cr-bottom` absoluto subia sobre o coração e o título no zoom e no celular; `1×` colidia com título de 4 linhas. | Renderização em canvas completo com `setViewOffset` centrado no palco livre e `computeHeartFitDistance`; `.cr-bottom` e `.cr-temp` em fluxo normal sem sobreposição; todas as quatro valvas (`Tricúspide`, `Mitral`, `Pulmonar`, `Aórtica`) e `Cordas tendíneas` inspecionáveis em Valvas, com selo de estado valvular por fase. |

## Capturas de verificação (build de produção)

- Desktop 1440×900 — [Câmaras · Enchimento](desktop-camaras-enchimento.jpg) · [Câmaras · Ejeção](desktop-camaras-ejecao.jpg) · [Pulmões](desktop-pulmoes.jpg) · [Tecidos](desktop-tecidos.jpg) · [Valvas](desktop-valvas.jpg) · [Zoom Mitral aberta](desktop-zoom-mitral-aberta.jpg) · [Zoom Mitral fechada](desktop-zoom-mitral-fechada.jpg) · [Capilares](desktop-capilares.jpg) · [Tema noite · Ejeção](desktop-noite-ejecao.jpg)
- Celular 390×844 — [Enchimento](celular-390-enchimento.jpg) · [Zoom Mitral](celular-390-zoom-mitral.jpg)
- Celular 360×800 (movimento reduzido) — [Câmaras estáticas](celular-360-movimento-reduzido.jpg)

## Validação técnica

- `npm run lint`: limpo (código de saída 0).
- `npm run test:vitest`: verde (incluindo os novos testes de sincronismo valvular, enquadramento e interface em `src/views/visual-immersive/HeartImmersion.test.tsx`).
- `npm run test:node`: 1.510/1.511 passando na máquina local (a única falha local é `summaryCatalog.test.ts` acusando remoção pré-existente de `materiais brutos/Biologia (v1) 2.pdf` na cópia de trabalho, não alterada por esta branch).
- `npm run build`: verde (cliente Vite + servidor `dist/server.cjs`).
- Sem rolagem horizontal em desktop (1440 px), tablet (834 px) e celulares (390 px e 360 px); zero erros de console ou exceções de página.

## Estado editorial

A validação desta entrega é técnica e anatômica funcional. A aprovação editorial final permanece aberta à revisão da estudante.

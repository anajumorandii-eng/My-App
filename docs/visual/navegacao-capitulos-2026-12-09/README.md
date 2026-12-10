# Navegação Anterior / Próximo no topo da aba Visual (2026-12-09)

## O que mudou

- Adicionado `<nav className="vs-chapter-nav" aria-label="Navegação entre capítulos">` dentro de `<header className="vs-topic-bar">` em `src/views/Visual.tsx`, posicionado após `.vs-domain-toggle` para manter ordem de DOM idêntica à ordem visual em todos os breakpoints.
- Botões nativos `<button type="button" className="vs-chapter-nav-btn">` com rótulos visíveis `Anterior` e `Próximo`, `aria-label` iniciado pelo rótulo visível seguido do título do capítulo vizinho (WCAG 2.5.3), `title` com o destino e `disabled` nos limites da disciplina.
- Indicador de posição `atual / total` (`.vs-chapter-nav-pos`) com `tabular-nums`, texto visual `aria-hidden="true"` e descrição completa em `.sr-only` (`Capítulo N de M em <Disciplina>`), evitando `aria-label` em `<span>` genérico.
- A sequência percorre os capítulos da mesma disciplina (`interactiveSummaries.filter((item) => item.subject === summary.subject)`), evitando saltos entre matérias distintas na ordem global do catálogo (por exemplo, `fis-termologia-calor` no índice 0 seguido de Atualidades no índice 1).
- Em `src/views/VisualNavigation.css`:
  - Acima de `1080px`: uma única linha (`44px minmax(0, 1fr) auto auto`), sem acrescentar altura à barra do topo.
  - Em `<= 1080px`: segunda faixa limpa dentro da própria `.vs-topic-bar` (`grid-column: 1 / -1` com divisória `1px solid var(--vs-line)`), preservando largura legível para o título do capítulo em tablet e celular.
  - Todos os valores de cor usam tokens do tema (`--vs-paper-strong`, `--vs-ink`, `--vs-dim`, `--vs-line`, `--vs-burgundy`), alvos mínimos de `44 × 44 px` e transição zerada sob `prefers-reduced-motion: reduce`.

## Validação em navegador real (Chrome + Playwright + sondas `ux-ui-audit`)

Resultados completos em `browser-results.json`:

- **11 cenários validados**: desktop `1440×900` (claro e escuro), `1280×800` com título longo, tablet paisagem `1366×900`, desktop estreito `1024×768`, iPad retrato `834×1112` (claro e escuro), celular `390×844` (claro, escuro e `prefers-reduced-motion: reduce`) e celular `360×780` (claro).
- **Console e rede**: `0` erros de console e `0` requisições falhas.
- **Overflow horizontal**: `0 px` em todos os 11 cenários.
- **Alvos de toque**: `Anterior` (`93,1 × 44 px`) e `Próximo` (`92,6 × 44 px`) em todas as larguras; `0` falhas de contraste, alvo de toque ou nome acessível nas sondas `probe-core.js` para a barra do topo.
- **Foco por teclado (`probe-focus.js` com Tab real)**: foco visível `2px solid` (via regra editorial compartilhada), contraste `4,23:1` no tema claro e `8,15:1` no tema escuro (aprovado em WCAG 2.2 SC 1.4.11 e SC 2.4.13).
- **Movimento reduzido**: `transitionDuration: 0s` confirmado em `mobile-390-reduced-motion`.
- **Interação real**: em `Calor, temperatura e mudanças de estado` (`1 / 85`, `Anterior` desabilitado), clicar `Próximo` abriu `Cinemática Escalar. Conceitos Fundamentais` (`2 / 85`, `Anterior` habilitado) e clicar `Anterior` retornou a `1 / 85` (`Anterior` desabilitado).

## Capturas salvas

- `desktop-1440-claro.png` / `desktop-1440-escuro.png`
- `desktop-1440-apos-proximo.png`
- `desktop-1280-titulo-longo.png`
- `desktop-estreito-1024-claro.png`
- `ipad-retrato-834-claro.png`
- `celular-390-claro.png` / `celular-390-escuro.png`
- `celular-360-claro.png`

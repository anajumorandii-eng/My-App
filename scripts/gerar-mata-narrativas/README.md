# Mata das narrativas

Fotografa as plantas escaneadas do Poly Haven (CC0) em duas folhas:
`mata.webp` (cor com sombra própria e recorte) e `mata-relevo.webp` (normal).
Cada planta vira dois triângulos na cena; o modelo original passa de um milhão.

1. Baixe os glTF em `<pasta>/<nome>/m.gltf` (1k; capim em 2k).
2. `node scripts/gerar-mata-narrativas/fotografar.cjs <pasta> <saida>`
3. `python3 scripts/gerar-mata-narrativas/montar.py <saida>`

`montar.py` imprime a tabela de celas usada em `src/views/visual-narrativa/mata.ts`.

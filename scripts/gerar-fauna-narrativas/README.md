# Fauna animada das narrativas 3D

Gera `public/visual-assets/narrativas/fauna/<bicho>.bin` e a pele `.webp`. Cada
espécie vira duas malhas (perto e bando) com as poses de cada clipe já
calculadas; o app lê a pose numa textura (`src/views/visual-narrativa/fauna.ts`).

Os modelos de origem não entram no repositório. Baixe cada um do Sketchfab como
`<nome>.glb` e rode, com o Playwright no `NODE_PATH`:

    node assar.cjs <pasta .glb> <node_modules/three> <node_modules/meshoptimizer> <saida> [nomes]

Confira `ver-<nome>.png` antes de copiar: ele mostra os quadros de cada malha.
A pele sai em PNG; converta para WebP (qualidade 82; 1024 px para onça, raposa
e sapo, 512 px para os demais).

O passo da capivara, do coelho e da onça à espreita é calculado aqui, porque a
animação original dobrava a perna errada ou não existia. A joaninha é modelada
em `pagina.js`: a escaneada tinha a casca duplicada e rasgava ao simplificar.

## Créditos (CC BY 4.0, também na tela)

| Bicho | Modelo | Autoria |
| --- | --- | --- |
| onça | [jaguar](https://sketchfab.com/3d-models/91c61c329d2a4668816f81f08dfcd492) | Ear.Rodriguez |
| capivara | [capybara](https://sketchfab.com/3d-models/95f171f43a9149438988de80c30eaf35) | Ear.Rodriguez |
| raposa | [Fox](https://sketchfab.com/3d-models/4e37c303f8a241aaa2511bd9f3019273) | Alexei Ostapenko |
| coelho | [Rabbit Rigged](https://sketchfab.com/3d-models/e7213589744d436b9d96e2dbb31198a5) | FourthGreen |
| garça | [heron volando gaviota](https://sketchfab.com/3d-models/a00a11504d694db59202fe7f981e2d61) | Anginio.Torres.Rodriguez |
| sapo-cururu | [Cane Toad](https://sketchfab.com/3d-models/12fa30dcf033449e9ded127ab03903f6) | RISD Nature Lab |
| pulgão | [Green Peach Aphid](https://sketchfab.com/3d-models/7965851eaaab44af9db80d1713859d54) | CMoth |

# Moldes de gente, bichos e navio das narrativas 3D

Gera `gente*.bin` e `bichos*.bin` de `public/visual-assets/narrativas/`. Os
modelos de origem não entram no repositório: baixe cada um do Sketchfab como
`sk/<uid>.glb` na pasta de trabalho (os IDs e autores estão em
`docs/visual/narrativas-humanas/README.md`) e crie `out/`.

Rode de dentro da pasta de trabalho, com esta pasta no `PYTHONPATH`. Precisa de
numpy, scipy, Pillow e fast-simplification.

- `python3 assa.py out`: monta corpo, roupa e cabeça em cada pose.
- `python3 bicho.py`: cavalo, boi, camelo, ovelha e caravela.

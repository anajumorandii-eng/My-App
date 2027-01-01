# Esculturas de Biologia

As ilustrações de `public/visual-assets/cell-atlas/` são cenas 3D escritas em
Python e renderizadas no Blender (Cycles, só CPU). Nenhuma imagem saiu de um
gerador de imagens nem foi copiada: a forma, a textura e o corte estão nestes arquivos.

```bash
python3.13 -m venv v && v/bin/pip install bpy scikit-image scipy     # fora do repositório
mkdir -p renders
cd scripts/blender
SOCOR=1 ESC=.5 AM=16 OUT=../../renders ../../v/bin/python nucleo.py   # rascunho
OUT=../../renders AM=36 ../../v/bin/python nucleo.py                  # final, 1 a 4 min
cd ../..
python3 scripts/blender/publicar.py renders public/visual-assets/cell-atlas nucleo
```

Alguns arquivos fazem mais de uma peça, escolhida pelo argumento:

| Arquivo | Argumento → peça |
| --- | --- |
| `cromatina.py` | sem argumento → compacta; `a` → aberta |
| `lisossomo.py` | sem argumento → lisossomo; `p` → peroxissomo |
| `agua.py` | `c` → água em volta do cátion; `a` → em volta do ânion |
| `coacervado.py` | `g` → coacervado; `v` → protocélula |
| `reservas.py` | `glicogenio`, `celulose` ou `adiposo` |
| `proteinas.py` | `cadeia`, `dobrada`, `hemoglobina` ou `colageno` |
| `bacteria.py` | `x` → bactéria; `divisao` → bipartição |
| `divisao.py` | `mitose`, `pares` ou `separa` (meiose I) |
| `folha.py` | `corte` → folha; `aberto` ou `fechado` → estômato |
| `vasos.py` | `xilema` ou `raiz` |
| `vermes.py` | `chato` ou `cilindrico` |
| `enzima.py` | `aberta`, `ajustada`, `produtos` ou `desnaturada` |

- `kit.py`: materiais (tecido com veios e brilho úmido), corte, luz e câmera.
- `rende()` também grava a distância de cada ponto à câmera (`<nome>-z.png`) e,
  com `pecas=G`, cada peça solta. Serviam às cenas em cartão, apagadas quando
  todo capítulo ganhou tela inteira; `publicar.py` leva só a ilustração.
- As esculturas abrem a Leitura Crivo de Biologia (`src/lib/readingChapterArt.ts`).
  Só as citadas ali ficam em `cell-atlas/`.

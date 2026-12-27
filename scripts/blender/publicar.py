"""Leva os renders do Blender para o atlas: `<arte>.webp` e `<arte>-depth.webp`.

A profundidade vem da própria escultura (distância à câmera), e não de um
modelo que a estima da pintura. O formato é o de `public/visual-assets/RELEVO.md`.

Uso: python3 scripts/blender/publicar.py <pasta-dos-renders> <pasta-do-atlas> nome [...]
"""
import json
import re
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from scipy import ndimage

LADO, PISO = 512, .2
MANIFESTO = Path(__file__).resolve().parents[2] / 'src/views/visual-immersive/atlasPieces.data.json'


def publica(origem, destino, nome):
    arte = Image.open(f'{origem}/{nome}.png').convert('RGBA')
    arte.save(f'{destino}/{nome}.webp', quality=86, alpha_quality=90, method=6)
    faixa = relevo(f'{origem}/{nome}-z.png', f'{destino}/{nome}-depth.webp', arte.size)
    if Path(f'{origem}/{nome}').is_dir():
        pecas(origem, destino, nome, arte.size, faixa)


def pecas(origem, destino, nome, tamanho, faixa):
    """Fundo e peças soltas, já renderizados em separado, e a caixa de cada uma no manifesto."""
    pasta = Path(destino) / 'pieces' / nome
    pasta.mkdir(parents=True, exist_ok=True)
    Image.open(f'{origem}/{nome}/plate.png').convert('RGBA').save(pasta / 'plate.webp', quality=88, alpha_quality=95, method=6)
    relevo(f'{origem}/{nome}/plate-z.png', pasta / 'plate-depth.webp', tamanho, faixa)
    largura, altura = tamanho
    caixas = {}
    for arquivo in sorted(Path(f'{origem}/{nome}').glob('*.png')):
        if arquivo.stem.startswith('plate'):
            continue
        imagem = Image.open(arquivo).convert('RGBA')
        x0, y0, x1, y1 = imagem.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
        imagem.crop((x0, y0, x1, y1)).save(pasta / f'{arquivo.stem}.webp', quality=90, alpha_quality=100, method=6)
        caixas[arquivo.stem] = [round(v, 5) for v in (x0 / largura, y0 / altura, (x1 - x0) / largura, (y1 - y0) / altura)]
    dados = json.loads(MANIFESTO.read_text())
    base = '/' + str(Path(destino).resolve().relative_to(MANIFESTO.parents[3] / 'public'))
    dados[f'{base}/{nome}.webp'] = {'plate': f'{base}/pieces/{nome}/plate.webp', 'pieces': caixas}
    texto = json.dumps(dict(sorted(dados.items())), indent=2, ensure_ascii=False)
    texto = re.sub(r'\[\s*([^\[\]{}]*?)\s*\]', lambda c: '[' + re.sub(r'\s+', ' ', c[1]) + ']', texto)
    MANIFESTO.write_text(texto + '\n')


def relevo(entrada, saida, tamanho_arte, faixa=None):
    """Distância à câmera no formato do atlas. `faixa` mantém o fundo na mesma escala da cena inteira."""
    bruto = cv2.imread(str(entrada), cv2.IMREAD_UNCHANGED).astype(np.float32)
    z, alfa = bruto[..., 0] / 65535, bruto[..., 3] / 65535
    escala = LADO / max(tamanho_arte)
    tamanho = (round(tamanho_arte[0] * escala), round(tamanho_arte[1] * escala))
    dentro = alfa > .98
    _, (iy, ix) = ndimage.distance_transform_edt(~dentro, return_indices=True)
    z = cv2.resize(z[iy, ix], tamanho, interpolation=cv2.INTER_AREA)
    dentro = cv2.resize(dentro.astype(np.float32), tamanho, interpolation=cv2.INTER_AREA) > .5
    lo, hi = faixa or np.percentile(z[dentro], [1, 99])
    z = PISO + (1 - PISO) * np.clip((z - lo) / max(hi - lo, 1e-6), 0, 1)
    # Degrau abrupto entre a peça da frente e o fundo estica a pintura no giro:
    # a mediana tira o grão e o borrão curto transforma o degrau em rampa.
    z = cv2.GaussianBlur(cv2.medianBlur(z.astype(np.float32), 5), (0, 0), 2.2)
    d = np.round(np.clip(z, 0, 1) * 65535).astype(np.uint16)
    rgb = np.dstack([d >> 8, d & 255, np.zeros_like(d)]).astype(np.uint8)
    Image.fromarray(rgb, 'RGB').save(saida, lossless=True, quality=100, method=6)
    return lo, hi


if __name__ == '__main__':
    for nome in sys.argv[3:]:
        publica(sys.argv[1], sys.argv[2], nome)
        print(nome)

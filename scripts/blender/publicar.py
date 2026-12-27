"""Leva os renders do Blender para o atlas: `<arte>.webp` e `<arte>-depth.webp`.

A profundidade vem da própria escultura (distância à câmera), e não de um
modelo que a estima da pintura. O formato é o de `public/visual-assets/RELEVO.md`.

Uso: python3 scripts/blender/publicar.py <pasta-dos-renders> <pasta-do-atlas> nome [...]
"""
import sys

import cv2
import numpy as np
from PIL import Image
from scipy import ndimage

LADO, PISO = 512, .2


def publica(origem, destino, nome):
    arte = Image.open(f'{origem}/{nome}.png').convert('RGBA')
    arte.save(f'{destino}/{nome}.webp', quality=86, alpha_quality=90, method=6)
    bruto = cv2.imread(f'{origem}/{nome}-z.png', cv2.IMREAD_UNCHANGED).astype(np.float32)
    z, alfa = bruto[..., 0] / 65535, bruto[..., 3] / 65535
    escala = LADO / max(arte.size)
    tamanho = (round(arte.width * escala), round(arte.height * escala))
    dentro = alfa > .98
    _, (iy, ix) = ndimage.distance_transform_edt(~dentro, return_indices=True)
    z = cv2.resize(z[iy, ix], tamanho, interpolation=cv2.INTER_AREA)
    dentro = cv2.resize(dentro.astype(np.float32), tamanho, interpolation=cv2.INTER_AREA) > .5
    lo, hi = np.percentile(z[dentro], [1, 99])
    z = PISO + (1 - PISO) * np.clip((z - lo) / max(hi - lo, 1e-6), 0, 1)
    # Degrau abrupto entre a peça da frente e o fundo estica a pintura no giro:
    # a mediana tira o grão e o borrão curto transforma o degrau em rampa.
    z = cv2.GaussianBlur(cv2.medianBlur(z.astype(np.float32), 5), (0, 0), 2.2)
    d = np.round(np.clip(z, 0, 1) * 65535).astype(np.uint16)
    saida = np.dstack([d >> 8, d & 255, np.zeros_like(d)]).astype(np.uint8)
    Image.fromarray(saida, 'RGB').save(f'{destino}/{nome}-depth.webp', lossless=True, quality=100, method=6)


if __name__ == '__main__':
    for nome in sys.argv[3:]:
        publica(sys.argv[1], sys.argv[2], nome)
        print(nome)

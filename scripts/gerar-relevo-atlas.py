"""Gera o mapa de profundidade (`<arte>-depth.webp`) de uma ilustração do atlas.

Segue o formato descrito em `public/visual-assets/RELEVO.md`:

- Depth Anything V2 Small (Apache-2.0), pesos ONNX de
  https://huggingface.co/onnx-community/depth-anything-v2-small. Passe o
  arquivo com `--modelo`; ele não vai para o repositório (são ~100 MB).
- WebP sem perda, lado maior de até 512 px, 16 bits em dois canais (R alto, G
  baixo). Com 8 bits a luz rasante mostrava degraus nas paredes.
- Fora da silhueta (alfa da ilustração), o mapa repete o valor do vizinho de
  dentro mais próximo, tomado depois de uma erosão de 4 px: a borda da
  pintura não dobra para trás. Parte fina que a erosão apagaria guarda o
  próprio valor.
- Uma cúpula leve pela distância à borda arredonda a silhueta.

Uso:
    python3 scripts/gerar-relevo-atlas.py --modelo model.onnx public/visual-assets/biology-atlas/x.webp [...]
"""

import argparse
import sys

import cv2
import numpy as np
import onnxruntime as ort
from PIL import Image
from scipy import ndimage

LADO = 512
ENTRADA = 518
EROSAO = 4
CUPULA = .12
PISO = .2


def profundidade(sessao, rgb):
    """Profundidade inversa do modelo (maior = mais perto), no tamanho de `rgb`."""
    h, w = rgb.shape[:2]
    x = cv2.resize(rgb, (ENTRADA, ENTRADA), interpolation=cv2.INTER_CUBIC).astype(np.float32) / 255
    x = (x - [.485, .456, .406]) / [.229, .224, .225]
    x = x.transpose(2, 0, 1)[None].astype(np.float32)
    nome = sessao.get_inputs()[0].name
    saida = sessao.run(None, {nome: x})[0][0]
    return cv2.resize(saida.astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC)


def mapa(sessao, caminho):
    arte = Image.open(caminho).convert('RGBA')
    escala = LADO / max(arte.size)
    tamanho = (round(arte.width * escala), round(arte.height * escala))
    pequena = np.asarray(arte.resize(tamanho, Image.LANCZOS)).astype(np.float32)
    alfa = pequena[..., 3] / 255
    # O modelo vê a pintura sobre papel claro, não sobre o preto do alfa zero:
    # contra o preto ele lia a borda inteira como um degrau para frente.
    rgb = (pequena[..., :3] * alfa[..., None] + 238 * (1 - alfa[..., None])).astype(np.uint8)
    bruto = profundidade(sessao, rgb)

    dentro = alfa > .5
    if not dentro.any():
        raise SystemExit(f'{caminho}: ilustração sem silhueta')
    nucleo = ndimage.binary_erosion(dentro, iterations=EROSAO)
    # Parte fina que a erosão apaga inteira (fita, axônio) fica com o próprio valor.
    rotulos, quantos = ndimage.label(dentro)
    for indice in range(1, quantos + 1):
        parte = rotulos == indice
        if not (nucleo & parte).any():
            nucleo |= parte
    lo, hi = np.percentile(bruto[nucleo], [1, 99])
    # O fundo da pintura começa em 0,2, não em zero: os mapas já publicados
    # têm o quartil de baixo nessa altura, e com zero o fundo afundava bem
    # atrás do plano de repouso (`RELIEF_REST`) e esticava a borda no giro.
    valor = PISO + (1 - PISO) * np.clip((bruto - lo) / max(hi - lo, 1e-6), 0, 1)

    _, (iy, ix) = ndimage.distance_transform_edt(~nucleo, return_indices=True)
    valor = valor[iy, ix]

    borda = ndimage.distance_transform_edt(dentro)
    raio = max(6.0, .06 * max(tamanho))
    valor = valor * (1 - CUPULA) + CUPULA * np.sqrt(np.clip(borda / raio, 0, 1))
    valor = cv2.GaussianBlur(valor.astype(np.float32), (0, 0), .8)

    dezesseis = np.round(np.clip(valor, 0, 1) * 65535).astype(np.uint16)
    saida = np.zeros((*dezesseis.shape, 3), np.uint8)
    saida[..., 0] = dezesseis >> 8
    saida[..., 1] = dezesseis & 255
    destino = caminho[:-len('.webp')] + '-depth.webp'
    Image.fromarray(saida, 'RGB').save(destino, lossless=True, quality=100, method=6)
    return destino


def main():
    leitor = argparse.ArgumentParser()
    leitor.add_argument('--modelo', required=True)
    leitor.add_argument('artes', nargs='+')
    args = leitor.parse_args()
    sessao = ort.InferenceSession(args.modelo, providers=['CPUExecutionProvider'])
    for arte in args.artes:
        if not arte.endswith('.webp'):
            sys.exit(f'{arte}: esperava .webp')
        print(mapa(sessao, arte))


if __name__ == '__main__':
    main()

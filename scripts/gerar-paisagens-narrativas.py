"""Paisagens 360 graus das narrativas de Humanas, de fotos do Poly Haven (CC0).

Cada foto vira duas imagens: `paisagem-<nome>.webp`, a faixa do horizonte em
alta (de -12 a 18 graus, ou ate 34 na mata), e `alto-<nome>.webp`, o resto do
ceu, em baixa. Guardar a esfera inteira em alta custaria oito vezes mais para
mostrar chao, que a cena ja tem.

Uso: python3 scripts/gerar-paisagens-narrativas.py <pasta-dos-jpg> [nome ...]
Os JPG sao os "Tonemapped JPG" de cada HDRI em https://polyhaven.com/hdris
"""
import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
SAIDA = Path(__file__).resolve().parent.parent / 'public/visual-assets/narrativas'
LARGO = 6144
# nome: (foto, coluna 0..1 que fica atras da cena, graus de topo, brilho, saturacao, retoques [x0,y0,x1,y1] em fracao da foto)
FOTOS = {
    'colinas': ('golden_gate_hills', .60, 18, 1.0, .9, []),
    'campos': ('lilienstein', .74, 18, 1.0, .85, []),
    'serra': ('champagne_castle_1', .24, 18, 1.25, .95, []),
    'montanhas': ('alps_field', .55, 18, 1.0, .9, []),
    'andes': ('kiara_5_noon', .56, 18, 1.05, .85, []),
    'sertao': ('fouriesburg_mountain_midday', .45, 18, 1.12, .95, []),
    'dunas': ('goegap', .37, 18, 1.0, .85, []),
    'antiga': ('pizzo_pernice', .72, 18, 1.05, .85, []),
    'devastado': ('minedump_flats', .27, 18, .9, .6, []),
    'casario': ('rosendal_plains_1', .55, 18, 1.0, .85, []),
    'fabricas': ('quarry_01', .30, 18, .95, .75, []),
    'costa': ('cannon', .47, 18, 1.0, .95, []),
    'inverno': ('snowy_field', .62, 18, 1.0, .75, []),
    'metropole': ('shanghai_riverside', .12, 18, 1.0, .85, []),
    'floresta': ('whipple_creek_regional_park_04', .48, 34, .85, .95, []),
}

def main(pasta, nomes):
    for nome in nomes or FOTOS:
        foto, centro, topo, brilho, cor, retoques = FOTOS[nome]
        im = cv2.imread(str(Path(pasta) / f'{foto}.jpg'))
        h, w = im.shape[:2]
        for x0, y0, x1, y1 in retoques:
            m = np.zeros((h, w), np.uint8); m[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)] = 255
            im = cv2.inpaint(im, m, 9, cv2.INPAINT_TELEA)
        im = cv2.resize(im, (LARGO, LARGO // 2), interpolation=cv2.INTER_AREA)
        im = np.roll(im, int((.5 - centro) * LARGO), axis=1)
        f = im.astype(np.float32); cinza = f.mean(axis=2, keepdims=True)
        im = np.clip((cinza + (f - cinza) * cor) * brilho, 0, 255).astype(np.uint8)
        linha = lambda g: int(round((90 - g) / 180 * LARGO / 2))
        faixa, alto = im[linha(topo):linha(-12)], im[:linha(topo) + 1]
        Image.fromarray(faixa[:, :, ::-1]).save(SAIDA / f'paisagem-{nome}.webp', quality=58 if topo > 18 else 70, method=6)
        alto = cv2.resize(alto, (1024, 256), interpolation=cv2.INTER_AREA)
        Image.fromarray(alto[:, :, ::-1]).save(SAIDA / f'alto-{nome}.webp', quality=92, method=6)
        print(nome, faixa.shape, (SAIDA / f'paisagem-{nome}.webp').stat().st_size // 1024, 'KB')

main(sys.argv[1], sys.argv[2:])

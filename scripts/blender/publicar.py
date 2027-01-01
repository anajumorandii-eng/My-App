"""Leva os renders do Blender para a pasta das esculturas: `<arte>.webp`.

Uso: python3 scripts/blender/publicar.py <pasta-dos-renders> <pasta-de-destino> nome [...]
"""
import sys

from PIL import Image

if __name__ == '__main__':
    origem, destino, *nomes = sys.argv[1:]
    for nome in nomes:
        Image.open(f'{origem}/{nome}.png').convert('RGBA').save(f'{destino}/{nome}.webp', quality=86, alpha_quality=90, method=6)
        print(nome)

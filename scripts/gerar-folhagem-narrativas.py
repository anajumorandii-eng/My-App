#!/usr/bin/env python3
"""Monta o atlas de folhagem das narrativas 3D com modelos do Poly Haven (CC0).

uso: python3 -I scripts/gerar-folhagem-narrativas.py PASTA_DE_CACHE

Quatro colunas por duas linhas. A copa é feita de cartões com um ramo cada um:
uma folha por cartão custaria milhares deles por árvore.
  0 folha larga   1 folha miúda   2 pinheiro   3 capim
  4 samambaia     5 palma         6 lâmina     7 espiga
"""
import json, math, os, random, subprocess, sys
import numpy as np
from PIL import Image

C = 384
cache = sys.argv[1]
destino = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'visual-assets', 'narrativas')
os.makedirs(cache, exist_ok=True)
random.seed(4)


def baixar(url, nome):
    f = os.path.join(cache, nome)
    if not os.path.exists(f):
        subprocess.run(['curl', '-sf', '-m', '90', '-o', f, url], check=True)
    return f


def folha(ativo, prefixo=''):
    d = json.load(open(baixar(f'https://api.polyhaven.com/files/{ativo}', ativo + '.json')))
    cor, alfa = (prefixo + 'diff', prefixo + 'alpha') if prefixo else ('Diffuse', 'Alpha')
    im = Image.open(baixar(d[cor]['1k']['png']['url'], f'{ativo}_{prefixo}cor.png')).convert('RGB')
    im.putalpha(Image.open(baixar(d[alfa]['1k']['png']['url'], f'{ativo}_{prefixo}alfa.png')).convert('L'))
    return im


def corte(im, x0, y0, x1, y1):
    l = im.width; p = im.crop((int(x0 * l), int(y0 * l), int(x1 * l), int(y1 * l))); return p.crop(p.getchannel('A').point(lambda a: 255 * (a > 90)).getbbox())


def colar(tela, peca, x, y, alto, giro, claro=1.0):
    """`x, y` é o pé da peça; ela cresce para cima e depois gira em torno dele."""
    p = peca.resize((max(1, int(peca.width * alto / peca.height)), int(alto)), Image.LANCZOS)
    q = Image.new('RGBA', (int(alto * 2.4),) * 2); q.paste(p, (q.width // 2 - p.width // 2, q.height // 2 - p.height)); q = q.rotate(giro, Image.BICUBIC)
    r, g, b, a = q.split(); q = Image.merge('RGBA', [k.point(lambda v: min(255, int(v * claro))) for k in (r, g, b)] + [a])
    tela.alpha_composite(q.crop((max(0, q.width // 2 - x), max(0, q.height // 2 - y), min(q.width, q.width // 2 - x + C), min(q.height, q.height // 2 - y + C))), (max(0, x - q.width // 2), max(0, y - q.height // 2)))


nova = lambda: Image.new('RGBA', (C, C))
ilha, jaca, pinho, samb, capim = folha('island_tree_01', 'leaves_'), folha('jacaranda_tree', 'leaves_'), folha('fir_tree_01', 'twig_'), folha('fern_02'), folha('grass_medium_01')
largas = [corte(ilha, a, b, c, d) for a, b, c, d in ((.16, .01, .335, .385), (.36, .02, .485, .3), (.0, .62, .2, .93), (.21, .56, .36, .97), (.42, .6, .57, .98))]
penas = [corte(jaca, .3, .02, .99, .48).transpose(Image.ROTATE_270), corte(jaca, .25, .58, .99, .99).transpose(Image.ROTATE_90)]
frondes = [corte(samb, .33, .02, .47, .76), corte(samb, .7, .1, .84, .9)]
ramos = [corte(pinho, .3, .4, .64, .78), corte(pinho, .63, .45, .97, .82), corte(pinho, .64, .03, .96, .37)]
moitas = [corte(capim, .19, .765, .46, .88), corte(capim, .58, .74, .85, .87), corte(capim, .24, .885, .5, .98), corte(capim, .57, .885, .75, .98)]

celas = [nova() for _ in range(8)]
for i in range(86):
    a = random.uniform(0, 360); r = C * (.42 * math.sqrt(random.random()) - .12); k = i / 86
    colar(celas[0], random.choice(largas), int(C / 2 + math.cos(math.radians(a)) * r), int(C / 2 - math.sin(math.radians(a)) * r), C * random.uniform(.15, .24), a - 90 + random.uniform(-40, 40), .5 + .75 * k)
for i in range(17):
    a = i * 137.5; colar(celas[1], random.choice(penas), int(C / 2 + math.cos(math.radians(a)) * -30), int(C / 2 + math.sin(math.radians(a)) * 30), C * random.uniform(.34, .45), a - 90, .55 + .6 * i / 17)
for i, (g, h) in enumerate(((62, .5), (-62, .5), (32, .66), (-32, .66), (0, .9), (15, .75), (-15, .75))): colar(celas[2], ramos[i % 3], C // 2, C - 14, C * h, g, .75 + .06 * i)
for i in range(9): colar(celas[3], moitas[i % 4], int(C * (.24 + .52 * ((i * 5) % 9) / 8)), C - 1, C * random.uniform(.5, .92), random.uniform(-9, 9), .6 + .5 * i / 9)
for g in (0, 34, -34, 62, -62, 17, -17): colar(celas[4], random.choice(frondes), C // 2, C - 8, C * (.9 - abs(g) * .0045), g, .75 + .3 * random.random())
colar(celas[5], frondes[0].resize((int(frondes[0].width * 1.9), frondes[0].height)), C // 2, C - 2, C * .98, 0, 1)
for i in range(15): colar(celas[6], largas[3].resize((max(8, largas[3].width // 5), largas[3].height)), int(C * (.5 + random.uniform(-.1, .1))), int(C * (1 - .035 * i)), C * random.uniform(.42, .66), random.uniform(-40, 40), .6 + .035 * i)
for i in range(13):
    x = int(C * (.1 + .8 * i / 12)); g = random.uniform(-7, 7); h = random.uniform(.72, .97)
    colar(celas[7], largas[3].resize((max(3, largas[3].width // 22), largas[3].height)), x, C, C * h * .8, g, .9); colar(celas[7], pinho_espiga := corte(pinho, .54, .1, .62, .24), int(x - math.sin(math.radians(g)) * C * h * .72), int(C - C * h * .7), C * .25, g, 1.5)

atlas = Image.new('RGBA', (C * 4, C * 2))
for i, c in enumerate(celas):
    a = np.asarray(c).astype(float); m = a[:, :, 3] > 100; rgb = (a[:, :, :3] / 255) ** 2.2; media = rgb[m].mean(0)
    # Cor dividida pela média, como nas tramas; e cor também onde é transparente, para a borda não escurecer ao reduzir.
    rel = rgb / media; n = np.where(m[..., None], rel, 1); n = np.clip(n / 2.6, 0, 1) ** (1 / 2.2) * 255
    alfa = np.asarray(c.getchannel('A')).copy(); alfa[:3] = alfa[-1:] = 0; alfa[:, :3] = alfa[:, -3:] = 0
    atlas.paste(Image.fromarray(np.dstack([n, alfa]).astype(np.uint8), 'RGBA'), (i % 4 * C, i // 4 * C))
f = os.path.join(destino, 'folhagem.webp'); atlas.save(f, quality=78, alpha_quality=70, method=6, exact=True); print(os.path.getsize(f) // 1024, 'KB')

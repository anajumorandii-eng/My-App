#!/usr/bin/env python3
"""Monta as tramas e os céus das narrativas 3D a partir do Poly Haven (CC0).

uso: python3 -I scripts/gerar-materiais-narrativas.py PASTA_DE_CACHE

Sai uma tira por mapa, com uma trama por andar, porque o shader lê tudo de uma
textura em camadas: uma chamada de desenho serve à cena inteira.
  tramas.webp   cor, já dividida pela média (128 = média), para a cor da peça
                continuar mandando e a foto entrar como variação
  relevos.webp  normal x, normal y e aspereza
  ceu-*.webp    metade de cima do céu, girada para o sol ficar sempre no mesmo
                lado, que é de onde a luz da cena vem
"""
import json, os, subprocess, sys
import cv2
import numpy as np
from PIL import Image

LADO = 512
# A ordem é a dos índices de FEITO em kit.ts.
TRAMAS = [
    ('beige_wall_001', .5), ('clay_roof_tiles_02', 1), ('rustic_stone_wall', 1), ('dark_wooden_planks', 1), ('reed_roof_04', 1), ('forrest_ground_01', 1),
    ('plaster_grey_04', 1), ('denim_fabric_03', 1), ('cobblestone_floor_04', 1), ('leafy_grass', 1), ('brick_4', 1), ('coast_sand_01', 1),
    ('brown_mud_dry', 1), ('snow_02', 1), ('rock_face', 1), ('bark_brown_02', 1), ('marble_01', 1),
]
CEUS = {'dia': 'kloofendal_48d_partly_cloudy_puresky', 'tarde': 'kloppenheim_06_puresky', 'noite': 'qwantani_moonrise_puresky', 'guerra': 'overcast_soil_puresky', 'inverno': 'snow_field_puresky'}
SOL_EM_U = .875  # direção (-9, y, 9) no mapa equirretangular do three.js

cache = sys.argv[1]
destino = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'visual-assets', 'narrativas')
os.makedirs(cache, exist_ok=True)


def baixar(url, nome):
    f = os.path.join(cache, nome)
    if not os.path.exists(f):
        subprocess.run(['curl', '-sf', '-m', '90', '-o', f, url], check=True)
    return f


def arquivos(ativo):
    return json.load(open(baixar(f'https://api.polyhaven.com/files/{ativo}', ativo + '.json')))


cores, relevos, medias = [], [], []
for ativo, forca in TRAMAS:
    d = arquivos(ativo)
    dif, nor, arm = (cv2.imread(baixar(d[k]['1k']['jpg']['url'], f'{ativo}_{k}.jpg'))[:, :, ::-1].astype(np.float32) / 255 for k in ('Diffuse', 'nor_gl', 'arm'))
    dif = cv2.resize(dif, (LADO, LADO), interpolation=cv2.INTER_AREA) ** 2.2
    nor, arm = (cv2.resize(x, (LADO, LADO), interpolation=cv2.INTER_AREA) for x in (nor, arm))
    m = dif.reshape(-1, 3).mean(0); medias.append((ativo, (m ** (1 / 2.2)).round(3).tolist()))
    # A oclusão entra na cor: fresta escura é metade do que faz a pedra parecer pedra.
    r = 1 + (dif / m * (.35 + .65 * arm[:, :, :1]) / (.35 + .65 * arm[:, :, 0].mean()) - 1) * forca
    cores.append(np.clip(r / 2.6, 0, 1) ** (1 / 2.2))
    relevos.append(np.dstack([nor[:, :, 0], nor[:, :, 1], arm[:, :, 1]]))


def salvar(lista, nome, q):
    f = os.path.join(destino, nome)
    Image.fromarray((np.concatenate(lista) * 255 + .5).clip(0, 255).astype(np.uint8)).save(f, quality=q, method=6)
    print(nome, os.path.getsize(f) // 1024, 'KB')


salvar(cores, 'tramas.webp', 74); salvar(relevos, 'relevos.webp', 72)
for a, m in medias: print(' ', a, m)

for nome, ativo in CEUS.items():
    h = cv2.imread(baixar(arquivos(ativo)['hdri']['4k']['hdr']['url'], ativo + '.hdr'), cv2.IMREAD_UNCHANGED)[:, :, ::-1]
    l = h.mean(2); topo = l[:l.shape[0] // 2]
    sol = np.unravel_index(cv2.GaussianBlur(topo, (0, 0), 6).argmax(), topo.shape)
    h = np.roll(h, int(SOL_EM_U * h.shape[1]) - sol[1], axis=1)[:h.shape[0] // 2]
    h = cv2.resize(h, (2048, 512), interpolation=cv2.INTER_AREA)
    x = h * (.42 / np.median(h[256:].mean(2)))
    x = (x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14)  # curva de filme: segura o sol sem lavar o azul
    salvar([np.clip(x, 0, 1) ** (1 / 2.2)], f'ceu-{nome}.webp', 80)
    base = np.clip(x[-6:], 0, 1).reshape(-1, 3).mean(0) ** (1 / 2.2); print('   horizonte #%02x%02x%02x' % tuple(int(v * 255) for v in base))

#!/usr/bin/env python3
"""Enxuga um modelo .glb de licença livre para as cenas do Visual.

O arquivo original traz texturas em PNG de 2 a 4 mil pixels e canais que a cena
não lê (metal, oclusão): dezenas de MB para a estudante baixar. Aqui ficam só
cor e relevo, em WebP, e a normal e a coordenada de textura em inteiro curto.

    python3 -I scripts/preparar-modelo-visual.py entrada.glb saida.glb [lado=1024]

O crédito do autor vai em public/visual/orgaos/ATTRIBUTION.md.
"""
import io, json, struct, sys
import numpy as np
from PIL import Image

origem, destino = sys.argv[1:3]
lado = int(sys.argv[3]) if len(sys.argv) > 3 else 1024
b = open(origem, 'rb').read()
if b[:4] != b'glTF':
    sys.exit('Não é um .glb')
n = struct.unpack('<I', b[12:16])[0]
j, dados = json.loads(b[20:20 + n]), b[28 + n:]
TIPO = {5120: 'i1', 5121: 'u1', 5122: '<i2', 5123: '<u2', 5125: '<u4', 5126: '<f4'}
LARGO = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}


def le(i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = np.dtype(TIPO[a['componentType']]); k = LARGO[a['type']]
    o = v.get('byteOffset', 0) + a.get('byteOffset', 0); passo = v.get('byteStride', t.itemsize * k)
    bruto = np.frombuffer(dados, 'u1', passo * (a['count'] - 1) + t.itemsize * k, o)
    return np.lib.stride_tricks.as_strided(bruto, (a['count'], t.itemsize * k), (passo, 1)).copy().view(t).reshape(-1, k)


bufs, views, acc = bytearray(), [], []


def poe(x, alvo=None):
    while len(bufs) % 4: bufs.append(0)
    v = {'buffer': 0, 'byteOffset': len(bufs), 'byteLength': len(x)}
    if alvo: v['target'] = alvo
    bufs.extend(x); views.append(v); return len(views) - 1


def atributo(a, tipo, comp, alvo=34962, **mais):
    acc.append({'bufferView': poe(a.tobytes(), alvo), 'componentType': comp, 'count': len(a), 'type': tipo, **mais}); return len(acc) - 1


def imagem(tex, tamanho, q, modo='RGB'):
    v = j['bufferViews'][j['images'][j['textures'][tex]['source']]['bufferView']]; o = v.get('byteOffset', 0)
    im = Image.open(io.BytesIO(dados[o:o + v['byteLength']])).convert(modo); im.thumbnail((tamanho, tamanho), Image.LANCZOS)
    s = io.BytesIO(); im.save(s, 'WEBP', quality=q, method=6); imagens.append({'mimeType': 'image/webp', 'bufferView': poe(s.getvalue())})
    texturas.append({'extensions': {'EXT_texture_webp': {'source': len(imagens) - 1}}, 'sampler': 0}); return {'index': len(texturas) - 1}


imagens, texturas, malhas, materiais, vertices, faces = [], [], [], [], 0, 0
usados = {p.get('material', 0) for m in j['meshes'] for p in m['primitives']}
for i, m in enumerate(j.get('materials', [])):
    # Peça deixada de fora na redução continua na lista, para não mudar o número das outras, mas sem a textura.
    if i not in usados: materiais.append({'name': m.get('name', '')}); continue
    esp = m.get('extensions', {}).get('KHR_materials_pbrSpecularGlossiness', {}); cor = m.get('pbrMetallicRoughness', {}).get('baseColorTexture') or esp.get('diffuseTexture'); novo = {'name': m.get('name', ''), 'pbrMetallicRoughness': {'metallicFactor': 0, 'roughnessFactor': .5}}
    # Pelo e nadadeira são folhas recortadas pela transparência: sem ela viram retalhos opacos.
    if cor: novo['pbrMetallicRoughness']['baseColorTexture'] = imagem(cor['index'], lado, 86, 'RGB' if m.get('alphaMode', 'OPAQUE') == 'OPAQUE' else 'RGBA')
    if m.get('normalTexture'): novo['normalTexture'] = imagem(m['normalTexture']['index'], lado, 90)
    # A cena só recorta o material que se declara transparente: sem o modo, o canal alfa vai no arquivo e ninguém o lê.
    if m.get('alphaMode', 'OPAQUE') != 'OPAQUE': novo.update({k: m[k] for k in ('alphaMode', 'alphaCutoff') if k in m})
    materiais.append(novo)
for m in j['meshes']:
    ps = []
    for p in m['primitives']:
        A = p['attributes']; pos, nor, uv, ix = le(A['POSITION']), le(A['NORMAL']), le(A['TEXCOORD_0']).astype('f4'), le(p['indices']).ravel()
        uv = uv - np.floor(uv.min(0)) if uv.min() < 0 or uv.max() > 1 else uv; ni = np.zeros((len(nor), 4), 'i1'); ni[:, :3] = np.round(nor * 127); vertices += len(pos); faces += len(ix) // 3
        at = {'POSITION': atributo(pos.astype('<f4'), 'VEC3', 5126, min=pos.min(0).tolist(), max=pos.max(0).tolist()), 'NORMAL': 0}
        v = atributo(ni, 'VEC3', 5120, normalized=True); views[acc[v]['bufferView']]['byteStride'] = 4; at['NORMAL'] = v
        # Quem vem pintado nos vértices não tem textura: a coordenada zerada só pesaria no arquivo.
        if uv.any() or 'COLOR_0' not in A: at['TEXCOORD_0'] = atributo(np.round(uv * 65535).astype('<u2'), 'VEC2', 5123, normalized=True) if uv.max() <= 1 else atributo(uv.astype('<f4'), 'VEC2', 5126)
        if 'COLOR_0' in A:
            c = le(A['COLOR_0'])[:, :3]; c = c if c.dtype.kind == 'f' else c / np.iinfo(c.dtype).max; q = np.full((len(c), 4), 255, 'u1'); q[:, :3] = np.round(np.clip(c, 0, 1) * 255)
            v = atributo(q, 'VEC3', 5121, normalized=True); views[acc[v]['bufferView']]['byteStride'] = 4; at['COLOR_0'] = v
        if 'JOINTS_0' in A:
            w = le(A['WEIGHTS_0']); w = np.round(w / np.maximum(w.sum(1, keepdims=True), 1e-6) * 255).astype('u1')
            at['JOINTS_0'] = atributo(le(A['JOINTS_0']).astype('u1'), 'VEC4', 5121); at['WEIGHTS_0'] = atributo(w, 'VEC4', 5121, normalized=True)
        curto = len(pos) < 65536; ps.append({'attributes': at, 'indices': atributo(ix.astype('<u2' if curto else '<u4'), 'SCALAR', 5123 if curto else 5125, 34963), 'material': p.get('material', 0)})
    malhas.append({'name': m.get('name', ''), 'primitives': ps})
vistos = {}


def inteiro(i):
    if i not in vistos:
        a = j['accessors'][i]; x = le(i); extra = {k: a[k] for k in ('min', 'max') if k in a}
        acc.append({'bufferView': poe(x.tobytes()), 'componentType': a['componentType'], 'count': a['count'], 'type': a['type'], **extra}); vistos[i] = len(acc) - 1
    return vistos[i]


# Modelo com juntas (o coração aberto) guarda o esqueleto e as poses, que movem as valvas.
peles = [{**x, 'inverseBindMatrices': inteiro(x['inverseBindMatrices'])} for x in j.get('skins', [])]
animos = [{**x, 'samplers': [{**q, 'input': inteiro(q['input']), 'output': inteiro(q['output'])} for q in x['samplers']]} for x in j.get('animations', [])]
while len(bufs) % 4: bufs.append(0)
nos = [{k: v for k, v in x.items() if k in ('name', 'children', 'matrix', 'translation', 'rotation', 'scale', 'mesh', 'skin')} for x in j['nodes']]
novo = {'asset': {'version': '2.0', 'extras': j['asset'].get('extras', {})}, 'extensionsUsed': ['EXT_texture_webp', 'KHR_mesh_quantization'], 'extensionsRequired': ['EXT_texture_webp', 'KHR_mesh_quantization'], 'scene': 0, 'scenes': [j['scenes'][j.get('scene', 0)]], 'nodes': nos, 'meshes': malhas, 'materials': materiais, 'images': imagens, 'textures': texturas, 'samplers': [{'magFilter': 9729, 'minFilter': 9987, 'wrapS': 10497, 'wrapT': 10497}], 'accessors': acc, 'bufferViews': views, 'buffers': [{'byteLength': len(bufs)}]}
if peles: novo['skins'] = peles
if animos: novo['animations'] = animos
t = json.dumps(novo, separators=(',', ':')).encode(); t += b' ' * (-len(t) % 4)
with open(destino, 'wb') as f:
    f.write(struct.pack('<III', 0x46546C67, 2, 28 + len(t) + len(bufs)) + struct.pack('<II', len(t), 0x4E4F534A) + t + struct.pack('<II', len(bufs), 0x004E4942) + bytes(bufs))
print(destino, vertices, 'vértices', faces, 'faces', (28 + len(t) + len(bufs)) // 1024, 'KB', novo['asset']['extras'])

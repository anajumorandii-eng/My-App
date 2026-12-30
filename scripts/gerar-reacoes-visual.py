"""Gera src/views/visual-mergulho/reacoes.ts: reações com os mesmos átomos dos dois lados.

O número depois de ':' na fórmula diz quem é quem antes e depois; os hidrogênios
sem número vão para o lugar mais próximo. O produto é girado para ficar o mais
parado possível em relação ao reagente, então o que se move na tela é só o que a
reação muda. Uso: pip install rdkit scipy && python3 scripts/gerar-reacoes-visual.py
"""
import numpy as np
from rdkit import Chem
from rdkit.Chem import AllChem
from scipy.optimize import linear_sum_assignment
from scipy.spatial.transform import Rotation

ESCALA = 0.5
# nome: ([(fórmula, x, y)...] antes, [(fórmula, x, y)...] depois)
R = {
    'hidrogenacao': ([('[CH2:1]=[CH2:2]', 0, -0.45), ('[H][H]', 0, 0.85)], [('[CH3:1][CH3:2]', 0, 0)]),
    'halogenacao': ([('[CH2:1]=[CH2:2]', 0, -0.5), ('[Cl:3][Cl:4]', 0, 0.95)], [('[Cl:3][CH2:1][CH2:2][Cl:4]', 0, 0)]),
    'markovnikov': ([('[CH3:1][CH:2]=[CH2:3]', 0, -0.55), ('[Cl:4][H:5]', 0, 0.95)], [('[CH3:1][CH:2]([Cl:4])[CH2:3][H:5]', 0, 0)]),
    'hidratacao': ([('[CH2:1]=[CH2:2]', 0, -0.45), ('[OH2:3]', 0, 0.9)], [('[CH3:1][CH2:2][OH:3]', 0, 0)]),
    'cloracao': ([('[CH4:1]', 0, -0.7), ('[Cl:2][Cl:3]', 0, 0.8)], [('[CH3:1][Cl:2]', 0, -0.7), ('[ClH:3]', 0, 0.8)]),
    'bromacao': ([('[cH:1]1[cH:2][cH:3][cH:4][cH:5][cH:6]1', 0, -0.5), ('[Br:7][Br:8]', 0, 1.2)], [('[c:1]1([Br:7])[cH:2][cH:3][cH:4][cH:5][cH:6]1', 0, -0.65), ('[BrH:8]', 0, 1.6)]),
    'nucleofilica': ([('[CH3:1][CH2:2][Br:3]', 0, -0.5), ('[OH-:4]', 0, 0.95)], [('[CH3:1][CH2:2][OH:4]', 0, -0.5), ('[Br-:3]', 0, 1.0)]),
    'oxidacao-branda': ([('[CH2:1]=[CH2:2]', 0, -0.5), ('[OH2:3]', -0.7, 0.85), ('[O:4]', 0.7, 0.85)], [('[OH:3][CH2:1][CH2:2][OH:4]', 0, 0)]),
    'oxidacao-energica': ([('[CH3:1]/[CH:2]=[CH:3]/[CH3:4]', 0, 0), ('[O:5]', -0.95, 1.05), ('[O:6]', 0.95, 1.05), ('[O:7]', -0.95, -1.05), ('[O:8]', 0.95, -1.05)], [('[CH3:1][C:2](=[O:5])[OH:7]', 0, -1.0), ('[CH3:4][C:3](=[O:6])[OH:8]', 0, 1.0)]),
    'oxidacao-primario': ([('[CH3:1][CH2:2][OH:3]', 0, -0.4), ('[O:4]', 0, 1.0)], [('[CH3:1][CH:2]=[O:3]', 0, -0.4), ('[OH2:4]', 0, 1.0)]),
    'oxidacao-aldeido': ([('[CH3:1][CH:2]=[O:3]', 0, -0.4), ('[O:4]', 0, 1.0)], [('[CH3:1][C:2](=[O:3])[OH:4]', 0, 0)]),
    'oxidacao-secundario': ([('[CH3:1][CH:2]([OH:3])[CH3:5]', 0, -0.4), ('[O:4]', 0, 1.05)], [('[CH3:1][C:2](=[O:3])[CH3:5]', 0, -0.4), ('[OH2:4]', 0, 1.1)]),
    'hemiacetal': ([('[CH3:1][CH:2]=[O:3]', 0, -0.75), ('[CH3:5][OH:4]', 0, 0.8)], [('[CH3:1][CH:2]([OH:3])[O:4][CH3:5]', 0, 0)]),
    'esterificacao': ([('[CH3:1][C:2](=[O:3])[OH:4]', 0, -0.8), ('[OH:5][CH2:6][CH3:7]', 0, 0.8)], [('[CH3:1][C:2](=[O:3])[O:5][CH2:6][CH3:7]', 0, -0.45), ('[OH2:4]', 0, 1.05)]),
    'transesterificacao': ([('[CH3:1][C:2](=[O:3])[O:5][CH2:6][CH3:7]', 0, -0.55), ('[OH:8][CH3:9]', 0, 1.0)], [('[CH3:1][C:2](=[O:3])[O:8][CH3:9]', 0, -0.8), ('[OH:5][CH2:6][CH3:7]', 0, 0.8)]),
    'saponificacao': ([('[CH3:1][C:2](=[O:3])[O:5][CH2:6][CH3:7]', 0, -0.5), ('[OH-:8]', 0, 1.05)], [('[CH3:1][C:2](=[O:3])[O-:8]', 0, -0.8), ('[OH:5][CH2:6][CH3:7]', 0, 0.8)]),
    'amida': ([('[CH3:1][C:2](=[O:3])[OH:4]', 0, -0.8), ('[NH2:5][CH3:6]', 0, 0.8)], [('[CH3:1][C:2](=[O:3])[NH:5][CH3:6]', 0, -0.45), ('[OH2:4]', 0, 1.05)]),
}
rng = np.random.default_rng(3)

def molde(s, x, y):
    p = Chem.SmilesParserParams(); p.removeHs = False; m = Chem.AddHs(Chem.MolFromSmiles(s, p))
    if m.GetNumAtoms() > 1:
        ids = AllChem.EmbedMultipleConfs(m, 12, randomSeed=5); e = AllChem.MMFFOptimizeMoleculeConfs(m, maxIters=2000) if AllChem.MMFFHasAllMoleculeParams(m) else [(0, 0)] * len(ids)
        X = m.GetConformer(int(ids[int(np.argmin([q[1] for q in e]))])).GetPositions()
    else:
        X = np.zeros((1, 3))
    X = X - X.mean(0); G = np.array([a.GetAtomicNum() > 1 for a in m.GetAtoms()]); B = X[G] if G.sum() > 2 else X
    if len(B) > 1:
        _, _, V = np.linalg.svd(B - B.mean(0)); V = V if np.linalg.det(V) > 0 else np.diag([1, 1, -1]) @ V; X = X @ V.T
    Chem.Kekulize(m, clearAromaticFlags=True)
    return [a.GetSymbol() for a in m.GetAtoms()], [a.GetAtomMapNum() for a in m.GetAtoms()], X * ESCALA, np.array([x, y, 0.]), [(b.GetBeginAtomIdx(), b.GetEndAtomIdx(), int(b.GetBondTypeAsDouble())) for b in m.GetBonds()]

def perto(X, lim):
    # produtos que se atravessam na tela custam caro: a distância mínima é a de dois átomos que quase se tocam
    m = [np.linalg.norm(X[lim[i]:lim[i + 1], None, :2] - X[None, lim[j]:lim[j + 1], :2], axis=2).min() for i in range(len(lim) - 1) for j in range(i)]
    return 60 * sum(max(0, .8 - d) for d in m)

def faz(nome, antes, depois):
    A = [molde(*q) for q in antes]; B = [molde(*q) for q in depois]
    s = sum((q[0] for q in A), []); n = sum((q[1] for q in A), []); P = np.concatenate([q[2] + q[3] for q in A])
    S = sum((q[0] for q in B), []); N = sum((q[1] for q in B), [])
    assert sorted(s) == sorted(S), (nome, sorted(s), sorted(S))
    fixo = {j: n.index(k) for j, k in enumerate(N) if k}; livreA = [i for i, k in enumerate(n) if not k]; livreB = [j for j, k in enumerate(N) if not k]
    assert sorted(s[i] for i in livreA) == sorted(S[j] for j in livreB) and all(s[i] == S[j] for j, i in fixo.items()), nome
    lim = np.cumsum([0] + [len(q[0]) for q in B]); melhor = (1e9, None, None)
    for tent in range(300):
        rot = [Rotation.random(random_state=int(rng.integers(1 << 30))) if tent or len(B) > 9 else Rotation.identity() for _ in B]
        for _ in range(8):
            X = np.concatenate([r.apply(q[2]) + q[3] for r, q in zip(rot, B)]); C = ((P[livreA][:, None] - X[livreB][None]) ** 2).sum(2) if livreA else np.zeros((0, 0)); C = C + np.array([[0 if s[i] == S[j] else 1e6 for j in livreB] for i in livreA]).reshape(C.shape)
            r, c = linear_sum_assignment(C); par = dict(fixo); par.update({livreB[j]: livreA[i] for i, j in zip(r, c)}); alvo = np.array([P[par[j]] for j in range(len(S))]); custo = ((X - alvo) ** 2).sum() + perto(X, lim)
            if custo < melhor[0]: melhor = (custo, X.copy(), par)
            for k, q in enumerate(B):
                if len(q[0]) > 1:
                    w = alvo[lim[k]:lim[k + 1]]; rot[k] = Rotation.align_vectors(w - w.mean(0), q[2])[0]
    _, X, par = melhor; volta = {i: j for j, i in par.items()}; f = lambda c: f'{c:.2f}'.replace('-0.00', '0.00').replace('0.', '.', 1) if abs(c) < 1 else f'{c:.2f}'
    ats = [f"['{s[i]}', {', '.join(f(c) for c in P[i])}, {', '.join(f(c) for c in X[volta[i]])}]" for i in range(len(s))]
    la, b = [], 0
    for q in A: la += [(i + b, j + b, k) for i, j, k in q[4]]; b += len(q[0])
    lb = [(par[i + lim[k]], par[j + lim[k]], o) for k, q in enumerate(B) for i, j, o in q[4]]
    e = lambda L: '[' + ', '.join(f'[{i}, {j}, {k}]' if k > 1 else f'[{i}, {j}]' for i, j, k in L) + ']'
    print(f'{nome}: {len(s)} átomos, folga {perto(X, lim):.2f}, ordem', ' '.join(f'{i}{x}{k or ""}' for i, (x, k) in enumerate(zip(s, n))))
    return f"  '{nome}': {{ a: [{', '.join(ats)}], antes: {e(la)}, depois: {e(lb)} }},"

with open('src/views/visual-mergulho/reacoes.ts', 'w') as f:
    f.write("/** Gerado por scripts/gerar-reacoes-visual.py: não edite à mão. Cada átomo traz o lugar antes e o lugar depois. */\nimport type { Elo, Simbolo } from './pecasQuimica';\n\ntype Passagem = { a: readonly (readonly [Simbolo, number, number, number, number, number, number])[]; antes: readonly Elo[]; depois: readonly Elo[] };\nexport const REACOES = {\n")
    f.write('\n'.join(faz(k, *q) for k, q in R.items()))
    f.write("\n} as const satisfies Record<string, Passagem>;\nexport type NomeDaReacao = keyof typeof REACOES;\n")

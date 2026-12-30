"""Gera src/views/visual-mergulho/moleculas.ts a partir das fórmulas abaixo.

A geometria sai do RDKit (campo de força MMFF), e não de coordenada escrita à
mão: em molécula de vinte átomos o ângulo errado aparece, e a leitura do
capítulo depende da forma. Uso: pip install rdkit && python3 scripts/gerar-moleculas-visual.py
"""
from rdkit import Chem
from rdkit.Chem import AllChem
import numpy as np

ESCALA = 0.5  # unidades da cena por ångström, a mesma das moléculas de pecasMedida.ts
M = {
    # hidrocarbonetos
    'metano': 'C', 'etano': 'CC', 'propano': 'CCC', 'butano': 'CCCC', 'isobutano': 'CC(C)C', 'pentano': 'CCCCC', 'isopentano': 'CCC(C)C', 'neopentano': 'CC(C)(C)C',
    'octano': 'CCCCCCCC', 'isoctano': 'CC(C)CC(C)(C)C', 'dimetilhexano': 'CCCC(C)C(C)C', 'eteno': 'C=C', 'propeno': 'CC=C', 'etino': 'C#C', 'benzeno': 'c1ccccc1', 'tolueno': 'Cc1ccccc1', 'ciclohexano': 'C1CCCCC1', 'limoneno': 'CC1=CC[C@@H](CC1)C(C)=C',
    'but2eno-cis': 'C/C=C\\C', 'but2eno-trans': 'C/C=C/C', 'butadieno': 'C=CC=C', 'dodecano': 'CCCCCCCCCCCC', 'but1eno': 'C=CCC', 'metilbutano': 'CC(C)CC',
    # halogenados e reações
    'clorometano': 'CCl', 'cloroetano': 'CCCl', 'dicloroetano': 'ClCCCl', 'cloropropano2': 'CC(C)Cl', 'cloropropano1': 'CCCCl', 'bromobenzeno': 'Brc1ccccc1', 'nitrobenzeno': 'O=[N+]([O-])c1ccccc1', 'tnt': 'Cc1c([N+](=O)[O-])cc([N+](=O)[O-])cc1[N+](=O)[O-]', 'dibromoetano': 'BrCCBr',
    # oxigenados
    'metanol': 'CO', 'etanol': 'CCO', 'propanol1': 'CCCO', 'propanol2': 'CC(C)O', 'terc-butanol': 'CC(C)(C)O', 'glicerol': 'OCC(O)CO', 'etilenoglicol': 'OCCO', 'eter-dimetilico': 'COC', 'eter-dietilico': 'CCOCC', 'metoxietano': 'COCC', 'hidroxipropanoico': 'CC(O)C(=O)O', 'etanal': 'CC=O', 'metanal': 'C=O', 'propanal': 'CCC=O', 'propanona': 'CC(C)=O',
    'acido-acetico': 'CC(=O)O', 'acido-formico': 'O=CO', 'acido-butanoico': 'CCCC(=O)O', 'etanoato-de-etila': 'CC(=O)OCC', 'acetato-de-isoamila': 'CC(=O)OCCC(C)C', 'butanoato-de-etila': 'CCCC(=O)OCC', 'fenol': 'Oc1ccccc1', 'vanilina': 'COc1cc(C=O)ccc1O',
    # nitrogenados
    'metilamina': 'CN', 'dimetilamina': 'CNC', 'trimetilamina': 'CN(C)C', 'etanamida': 'CC(N)=O', 'propanamida': 'CCC(N)=O', 'etanonitrila': 'CC#N', 'cafeina': 'Cn1c(=O)c2c(ncn2C)n(C)c1=O', 'paracetamol': 'CC(=O)Nc1ccc(O)cc1', 'aspirina': 'CC(=O)Oc1ccccc1C(=O)O', 'anilina': 'Nc1ccccc1',
    # quirais: o par é o reflexo exato, para a cena do espelho
    'lactico-r': 'C[C@@H](O)C(=O)O',
    # gorduras, sabão e biodiesel
    'acido-estearico': 'CCCCCCCCCCCCCCCCCC(=O)O', 'acido-oleico': 'CCCCCCCC/C=C\\CCCCCCCC(=O)O', 'acido-elaidico': 'CCCCCCCC/C=C/CCCCCCCC(=O)O', 'acido-palmitico': 'CCCCCCCCCCCCCCCC(=O)O',
    'triglicerideo': 'CCCCCCCC(=O)OCC(OC(=O)CCCCCCC)COC(=O)CCCCCCC', 'biodiesel': 'CCCCCCCC/C=C\\CCCCCCCC(=O)OC', 'estearato': 'CCCCCCCCCCCCCCCCCC(=O)[O-]',
    # polímeros e seus monômeros
    'acido-tereftalico': 'O=C(O)c1ccc(cc1)C(=O)O', 'acido-adipico': 'OC(=O)CCCCC(=O)O', 'hexanodiamina': 'NCCCCCCN', 'cloreto-de-vinila': 'C=CCl', 'estireno': 'C=Cc1ccccc1', 'tetrafluoreteno': 'FC(F)=C(F)F', 'isopreno': 'C=C(C)C=C', 'pet': 'CC(=O)OCCOC(=O)c1ccc(cc1)C(=O)OCCO', 'nailon': 'CC(=O)NCCCCCCNC(=O)CCCCC(=O)NC',
    # combustíveis e ambiente
    'enxofre-tiofeno': 'c1ccsc1', 'benzopireno': 'c1ccc2c(c1)cc1ccc3cccc4ccc2c1c34', 'cfc12': 'FC(F)(Cl)Cl', 'ddt': 'Clc1ccc(cc1)C(c1ccc(Cl)cc1)C(Cl)(Cl)Cl',
}
ALONGA = {'octano', 'dodecano', 'acido-estearico', 'acido-oleico', 'acido-elaidico', 'acido-palmitico', 'biodiesel', 'estearato', 'pentano', 'butano', 'nailon', 'pet', 'hexanodiamina', 'acido-adipico'}

def faz(nome, s, espelho=False):
    m = Chem.AddHs(Chem.MolFromSmiles(s))
    ids = AllChem.EmbedMultipleConfs(m, 60 if nome in ALONGA else 12, randomSeed=11)
    r = AllChem.MMFFOptimizeMoleculeConfs(m, maxIters=2000)
    def nota(i):
        X = m.GetConformer(i).GetPositions(); return -np.linalg.norm(X.max(0) - X.min(0)) if nome in ALONGA else r[i][1]
    X = m.GetConformer(min(ids, key=nota)).GetPositions(); X = X - X.mean(0)
    pesados = np.array([a.GetAtomicNum() > 1 for a in m.GetAtoms()]); base = X[pesados] if pesados.sum() > 2 else X
    _, _, V = np.linalg.svd(base - base.mean(0)); V = V if np.linalg.det(V) > 0 else np.diag([1, 1, -1]) @ V  # rotação pura: refletir trocaria o enantiômero
    X = X @ V.T * ESCALA
    if espelho: X = X * [-1, 1, 1]
    Chem.Kekulize(m, clearAromaticFlags=True)
    A = [f"['{a.GetSymbol()}', {', '.join(f'{c:.2f}'.replace('-0.00', '0.00').replace('0.', '.', 1) if abs(c) < 1 else f'{c:.2f}' for c in X[a.GetIdx()])}]" for a in m.GetAtoms()]
    E = [f"[{b.GetBeginAtomIdx()}, {b.GetEndAtomIdx()}" + (f", {int(b.GetBondTypeAsDouble())}]" if b.GetBondTypeAsDouble() > 1 else ']') for b in m.GetBonds()]
    return f"  '{nome}': {{ a: [{', '.join(A)}], l: [{', '.join(E)}] }},"

with open('src/views/visual-mergulho/moleculas.ts', 'w') as f:
    f.write("/** Gerado por scripts/gerar-moleculas-visual.py: não edite à mão. Os átomos seguem a ordem da fórmula, com os hidrogênios no fim. */\nimport type { Atomo, Elo } from './pecasQuimica';\n\nexport const ORGANICAS = {\n")
    f.write('\n'.join([faz(n, s) for n, s in M.items()] + [faz('lactico-s', M['lactico-r'], True)]))
    f.write("\n} as const satisfies Record<string, { a: readonly Atomo[]; l: readonly Elo[] }>;\nexport type NomeOrganico = keyof typeof ORGANICAS;\n")

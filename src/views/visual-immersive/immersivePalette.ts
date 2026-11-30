/**
 * Tinta das cenas imersivas, por matéria.
 *
 * Até aqui as 47 cenas usavam uma tinta só: o verde-noite com acento lima que
 * nasceu na cena da PCR. Isso estava certo para a Biologia e errado para as
 * outras — Matemática, Física e Atualidades abriam com o mesmo fundo, o mesmo
 * botão e o mesmo itálico, e nada na tela dizia de que matéria era o capítulo.
 * O próprio aplicativo já tinha uma identidade por matéria em
 * `src/design-system/crivoSubjects.ts`; a cena simplesmente não a lia.
 *
 * As tintas abaixo partem desse perfil (fundo e atmosfera do `dark`, acento do
 * `primary` ou do `secondary`) e foram ajustadas para canvas: fundo um pouco
 * mais aberto que o do aplicativo, para o brilho radial ter onde aparecer, e
 * acento claro o bastante para servir de texto e de botão.
 *
 * Biologia mantém a tinta noturna antiga, que é a referência aprovada da PCR.
 * No caderno, o vinho que servia a todas virou verde-folha: era o mesmo
 * vermelho de Atualidades e contradizia o lima do tema escuro.
 * Os acentos de cada matéria caem em famílias de cor diferentes (lima, azul,
 * latão, cobre, coral), para a matéria ser reconhecível antes de ler o rótulo.
 * `immersivePalette.test.ts` confere o contraste de texto e de botão.
 */
export type TemaDaCena = 'caderno' | 'noite';
export type MateriaDaCena = 'biologia' | 'fisica' | 'quimica' | 'matematica' | 'atualidades';

/**
 * Textura muito leve do fundo, ligada ao objeto de cada matéria: papel
 * quadriculado, frentes de campo, rede cristalina, meridianos. Fica abaixo de
 * tudo e não leva texto, então não entra na medição de colisão das legendas.
 */
export type MotivoDoFundo = 'nenhum' | 'grade' | 'campo' | 'rede' | 'carta';

export interface Tinta {
  fundo: string;
  brilho: readonly [string, string, string];
  luz: string;
  anel: string;
  poeira: string;
  poeiraGrande: string;
  esfera: readonly [string, string, string];
  reflexo: string;
  fio: string;
  texto: string;
  guia: string;
  ponto: string;
  acento: string;
  motivo: MotivoDoFundo;
  /** Cor do motivo, sem transparência: a opacidade é aplicada no desenho. */
  motivoCor: string;
}

/** Variáveis da casca HTML (título, botões, trilho), na mesma tinta do canvas. */
export interface TintaDaCasca {
  bg: string;
  panel: string;
  ink: string;
  dim: string;
  accent: string;
  onAccent: string;
}

const PAPEL = {
  fundo: '#f6f0e3', brilho: ['#fffaf0', '#f3ebdb', '#ebe1cd'], luz: '#ffffff40', anel: '#2a211814', poeira: '#8a7d68', poeiraGrande: '#c9b99a',
  esfera: ['#ffffff', '#3a3026', '#1f1812'], reflexo: '#ffffff', fio: '#ffffff55', texto: '#3a3026', guia: '#2a211866',
} as const;

const PAPEL_CASCA = { bg: '#f6f0e3', panel: '#fffaf0', ink: '#2a2118', dim: '#6b5f50', onAccent: '#fffaf0' } as const;

function caderno(acento: string, motivo: MotivoDoFundo): { canvas: Tinta; casca: TintaDaCasca } {
  return {
    canvas: { ...PAPEL, ponto: acento, acento, motivo, motivoCor: acento },
    casca: { ...PAPEL_CASCA, accent: acento },
  };
}

export const TINTAS: Record<MateriaDaCena, Record<TemaDaCena, { canvas: Tinta; casca: TintaDaCasca }>> = {
  biologia: {
    noite: {
      canvas: {
        fundo: '#071b19', brilho: ['#285442', '#163b31', '#071b19'], luz: '#d1eaae13', anel: '#d0ebbb12', poeira: '#d4ecc9', poeiraGrande: '#ddf7c8',
        esfera: ['#f6ffe8', '#284d42', '#071f1c'], reflexo: '#f6ffea', fio: '#eeffe833', texto: '#d8eddf', guia: '#d6ebcf66', ponto: '#ecffda', acento: '#d4f68c',
        motivo: 'nenhum', motivoCor: '#d4f68c',
      },
      casca: { bg: '#071b19', panel: '#0b2621', ink: '#edf4df', dim: '#b1c4b9', accent: '#d4f68c', onAccent: '#142a21' },
    },
    caderno: caderno('#2c6847', 'nenhum'),
  },
  // Azul-marinho e acento azul elétrico: o `primary` da Física. As frentes de
  // campo no fundo lembram onda e linha de força sem desenhar nenhuma das duas.
  fisica: {
    noite: {
      canvas: {
        fundo: '#08101d', brilho: ['#24406f', '#13244a', '#08101d'], luz: '#bcd2ff12', anel: '#c6d8ff12', poeira: '#c9d9f5', poeiraGrande: '#d9e6ff',
        esfera: ['#f3f7ff', '#26406b', '#081022'], reflexo: '#f5f8ff', fio: '#e8efff33', texto: '#dbe5f6', guia: '#c9d7f066', ponto: '#eef4ff', acento: '#93b9ff',
        motivo: 'campo', motivoCor: '#93b9ff',
      },
      casca: { bg: '#08101d', panel: '#0f1b30', ink: '#eaf0fb', dim: '#a9b8cf', accent: '#93b9ff', onAccent: '#0b1730' },
    },
    caderno: caderno('#2a55a5', 'campo'),
  },
  // Verde-ardósia e cobre, como no perfil de Química; a rede hexagonal do fundo
  // é a do retículo, não a de uma molécula específica.
  quimica: {
    noite: {
      canvas: {
        fundo: '#0c1614', brilho: ['#2f4139', '#172925', '#0c1614'], luz: '#f3dcc612', anel: '#ecd8c412', poeira: '#e2d3c2', poeiraGrande: '#efe0cc',
        esfera: ['#fff7ee', '#3b3d33', '#0e1614'], reflexo: '#fff8f0', fio: '#fff1e233', texto: '#eadfd2', guia: '#e0d2c266', ponto: '#fff1e2', acento: '#eda57a',
        motivo: 'rede', motivoCor: '#eda57a',
      },
      casca: { bg: '#0c1614', panel: '#14211e', ink: '#f4ece2', dim: '#bdb1a4', accent: '#eda57a', onAccent: '#2e180a' },
    },
    caderno: caderno('#8c4519', 'rede'),
  },
  // Grafite frio e latão (o `secondary` da Matemática), com papel quadriculado.
  // O latão fica longe do azul da Física, que é a matéria vizinha no currículo.
  matematica: {
    noite: {
      canvas: {
        fundo: '#0f1418', brilho: ['#2d3a45', '#19232b', '#0f1418'], luz: '#dce7f010', anel: '#d6e2ec12', poeira: '#cfd9e1', poeiraGrande: '#e2eaf0',
        esfera: ['#f5f8fa', '#34434f', '#0f151a'], reflexo: '#f7f9fb', fio: '#eaf0f433', texto: '#dde5ec', guia: '#ccd7e066', ponto: '#f1f5f8', acento: '#e6c47e',
        motivo: 'grade', motivoCor: '#cfdbe6',
      },
      casca: { bg: '#0f1418', panel: '#172029', ink: '#eef2f5', dim: '#a8b4bf', accent: '#e6c47e', onAccent: '#2a1f0a' },
    },
    caderno: caderno('#7a5510', 'grade'),
  },
  // Carvão quente e coral de sinal (o `secondary` de Atualidades), com
  // meridianos e paralelos: o assunto é sempre um lugar no mapa.
  atualidades: {
    noite: {
      canvas: {
        fundo: '#121212', brilho: ['#3a2f27', '#211c19', '#121212'], luz: '#ffe3cf10', anel: '#f2ddd012', poeira: '#e3d6c8', poeiraGrande: '#f0e2d2',
        esfera: ['#fffaf4', '#3a322b', '#121110'], reflexo: '#fffaf4', fio: '#fff3e833', texto: '#ece3d8', guia: '#ded3c666', ponto: '#fff0e4', acento: '#f5868a',
        motivo: 'carta', motivoCor: '#e8dccd',
      },
      casca: { bg: '#121212', panel: '#1d1b19', ink: '#f5efe7', dim: '#b9afa4', accent: '#f5868a', onAccent: '#2e0b0e' },
    },
    caderno: caderno('#a3321c', 'carta'),
  },
};

export const tintaDaCena = (materia: MateriaDaCena, tema: TemaDaCena) => TINTAS[materia][tema];

/** Estilo inline com as variáveis que `PcrImmersion.css` lê. */
export function variaveisDaCasca(materia: MateriaDaCena, tema: TemaDaCena): Record<string, string> {
  const casca = TINTAS[materia][tema].casca;
  return {
    '--bg': casca.bg, '--panel': casca.panel, '--ink': casca.ink, '--dim': casca.dim,
    '--accent': casca.accent, '--on-accent': casca.onAccent,
  };
}

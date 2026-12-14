import type { ImmersivePhase } from './immersiveStage';

export type FluidsKey = 'hidrostatica';

export interface FluidsSpec {
  id: string;
  key: FluidsKey;
  eyebrow: string;
  sectionLabel: string;
  indicator: string;
  watermark: string;
  objeto: string;
  footNote: string;
  compareLabel: string;
  primaryButton: string;
  alternateButton: string;
  canvasDescription: { primary: string; alternate: string };
  phases: readonly ImmersivePhase[];
  alternate: {
    text: string;
    detail: string;
    reading: { number: string; unit: string };
    label: string;
  };
}

export const FLUIDS_CHAPTERS: Record<FluidsKey, FluidsSpec> = {
  hidrostatica: {
    id: 'summary-fisica-hidrostatica-densidade-e-pressao',
    key: 'hidrostatica',
    eyebrow: 'Hidrostática · Pressão e empuxo',
    sectionLabel: 'Cena imersiva 3D: pressão, prensa hidráulica e empuxo',
    indicator: 'Exploração 3D do fluido',
    watermark: 'p',
    objeto: 'tanque de fluido',
    footNote: 'água: d = 1.000 kg/m³ · g = 10 m/s² · p₀ = 100 kPa (atmosfera)',
    compareLabel: 'Corpo na água: flutuar ou afundar',
    primaryButton: 'Bloco que flutua (d = 0,6)',
    alternateButton: 'Bloco que afunda (d = 2,5)',
    canvasDescription: {
      primary: 'Bloco de 2 litros e densidade 0,6 g/cm³ solto num tanque 3D transparente: oscila e estabiliza com 60% submerso, onde o empuxo de 12 N iguala o peso.',
      alternate: 'Bloco de 2 litros e densidade 2,5 g/cm³ afundando num tanque 3D transparente: o empuxo de 20 N não vence o peso de 50 N e ele se apoia no fundo com normal de 30 N.',
    },
    phases: [
      {
        title: ['Mais fundo,', '+ pressão.'],
        kicker: '01 / Coluna de fluido',
        rail: 'Coluna',
        text: 'Dentro de um líquido em repouso, cada camada sustenta o peso das camadas acima. Por isso a pressão cresce com a profundidade h e age igual em todas as direções: p = p₀ + d·g·h.',
        number: '+10 kPa/m',
        unit: 'Cada metro de água',
        action: 'Ver o formato do vaso',
        label: 'Pressão isotrópica',
        detail: 'No ponto marcado, as quatro setas têm o mesmo tamanho: só a profundidade h conta, não a direção. A 2 m de profundidade, d·g·h = 20 kPa somados aos 100 kPa da atmosfera.',
        predict: {
          question: 'Três vasos de formatos bem diferentes ligados pelo fundo ficam com a água na mesma altura ou em alturas diferentes?',
          options: ['Na mesma altura nos três vasos', 'Mais alta no vaso mais largo'],
          right: 0,
          why: 'A pressão no fundo só depende de h (Lei de Stevin). Se um vaso tivesse nível maior, a pressão empurraria a água até igualar.',
        },
      },
      {
        title: ['Stevin: só', 'h importa.'],
        kicker: '02 / Lei de Stevin',
        rail: 'Stevin',
        text: 'Três vasos de formatos diferentes, ligados pelo fundo, enchem juntos até o mesmo nível. A pressão no fundo vale p = p₀ + d·g·h nos três: largura e volume não entram, só a altura h da coluna.',
        number: '20 kPa',
        unit: 'Acréscimo no fundo (h = 2 m)',
        action: 'Aplicar a prensa',
        label: 'Vasos comunicantes',
        detail: 'Por isso um tubo fino e alto cheio de água pode estourar um barril: a pressão vem da altura vertical da coluna, não da quantidade de água.',
        predict: {
          question: 'Uma força de 40 N empurra um êmbolo de 5 cm². No êmbolo de 200 cm², ligado pelo mesmo fluido, a força será…',
          options: ['1.600 N, 40 vezes maior', '40 N, a mesma'],
          right: 0,
          why: 'Pascal: a pressão se transmite igual (p = F/A). F₂ = p·A₂ = 80 kPa × 0,02 m² = 1.600 N.',
        },
      },
      {
        title: ['Prensa: 40 N', '→ 1.600 N.'],
        kicker: '03 / Princípio de Pascal',
        rail: 'Pascal',
        text: 'O êmbolo pequeno (A₁ = 5 cm²) recebe F₁ = 40 N e cria p = 80 kPa. O fluido transmite essa pressão inteira ao êmbolo grande (A₂ = 200 cm²): F₂ = p·A₂ = 1.600 N, que ergue o carro.',
        number: '1.600 N',
        unit: 'F₂ = F₁ · A₂ / A₁ (40×)',
        action: 'Mergulhar um bloco',
        label: 'Mesma pressão (80 kPa)',
        detail: 'Nada é de graça: o êmbolo pequeno desce 40 vezes mais do que o grande sobe (F₁·d₁ = F₂·d₂). Nesta cena a subida do êmbolo grande está ampliada 8× para dar para ver.',
        predict: {
          question: 'Ao afundar um bloco num tanque cheio, o nível sobe. Como fica o empuxo conforme entra mais volume?',
          options: ['Cresce junto com o volume submerso', 'Fica constante desde o início'],
          right: 0,
          why: 'E = d_fluido · V_submerso · g: cada litro a mais deslocado soma 10 N de empuxo na água.',
        },
      },
      {
        title: ['Empuxo sobe', 'com o volume.'],
        kicker: '04 / Arquimedes',
        rail: 'Empuxo',
        text: 'Um bloco de 2 L e 5 kg desce pendurado no dinamômetro. Quanto mais volume entra, mais água ele desloca e maior o empuxo para cima: E = d·V_sub·g, até 20 N com o bloco todo na água.',
        number: '20 N',
        unit: 'E = 1.000 · 0,002 · 10',
        action: 'Flutuar ou afundar?',
        label: 'Peso aparente',
        detail: 'Com o bloco todo submerso, o dinamômetro marca T = P − E = 50 − 20 = 30 N. O volume de água que subiu no tanque é exatamente o volume do bloco: 2 L.',
        predict: {
          question: 'Um bloco de 2 L pesando 12 N (d = 0,6 g/cm³) é solto na água. O que acontece?',
          options: ['Flutua com cerca de 60% submerso', 'Afunda até o fundo'],
          right: 0,
          why: 'Com 100% submerso, E = 20 N > P = 12 N: ele sobe até E = P, o que ocorre com 12/20 = 60% do volume dentro.',
        },
      },
      {
        title: ['Flutuar ×', 'afundar.'],
        kicker: '05 / Densidade relativa',
        rail: 'Flutua',
        text: 'Compare as densidades: se d_corpo < d_fluido, o empuxo máximo supera o peso e o corpo flutua com fração submersa d_corpo/d_fluido (E = P). Se d_corpo > d_fluido, P > E e ele afunda.',
        number: '60%',
        unit: 'Submerso: 0,6 / 1,0 (E = P = 12 N)',
        action: 'Rever a experiência',
        label: 'Compare as densidades',
        detail: 'Alterne entre os dois blocos de 2 L: o mesmo empuxo máximo de 20 N sobra para o de 12 N e não segura o de 50 N, que se apoia no fundo com normal N = P − E = 30 N.',
      },
    ],
    alternate: {
      text: 'O bloco de 2,5 g/cm³ (5 kg, P = 50 N) recebe no máximo E = 20 N. Como P > E, ele afunda e se apoia no fundo com normal N = P − E = 30 N (peso aparente).',
      detail: 'Todo corpo mais denso que o fluido afunda, mesmo grande, e fica mais leve dentro dele: o empuxo tira 20 N do peso sentido.',
      reading: { number: '30 N', unit: 'Normal = P − E' },
      label: 'Bloco denso no fundo',
    },
  },
};

// Índice das discursivas reais da Unifesp (Vestibular Misto, 2º dia,
// "Prova de Conhecimentos Específicos"), 2021 a 2026, tirado da leitura dos
// cadernos oficiais. Ordem fixa da prova: 01–05 Biologia, 06–10 Química,
// 11–15 Física, 16–20 Matemática.
//
// Aqui fica só o assunto de cada questão, nas nossas palavras: o enunciado é
// da banca e não é reproduzido. É contra este índice que o teste confere os
// tipos de cobrança dos temas: toda questão citada existe, e nenhuma questão
// real fica sem tema.

export type UnifespSubject = 'Biologia' | 'Química' | 'Física' | 'Matemática';

export interface UnifespDiscursiveRef {
  year: number;
  q: number;
  subject: UnifespSubject;
  topic: string;
}

export const UNIFESP_DISCURSIVE_YEARS = [2021, 2022, 2023, 2024, 2025, 2026] as const;

export function subjectOfQuestion(q: number): UnifespSubject {
  if (q <= 5) return 'Biologia';
  if (q <= 10) return 'Química';
  if (q <= 15) return 'Física';
  return 'Matemática';
}

const raw: Record<number, string[]> = {
  2021: [
    'Ameba em água do mar (osmose) e cisto como forma de contágio',
    'Síndrome de Kartagener: dineína, cílios e flagelo',
    'Hemácia: ribossomo, medula óssea e metabolismo sem mitocôndria',
    'Incêndio no Pantanal: arara-azul, gado e dispersão do acuri',
    'Heredograma ABO e Rh: genótipo e eritroblastose',
    'Silvita: ligação iônica, distribuição do K⁺ e teor de KCl',
    'Irídio: nêutrons, ligação metálica e equação de reação',
    'Rótulo de refrigerante: sódio em mol/L e energia para aquecer água',
    'Oxalato de cálcio: Kps, decomposição e volume de gás',
    'Síntese da vitamina C: éster, isomeria e redução',
    'Gato que cai do telhado: energia potencial, queda livre e tempo',
    'Jipe com reboque: 2ª lei de Newton e tração no engate',
    'Ciclo de um gás ideal: temperatura, ΔU no ciclo e trabalho',
    'Blocos empilhados: velocidade da luz e índice de refração',
    'Espira em circuito: ddp, corrente e campo magnético no centro',
    'Custos de leitos de UTI: leitura de tabela e porcentagem',
    'Quadrados no plano cartesiano: áreas e circunferência',
    'Polígonos regulares em sequência: distância e trigonometria',
    'Lei de Kleiber: função potência da taxa metabólica',
    'Sorteio de cartas: probabilidade e fórmula geral',
  ],
  2022: [
    'Filariose: hospedeiro, transmissão e bactéria endossimbionte',
    'Enzimas digestivas de suínos no desmame: leitura de gráfico',
    'Fertilização in vitro: espermatogênese e meiose I',
    'Dois genes no fruto: genótipo, 2ª lei e genes ligados',
    'Plantas que se comunicam por voláteis: hipótese e taninos',
    'Etanol anidro, hidratado e salmoura: substância pura e destilação',
    'Produção do ácido nítrico: redutor pelo Nox e volume molar',
    'Indicador azul de bromotimol: gases ácidos e básicos, polaridade',
    'Sacarose: solubilidade em g/L e mol/kg, condutividade',
    'Benzocaína e PABA: funções orgânicas e esterificação',
    'Área de escape de avião: MUV e força de resistência',
    'Cápsula de voo suborbital: energia mecânica e trabalho do peso',
    'Glicerina aquecida em recipiente de vidro: massa, calor e dilatação',
    'Tubos sonoros fechados: comprimento de onda e comprimento do tubo',
    'Bateria com resistência interna e três resistores',
    'Círculo com duas cordas paralelas: área e raio',
    'Retas que se cruzam a 30°: equação da reta',
    'Composição do preço da gasolina: porcentagens',
    'Fios de cabelo ao longo dos anos: função exponencial',
    'Prisma triangular regular: áreas das bases e lateral',
  ],
  2023: [
    'Fusão de células humana e de camundongo: bicamada e proteínas',
    'Pneumatóforos do mangue: solo pobre em oxigênio e fixação',
    'Gel anticoncepcional masculino: hormônios, sangue e colesterol',
    'DNA de Leonardo da Vinci: cromossomo Y e DNA mitocondrial',
    'Paulistinha transgênico: competição e nível trófico',
    'Atmosfera de Marte: Lewis e geometria do CO₂, estados físicos',
    'Etilenoglicol a partir de óxido de etileno: rendimento',
    'Bário em efluentes: g/L, mol/L e Kps do sulfato de bário',
    'Pilha: polo negativo, fluxo de elétrons e novo padrão de potencial',
    'Curcumina: funções orgânicas e isomeria',
    'Bola chutada na encosta: energia cinética e lançamento',
    'Ciclo de gás monoatômico: trabalho e equação de Clapeyron',
    'Tábua sobre o tanque: equilíbrio de torques e força no pino',
    'Banhista em onda senoidal: velocidade, frequência e MHS',
    'Circuito com chave: carga, potência e resistência',
    'Massa do coração do beija-flor: estimativa e proporção',
    'Fio dobrado em ângulos retos: medidas e área',
    'Onda marítima modelada por seno: parâmetros e comprimento',
    'Compra de figurinhas: sistema e equação do 2º grau',
    'Banda com quatro instrumentos: permutação e crescimento percentual',
  ],
  2024: [
    'Fluxo de energia: PPB, PPL e perda de calor entre níveis',
    'Dengue e covid: vírus como parasita intracelular e vetor',
    'Anemia falciforme: mutação pontual e vantagem contra a malária',
    'Albinismo e polidactilia: gametas, 2ª lei e heredograma',
    'Guarás e carotenoides: manguezal e cadeia alimentar',
    'Tungstênio da scheelita: Nox e massa com rendimento',
    'Carbonato de cálcio impuro: geometria do CO₂ e pureza por gás',
    'Benzoato de sódio: hidrólise, Le Chatelier e pH',
    'Enxofre-35: partícula beta, isóbaros e atividade',
    'Miconazol: função oxigenada, carbonos terciários e quiral',
    'Caixa sobre barra articulada: torque e tração',
    'Água com cubos de gelo: vazão e equilíbrio térmico',
    'Aquário com glicerina e espelhos: reflexão total e refração',
    'Onda que passa de uma corda a outra: velocidade e frequência',
    'Boneco de cilindros condutores: resistividade e circuito',
    'Jardineiro e palmeiras: menor caminho e sequência',
    'Parábola por foco e diretriz: vértice e equação',
    'Pirâmide oblíqua: volume e planificação',
    'Função em linguagem de programação: leitura de algarismos',
    'Turistas por nacionalidade: probabilidade condicional',
  ],
  2025: [
    'Bromélia-tanque: epífita, ureia e excreção do embrião',
    'Hipercolesterolemia familiar: receptor de LDL e infarto',
    'Percevejos e planta introduzida: seleção direcional',
    'Intestino delgado: microvilosidades, músculo e doença celíaca',
    'Cor e forma do pelo: dominância incompleta e probabilidade',
    'Ar em La Paz: pressão parcial do O₂ e densidade',
    'Selenito de sódio: função, ligação e porcentagem de selênio',
    'Etilenoglicol anticongelante: molalidade e crioscopia',
    'Produção de metanol: Kp, pressão, Hess e temperatura',
    'Trilinoleína: lipídio, éster, hidrogenação e hidrólise',
    'Sinuca: colisão elástica e tempo até a caçapa',
    'Gás ideal em dois caminhos: temperatura e energia interna',
    'Lente convergente projetando slide: posição e tamanho da imagem',
    'Laser na retina: comprimento de onda, energia e refração',
    'Circuito retangular e fio: ddp, resistência e força magnética',
    'Planos de streaming: inequações afim e quadrática',
    'Lago em forma de prisma: geometria plana e volume',
    'Gasto com apostas: notação científica e porcentagem do PIB',
    'Aniversariantes: princípio da casa dos pombos',
    'Função trigonométrica: identidade e mínimo pelo gráfico',
  ],
  2026: [
    'Javaporco: espécie, exótica invasora e relações ecológicas',
    'Bactéria que carrega vírus contra o câncer: imunidade',
    'Potencial hídrico: turgescência e transpiração',
    'Vitamina D: cálcio, contração muscular e pele',
    'Atrofia muscular espinhal: splicing, RNAm e terapia antissenso',
    'Ferro e vapor de água: Kp, Nox, ΔH e Le Chatelier',
    'Maçarico oxiacetilênico: Lewis, geometria e combustão',
    'Eletrólise de cromo: carga e carga do íon pela Faraday',
    'Amerício-241: nêutrons, meia-vida e equação nuclear',
    'Acetilcisteína: funções, pH e concentração saturada',
    'Densidade da água do mar com a pressão: profundidade e empuxo',
    'Proveta que transborda: dilatação aparente e real',
    'Espelhos planos e convexo: imagens e raio refletido',
    'Barco nas ondas: frequência, velocidade e trabalho do peso',
    'Circuito com chave: amperímetro, potência e resistência equivalente',
    'Prismas por quatro características: probabilidade e contagem',
    'Pontos do time de basquete: média e progressão aritmética',
    'Segmento que corta um quadrado: semelhança e áreas',
    'Função definida por partes: imagem e valor',
    'Quadrados na diagonal: tangente e perímetro',
  ],
};

export const unifespDiscursiveIndex: UnifespDiscursiveRef[] = Object.entries(raw).flatMap(([year, topics]) =>
  topics.map((topic, i) => ({ year: Number(year), q: i + 1, subject: subjectOfQuestion(i + 1), topic })),
);

/** "2025 q06" → referência; undefined se a questão não existe no índice. */
export function unifespRef(code: string): UnifespDiscursiveRef | undefined {
  const m = /^(\d{4}) q(\d{1,2})$/.exec(code);
  if (!m) return undefined;
  return unifespDiscursiveIndex.find((r) => r.year === Number(m[1]) && r.q === Number(m[2]));
}

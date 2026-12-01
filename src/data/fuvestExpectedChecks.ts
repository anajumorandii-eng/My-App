// O que o corretor confere em cada item das discursivas da Fuvest, uma lista
// por item, na ordem dos subItems — o mesmo formato de famerpExpectedChecks.
//
// A Fuvest publica "respostas esperadas" para a 2ª fase; estas listas foram
// conferidas com elas, mas são escritas pelo CRIVO. Onde a banca aceita várias
// respostas ("dois entre..."), o critério diz quantas e de que tipo, em vez de
// fixar uma só e reprovar outra que a banca aceitaria.
//
// Sem peso por ponto: o Guia de Provas diz que cada questão vale de 0 a 5, mas
// não publica a divisão interna.

export const fuvestExpectedChecks: Record<string, string[][]> = {
  // 2026 — 1º dia, Português
  disc_fuvest_2026_p01: [
    ['Dois elementos do cosmos de Sagan que viram metáfora no poema (planetas/esferas; nuvens/caligens/cisnes).', 'Explica o sentido de cada um no poema.', 'Liga a contemplação do cosmos à fuga do "sofrer recôndito".'],
    ['Uma discussão histórica, política ou científica de Nebulosas (liberdade, abolição, condição da mulher).', 'Relaciona-a ao ideal de uma humanidade igual e fraterna.'],
  ],
  disc_fuvest_2026_p02: [
    ['Duas estratégias de didatização (analogia, segunda pessoa, linguagem cotidiana, definição, título apelativo).', 'Um excerto do texto para cada estratégia.'],
    ['Coleta de dados por cookies (de terceiros) durante a navegação.', 'Cruzamento com outras bases e montagem de perfis.', 'Venda desses perfis, para publicidade e golpes.'],
  ],
  disc_fuvest_2026_p03: [
    ['Memória construída pelo testemunho de personagens femininas.', 'A memória como força ativa nos dois romances, com a "testemunha" no centro.'],
    ['As meninas: memória como tormento, a testemunha temida.', 'Canção para ninar menino grande: memória como missão, a narradora como testemunha ativa (escrevivência).'],
  ],
  disc_fuvest_2026_p04: [
    ['Juventude: frieza e indiferença diante do massacre (sorri, não olha a mortandade).', 'Velhice: perturbação e tormento; o passado volta.'],
    ['A casa repete o navio ("porão de escravos de um navio à deriva").', 'O mar da ação vira o mar interior da consciência e do isolamento.'],
  ],
  disc_fuvest_2026_p05: [
    ['Semelhança: selecionar e descartar o que boia, com fragmento.', 'Diferença: a pedra é ruim no feijão e boa na escrita, com fragmento.'],
    ['Formação por troca de sufixos entre fluvial e flutuante.', 'Sentidos: leitura que corre como rio e leitura que boia, leve e sem atenção.'],
  ],
  disc_fuvest_2026_p06: [
    ['A fotografia exige a realidade diante da câmera, num momento único.', 'É documento que preserva a memória coletiva (Serra Pelada como registro histórico e social).'],
    ['"Artistismo" como artifício estético sem vínculo com a realidade.', 'Valor pejorativo: o oposto da fotografia como testemunho.'],
  ],
  disc_fuvest_2026_p07: [
    ['Não: o cortiço é lugar de passagem.', 'Martha e a mãe saem dele quando ela vira professora.'],
    ['A educação.', 'O estudo dá o emprego e a mudança de condição social.'],
  ],
  disc_fuvest_2026_p08: [
    ['Reforçam os argumentos de Nísia Floresta.', 'Pintura: escola como lugar dos meninos.', 'Foto: meninas educadas para o lar (costura).'],
    ['Dois traços de exclusão entre gênero, etnia (sem alunos negros ou indígenas) e condição social.'],
  ],
  disc_fuvest_2026_p09: [
    ['A sociedade fragmentada em nichos e bolhas.', 'Por isso "todo mundo" é generalização sem correspondência real.'],
    ['"Cumprir tabela": participar sem envolvimento, por obrigação.', '"Encher linguiça": falar sem dizer nada relevante.'],
  ],
  disc_fuvest_2026_p10: [
    ['Pecuária avançando sobre a floresta (desmatamento para pasto).', 'Emissão de gases de efeito estufa (carbono do desmate, metano do gado) ligada à crise climática.'],
    ['Duas figuras na construção do boi (metonímia, metáfora, hipérbole).', 'Como cada uma produz a crítica.'],
  ],
  // 2026 — 2º dia, Geografia
  disc_fuvest_2026_g01: [
    ['Elevação do nível médio do mar.'],
    ['Dois impactos explicados (perda de território e moradias, salinização da água doce, perda de solo agrícola, erosão, deslocados climáticos).'],
    ['Uma ação ambiental da população.', 'Uma ação política dos governantes.'],
  ],
  disc_fuvest_geo_2026_manguezal: [
    ['Manguezal.'],
    ['Uma pressão antrópica (aterro e urbanização, poluição, carcinicultura, assoreamento, retirada de madeira), explicada.'],
    ['Dois serviços ecossistêmicos (berçário, proteção costeira, filtragem, estoque de carbono).'],
  ],
  disc_fuvest_2026_g02: [
    ['Tratar o esgoto antes de devolver a água ao rio.'],
    ['Dois problemas explicados (queda de oxigênio e morte da vida aquática, doenças de veiculação hídrica, eutrofização).'],
    ['Poucas estações grandes concentradas na capital.', 'Muitas estações pequenas (até 20 mil habitantes) espalhadas pelo interior.'],
  ],
  disc_fuvest_2026_g04: [
    ['Aumento da demanda por tecnologia digital (nuvem, criptomoedas, inteligência artificial).'],
    ['Dois impactos ambientais (emissões, consumo de água, mineração, lixo eletrônico, pressão por geração de energia).'],
    ['Duas medidas que reduzem o consumo de energia (resfriamento eficiente, hardware e software eficientes, servidores ociosos desligados).', 'Cada uma explicada pelo efeito sobre a demanda, não sobre a fonte ou o lixo.'],
  ],
  // 2026 — 2º dia, História
  disc_fuvest_2026_h01: [
    ['Um exemplo de cálculo ou ordenação do mundo ligado à navegação (astrolábio e latitude, cartografia, circum-navegação).'],
    ['Duas realizações de conquista ou imposição cultural (conquista de astecas/incas, colonização, catequese, tráfico de escravizados).'],
    ['O segundo parágrafo relativiza a imagem do europeu racional.', 'Razão e mentalidade mágica conviviam (Gil Vicente na Corte).'],
  ],
  disc_fuvest_his_2026_machado_voto: [
    ['O analfabetismo de 70% da população.'],
    ['Dois efeitos sociais (manipulação do voto, clientelismo, representação esvaziada, fragilidade institucional).'],
    ['Voto censitário no Império.', 'Lei Saraiva (1881) e a exigência de alfabetização.'],
  ],
  disc_fuvest_2026_h03: [
    ['Manifestações da Praça da Paz Celestial (Tiananmen) por liberdades políticas.', 'Reprimidas pelo exército em junho de 1989.'],
    ['Velha guarda revolucionária do PCCh, com Deng Xiaoping.'],
    ['Abertura econômica sem abertura política.', 'Exemplo de reforma de mercado (zonas especiais, capital estrangeiro, OMC) e o crescimento resultante.'],
  ],
  disc_fuvest_his_2026_universidades_medievais: [
    ['Uma característica do ensino (escolástica, lectio e disputatio, latim, oralidade, vínculo com o mestre).'],
    ['Corporações com privilégios de papas e reis (autonomia real).', 'Autonomia limitada por esses poderes e pela doutrina.'],
    ['Sim nas primeiras escolas, em torno do prestígio do mestre.', 'Com a institucionalização, a autoridade passa à corporação.'],
  ],
  // 2026 — 2º dia, Matemática
  disc_fuvest_2026_m01: [
    ['3/5 · 2/4 = 3/10 (30%).'],
    ['3/5 · 2/4 · 2/3 · 1/2 · 1 = 1/10 (10%).'],
    ['1/5! = 1/120 (≈ 0,83%).'],
  ],
  disc_fuvest_2026_m02: [
    ['Sistema x + y = 50 e 6x + 10y = 320.', '45 frascos de 1 L e 5 de 2 L.'],
    ['R$ 7,80 (195 reais por 25 frascos).'],
    ['Não é possível: 50 frascos a R$ 6,00 dão sempre R$ 300,00 (sistema impossível).'],
  ],
  disc_fuvest_2026_m03: [
    ['3 m (o raio do sonar).'],
    ['Subida de 10·sen 45° = 5√2 m.', 'Profundidade 120 − 5√2 ≈ 112,93 m.'],
    ['Desnível de 50 m.', 'd = 50/sen 30° = 100 m.'],
  ],
  disc_fuvest_mat_2026_percentual: [
    ['1,5P(1 − d) = P.', 'd = 1/3 ≈ 33,33%.'],
    ['y = 100x/(100 + x).'],
    ['(100 + m) divide 10.000.', 'm = 25, com n = 20.'],
  ],
};

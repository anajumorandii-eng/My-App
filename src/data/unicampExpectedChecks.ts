// O que a correção guiada procura em cada item das discursivas da Unicamp, na
// ordem dos subItems. A Comvest publica as respostas esperadas; os critérios
// foram escritos para o CRIVO e conferidos com elas. Cada item vale até 2 dos
// 4 pontos da questão, mas a divisão interna do item não é publicada.

export const unicampExpectedChecks: Record<string, string[][]> = {
  // 2027, 1º dia (comum)
  disc_unicamp_2027_d1_q01: [
    ['Diz que o verbo ganhou forma e flexão de verbo português, com a terminação -ar.', 'Liga a resistência ao desconhecimento do sentido ou ao purismo, embora empréstimos sejam comuns.'],
    ['Cita elemento fixo (aura) e sentido não literal.', 'Indica “chutou o balde”, com verbo e objeto direto.'],
  ],
  disc_unicamp_2027_d1_q02: [
    ['Diz que a visão é positiva.', 'Explica “porque” (Estado-nação excludente) e “mas” (brasilidade em oposição a ele).'],
    ['Distingue prática coletiva e inclusiva de produto ditado pelo mercado.', 'Liga a brasilidade ao “evento da cultura” e justifica.'],
  ],
  disc_unicamp_2027_d1_q03: [
    ['Relaciona os contrastes à resistência contra a opressão.', 'Dá dois exemplos de imagens do texto.'],
    ['Interpreta muro como repressão e ponte como liberdade ou resistência.', 'Conclui que a queda do muro traz esperança no fim da ditadura.'],
  ],
  disc_unicamp_2027_d1_q04: [
    ['Marcela: cortesã, paixão da juventude, explora Brás.', 'Eugênia: moça pobre que o ama e é abandonada pela condição social.'],
    ['“Flor da moita”: filha do amor ilegítimo, com o beijo atrás da moita.', '“Coxa de nascença”: desvantagem social desde o nascimento.'],
  ],
  disc_unicamp_2027_d1_q05: [
    ['Semelhança: retoma personagem ou tema do ditado.', 'Diferença: sentido figurado vira literal, ou impessoal vira 1ª pessoa.'],
    ['Escreve o ditado da imagem escolhida.', 'Legenda com pergunta possessiva e resposta curta ao pé da letra.'],
  ],
  disc_unicamp_2027_d1_q06: [
    ['Distingue as três voltas pela abertura da curva e pela duração.', 'Diz que kah, lay e phlau especificam ou graduam uok.'],
    ['A trajetória define a volta, não quem a observa.', 'Compara a vida de décadas com a volta de séculos.'],
  ],
  disc_unicamp_2027_d1_q07: [
    ['Barreira hematoencefálica, que protege o encéfalo de substâncias nocivas.', 'Perda da função neurocognitiva e maior risco de perda de memória.'],
    ['A proteína não entra no cérebro, mas repara a barreira por fora.', 'Oxigênio por difusão simples; glicose por difusão facilitada.'],
  ],
  disc_unicamp_2027_d1_q08: [
    ['Secas na África e piora da insegurança alimentar.', 'Acima: África Oriental. Abaixo: Sahel ou África Austral.'],
    ['Águas quentes vão para o leste e levam as áreas de chuva.', 'Os impactos pesam mais sobre os pobres do Sul global.'],
  ],
  disc_unicamp_2027_d1_q09: [
    ['Linhas radiais que apontam para a carga negativa.', 'E = 4,5 N/C, com a conta.'],
    ['CaCO₃ pouco solúvel; CaO reage com a água e forma Ca(OH)₂.', 'Escreve as equações dos dois fenômenos.'],
  ],
  disc_unicamp_2027_d1_q10: [
    ['Fórmula plana da eritrulose, com liberação de H₂.', 'Isomeria óptica, pelo carbono quiral.'],
    ['Converte 8 kpc em 25 600 anos-luz.', 'Chega a 7,68 × 10¹¹ s.'],
  ],
  // 2027, 2º dia, Ciências Biológicas / Saúde
  disc_unicamp_2027_bio_q01: [
    ['Extermínio sistemático nos campos nazistas, com negação da dignidade humana.', 'Educação emancipadora, democracia, direitos humanos ou combate ao preconceito.'],
    ['Memória como construção histórica e alerta ético.', 'Seu uso para justificar a ofensiva em Gaza esvazia esse sentido.'],
  ],
  disc_unicamp_2027_bio_q02: [
    ['Modelo europeu de civilização, racismo científico ou branqueamento.', 'A associação à negritude ameaça a posição de privilégio do branco.'],
    ['Conceito: desigualdade racial reproduzida por instituições e normas, além do ato individual.', 'Um exemplo político ou social e um econômico, explicados.'],
  ],
  disc_unicamp_2027_bio_q03: [
    ['5! = 120 cartas, pela ordem das cores.'],
    ['16!/(2⁸ × 8!) = 2 027 025 maneiras.', '8 + 4 + 2 + 1 = 15 partidas.'],
  ],
  disc_unicamp_2027_bio_q04: [
    ['f(x) = 1 − x, com interseções (0, 1) e (1, 0) nos dois gráficos.', 'Reta decrescente e parábola para cima com vértice em (1, 0).'],
    ['Inclinação 1 e discriminante nulo.', 'y = x − 5/4 e P = (3/2, 1/4).'],
  ],
  disc_unicamp_2027_bio_q05: [
    ['Caixa de 10 cm × 10 cm × 22 cm.', 'Área total de 1 080 cm².'],
    ['Soma os volumes da semiesfera e dos dois troncos.', 'R² + 2R − 24 = 0 e R = 4 cm.'],
  ],
  disc_unicamp_2027_bio_q06: [
    ['B está a 2 cm de M, então a altura é no máximo 2 cm.', 'Área máxima de 4 cm², menor que 5 cm².'],
    ['Triângulo retângulo em B, com catetos 2 cm e 2√3 cm.', 'Área de 2√3 cm².'],
  ],
  disc_unicamp_2027_bio_q07: [
    ['A diversidade está nos estratos herbáceo e arbustivo, adaptados a muita luz.', 'O dossel sombreia e reduz fotossíntese e sobrevivência.'],
    ['Dispersor de sementes.', 'Come frutos e elimina sementes viáveis nas fezes, a longas distâncias.'],
  ],
  disc_unicamp_2027_bio_q08: [
    ['Endotérmico.', 'Três evidências: acima do ambiente, na faixa de aves e mamíferos, diferente de crocodilianos e répteis.'],
    ['Répteis: exposição ao sol ou busca de sombra.', 'Aves: penas isolantes ou calor do metabolismo.'],
  ],
  disc_unicamp_2027_bio_q09: [
    ['Figura I: evolução divergente, característica herdada do ancestral comum.', 'Figura II: evolução convergente, origem independente.'],
    ['Define expressão gênica como uso do gene para formar RNA e proteína.', 'Cada tipo celular ativa genes diferentes e mantém esse padrão.'],
  ],
  disc_unicamp_2027_bio_q10: [
    ['Duas funções, como pensamento, memória ou linguagem.', 'Encefalização integra informações sensoriais e melhora as respostas ao ambiente.'],
    ['Funcional: restabelece a circulação e a oxigenação dos tecidos.', 'Imunológica: risco de rejeição, com imunossupressores e compatibilidade.'],
  ],
  disc_unicamp_2027_bio_q11: [
    ['2: parênquima lacunoso, tecido fundamental.', '5: epiderme, tecido de revestimento.'],
    ['Perpendicular ao solo, porque há paliçádico nas duas faces.', 'Células 1, 2 e 6.'],
  ],
  disc_unicamp_2027_bio_q12: [
    ['Queda do consumo total entre 2006 e 2023.', 'Queda maior no masculino e inversão, com feminino acima desde 2012.'],
    ['Homeostase: equilíbrio do meio interno.', 'Testosterona e estrógeno (ou progesterona), com uma função de cada.'],
  ],
  disc_unicamp_2027_bio_q13: [
    ['Brotamento em esponjas e fragmentação em planárias.', 'Vantagem: dispensa parceiro. Desvantagem: pouca variabilidade genética.'],
    ['R passa de 55% para cerca de 66,7%.', 'Mais resistência e menor eficácia do inseticida.'],
  ],
  disc_unicamp_2027_bio_q14: [
    ['Hidrogênio sem emissão de CO₂ no uso.', 'Uso de energia solar, renovável.'],
    ['Energia para 80 kg de H₂: 9,48 × 10⁶ kJ.', 'Energia fornecida: 1,73 × 10⁷ kJ, com rendimento de cerca de 55%.'],
  ],
  disc_unicamp_2027_bio_q15: [
    ['Independente: presença ou não de sal, alterada de propósito.', 'Dependente: tempo de derretimento, o resultado observado.'],
    ['Esperavam o contrário, porque o sal abaixa a temperatura de fusão.', 'Convecção na água pura; camada fria na superfície e menos contato na salgada.'],
  ],
  disc_unicamp_2027_bio_q16: [
    ['Calor gera vapor, que move turbina e gerador.', 'Escreve as equações D + T e Li + n, balanceadas.'],
    ['Combustível mais acessível e resíduos sem os radioisótopos longos da fissão.', 'Mais energia por massa na fusão.'],
  ],
  disc_unicamp_2027_bio_q17: [
    ['Sólido, líquido e gasoso nos lugares certos; linha 1, inclinação negativa.', 'A água se expande ao congelar e rompe a fechadura.'],
    ['Proporção 24 : 2, com névoa de água condensada.', 'Castanho-avermelhado pelo NO₂ ou preto pela fuligem.'],
  ],
  disc_unicamp_2027_bio_q18: [
    ['Etanol 3, biodiesel 4, biogás 2, calor 1 e gás de síntese 5.'],
    ['Cana, com 6,57 t contra 2,2 t de etanol por hectare.', 'O milho tem 71% de amido, que vira açúcar fermentável.'],
  ],

  // 2026, 1º dia (comum)
  disc_unicamp_2026_d1_q01: [
    ['Composição: dois nomes simples ligados por de/do, com exemplo e tradução.', 'Sentido figurado do composto, que esconde o significado de quem é de fora.'],
    ['Primeira característica do português, com exemplo da frase.', 'Segunda característica, com exemplo da frase.'],
  ],
  disc_unicamp_2026_d1_q02: [
    ['Momento de medo e momento de alívio, com o reconhecimento de outra mulher.', 'Recursos não verbais (postura, olhar, vulto) e verbais (balão e legenda).'],
    ['Decompõe gine- + necro- + política e dá o sentido.', 'Liga ao medo da violência masculina nos dois textos.'],
  ],
  disc_unicamp_2026_d1_q03: [
    ['Gonzaga: família tradicional e de prestígio, pelos retratos condecorados.', 'Machado: homem negro, descendente de escravizados, pelo medo do açoite.'],
    ['Percepção de Gonzaga (apego ao passado ou conciliação), com episódio.', 'Percepção de Machado (crítica ou pessimismo), com episódio.'],
  ],
  disc_unicamp_2026_d1_q04: [
    ['Reconta um episódio concreto do conto.', 'Reconta um segundo episódio e liga os dois à vivência da mulher negra.'],
    ['Ponto de vista de Ana, com trecho sobre o que ela percebe.', 'Ponto de vista de quem a rodeia, com trecho sobre o olhar deles.'],
  ],
  disc_unicamp_2026_d1_q05: [
    ['Cita duas características, como brabeza, raiva ou garras.', 'Explica que são traços de pessoa ou ser vivo dados ao rio.'],
    ['Contrasta o tom literário do I com o informativo do II.', 'Liga clareza e objetividade à função da notícia.'],
  ],
  disc_unicamp_2026_d1_q06: [
    ['Dois-pontos.', 'Relação de especificação ou detalhamento de “empreendedora”.'],
    ['Orações coordenadas enumeram ações independentes.', 'O acúmulo dá ritmo acelerado, como o “corre”.'],
  ],
  disc_unicamp_2026_d1_q07: [
    ['Professores: classificaram os alunos com base em notas estimadas.', 'Algoritmo: atribuiu as notas finais.'],
    ['Viés que vê a solução computacional como superior ou neutra.', 'Autoridades confiaram mais no algoritmo do que nos professores.'],
  ],
  disc_unicamp_2026_d1_q08: [
    ['Massa de 6 000 kg a partir dos 10 m.', 'Empuxo igual ao peso: 6 × 10⁴ N.'],
    ['Mal-estar por saber pouco e liberdade de ser iniciante.', 'Metáfora da pequena cidade flutuante, explicada.'],
  ],
  disc_unicamp_2026_d1_q09: [
    ['Primeira forma de degradação, explicada.', 'Segunda forma de degradação, explicada.'],
    ['Positivo: mais jovens chegam ao mar e podem se reproduzir.', 'Negativo: altera teias alimentares ou outras populações.'],
  ],
  disc_unicamp_2026_d1_q10: [
    ['Saturada só com ligações simples; insaturada com dupla C=C.', 'Estrutura genérica de cada uma, com o grupo éster ou a cadeia.'],
    ['“Alto em” é concentração, e a dieta tem outras fontes de gordura.', 'Duas funções da gordura no organismo.'],
  ],

  // 2026, Ciências Biológicas / Saúde
  disc_unicamp_2026_bio_q01: [
    ['A Potosí, B Madri, C Istambul, D Calicute e E Manila.', 'Manila liga América e Ásia sem passar pela Europa, com exemplo da mudança.'],
    ['Metais da América financiaram Europa e Oriente, com exploração.', 'Primeira rede de trocas entre os continentes.'],
  ],
  disc_unicamp_2026_bio_q02: [
    ['Primeiro sofrimento psíquico, explicado no contexto escolar.', 'Segundo sofrimento psíquico, explicado no contexto escolar.'],
    ['Descreve alta até 2019, queda em 2020–2021 e recorde depois de 2022.', 'Relaciona a polarização e discursos de ódio, pandemia e volta às aulas.'],
  ],
  disc_unicamp_2026_bio_q03: [
    ['Retorno de 8/3 na ComBet e de 3/2 na BetCamp.', 'Conclui que a ComBet paga mais.'],
    ['Retorno total de R$ 990 para R$ 1.000 apostados.', 'Prejuízo de R$ 10.'],
  ],
  disc_unicamp_2026_bio_q04: [
    ['PQ = x²/4 + 1.', 'PA² = (x²/4 + 1)², logo PA = PQ.'],
    ['Impõe AQ = PQ, ou usa o ângulo de 60º.', 'P = (±2√3, 3).'],
  ],
  disc_unicamp_2026_bio_q05: [
    ['Raio menor 65 m e dois triângulos equiláteros.', 'Área 4 225√3/2 m².'],
    ['Raio maior 130 m e arcos de 60º e 120º.', 'Perímetro 520π/3 m.'],
  ],
  disc_unicamp_2026_bio_q06: [
    ['Calcula os logaritmos e monta x + y/2 = 1 e x + 2y = 0.', 'x = 4/3 e y = −2/3.'],
    ['Determinante nulo, com mudança de base.', 'b = d ou b = 1/d.'],
  ],
  disc_unicamp_2026_bio_q07: [
    ['Dendritos recebem e axônio conduz o impulso.', 'Estrutural: forma e ramos; funcional: reorganização das sinapses.'],
    ['Primeira função da saliva, explicada.', 'Segunda função da saliva, explicada.'],
  ],
  disc_unicamp_2026_bio_q08: [
    ['1 evaporação, 2 transpiração, 3 condensação e 4 precipitação.'],
    ['Raízes absorvem e folhas liberam vapor pela transpiração.', 'Estômato.'],
  ],
  disc_unicamp_2026_bio_q09: [
    ['Nitrogênio reduz a submersa; Lemna reduz as algas e favorece a submersa.', 'Explica pela disputa por luz.'],
    ['Cita dois organismos e a competição por luz.', 'Classifica como interespecífica e desarmônica.'],
  ],
  disc_unicamp_2026_bio_q10: [
    ['Facultativas no delgado e obrigatórias no grosso.', 'Justifica com respiração aeróbia, anaeróbia e fermentação.'],
    ['Suco pancreático e sua função.', 'Bile e a emulsificação das gorduras.'],
  ],
  disc_unicamp_2026_bio_q11: [
    ['Macho: atrai fêmeas, mas fica exposto a predadores.', 'Fêmea: camuflagem no cuidado com ovos e filhotes.'],
    ['Discorda e dá a primeira justificativa (sem meta, acaso ou deriva).', 'Segunda justificativa, como a dependência do ambiente.'],
  ],
  disc_unicamp_2026_bio_q12: [
    ['Aumento do ferro no endosperma, a parte consumida.', 'DNA recombinante e Agrobacterium como vetor do gene.'],
    ['Hemácia.', 'Transporte de O₂ e de parte do CO₂.'],
  ],
  disc_unicamp_2026_bio_q13: [
    ['Tradução interrompida e proteína não funcional.', 'Pais heterozigotos, com um alelo normal suficiente.'],
    ['Degradação de aminoácidos e proteínas.', 'Vira ureia no fígado e sai na urina pelos rins.'],
  ],
  disc_unicamp_2026_bio_q14: [
    ['Equação balanceada: 9 mol de gases por mol de RDX.', 'V ≈ 1 100 m³.'],
    ['Duas razões para o dano antes do uso.', 'Duas razões para a insegurança alimentar.'],
  ],
  disc_unicamp_2026_bio_q15: [
    ['Nonanal oxidado a ácido nonanoico, com equação.', 'Aldeído reposto e consumido; ácido se acumula.'],
    ['(i) Odores levam o mosquito ao alvo; só calor não basta.', '(ii) Mais odores, maior atração.'],
  ],
  disc_unicamp_2026_bio_q16: [
    ['Equações balanceadas das duas combustões.', 'Compara 12,5 e 3 (ou 3,5 e 2,1) e indica o octano.'],
    ['54 L da nova gasolina e 6 L sem etanol.', 'Mais 8,57 L tratados: total de cerca de 62,6 L.'],
  ],
  disc_unicamp_2026_bio_q17: [
    ['Descontaminar a água por método eletroquímico, com produtos simples.', 'Nomeia PFOA e PFOS.'],
    ['Carvão positivo: ponta aniônica na superfície, interação eletrostática.', 'Carvão neutro: cadeia fluorada na superfície, van der Waals.'],
  ],
  disc_unicamp_2026_bio_q18: [
    ['Hipocalcemia.', 'Os três efeitos aumentam o cálcio no sangue.'],
    ['Proteína anormal desloca o equilíbrio Ca-proteína.', 'Acidose aumenta e alcalose diminui o Ca²⁺ livre, pelos ânions.'],
  ],

  // 2025, 1º dia (comum)
  disc_unicamp_2025_d1_q01: [
    ['Avesso: identidade interior, que não se reduz à cor da pele.', 'Liga a elementos da capa ou da legenda, como a grade e o ácido.'],
    ['Charge que critica a censura ao livro e aponta racismo.', 'Marca verbal (título) e não verbal (figura da KKK ou bandeira).'],
  ],
  disc_unicamp_2025_d1_q02: [
    ['Vocativo, com exemplo.', 'Função: mostrar o tratamento desigual entre os trabalhadores.'],
    ['Contrasta trabalho precário e emprego confortável.', 'Três elementos: diminutivos, balões, “colaborador” ou diálogo.'],
  ],
  disc_unicamp_2025_d1_q03: [
    ['D. Antônia: classe senhorial, com posses e influência.', 'Lalau: agregada livre e pobre, dependente de favores.'],
    ['Calúnia da paternidade e como foi desfeita, com os envolvidos.', 'Distância social entre o herdeiro e a agregada.'],
  ],
  disc_unicamp_2025_d1_q04: [
    ['Paes: exílio voluntário, sem desejo de volta, com elemento do texto.', '“Sabiá”: desejo de voltar, com elemento do texto.'],
    ['Em Paes, negação como ruptura ou indiferença.', 'Em “Sabiá”, negação como perda do lugar que mudou.'],
  ],
  disc_unicamp_2025_d1_q05: [
    ['Identifica a rede X e o Estado brasileiro (ou o STF).', 'Vitória do O como símbolo da soberania nacional.'],
    ['Oposição à dominação estrangeira.', 'Prefixo com sentido de negação ou ruptura.'],
  ],
  disc_unicamp_2025_d1_q06: [
    ['Mancada ou supimpa como marca de idade, com justificativa.', 'Tankar como marca de grupo, com justificativa.'],
    ['Analogia: nascem, envelhecem e morrem.', 'Quem usa gíria antiga é discriminado como ultrapassado.'],
  ],
  disc_unicamp_2025_d1_q07: [
    ['Bioluminescência: luz por reação química no ser vivo.', 'Vaga-lume atrai parceiros; água-viva afasta predadores.'],
    ['Mutualismo entre bactérias e peixes ou lulas.', 'Predação das presas atraídas pela luz.'],
  ],
  disc_unicamp_2025_d1_q08: [
    ['Corpo físico e pensamento.', 'Pensamento é o essencial: “Penso, logo existo”.'],
    ['Linguagem como fator do pensamento.', 'Requisito: usar a linguagem de forma autônoma.'],
  ],
  disc_unicamp_2025_d1_q09: [
    ['Conservação da quantidade de movimento e da energia.', 'A quantidade de movimento se conserva; a energia mecânica, não, por ser inelástica.'],
    ['Cretáceo: grandes répteis, como dinossauros.', 'Paleógeno: expansão dos mamíferos.'],
  ],
  disc_unicamp_2025_d1_q10: [
    ['Identifica a UVA como a que chega à derme.', 'Faixa de 7,5 × 10¹⁴ a 9,4 × 10¹⁴ Hz.'],
    ['Cita um impacto em organismos marinhos.', 'Descreve o mecanismo, como estresse oxidativo e menos fotossíntese.'],
  ],

  // 2025, Ciências Biológicas / Saúde
  disc_unicamp_2025_bio_q01: [
    ['Trabalho escravizado na economia açucareira do Nordeste.', 'Formação de quilombos como resistência, em áreas afastadas.'],
    ['Primeiro desafio, como a demora na titulação.', 'Segundo desafio, como conflitos por terra ou racismo.'],
  ],
  disc_unicamp_2025_bio_q02: [
    ['Lévy: cooperação e descentralização do poder.', 'Graham: monitoramento financeiro e rastreamento de pessoas.'],
    ['1998: início da internet, visão otimista.', '2016: vigilância após o 11 de setembro, visão crítica.'],
  ],
  disc_unicamp_2025_bio_q03: [
    ['Permutação de 4 fotos.', '24 maneiras.'],
    ['Distância entre as paralelas: 1,5 km, por Pitágoras.', 'Caminho por B, E, F, N e C: 7,4 km.'],
  ],
  disc_unicamp_2025_bio_q04: [
    ['Diferença igual a k² + 2k.', '−2 < k < 0, com c real qualquer.'],
    ['c = 1/4 e g⁻¹(x) = x − k.', 'Soluções k e k − 1, logo k = 1013.'],
  ],
  disc_unicamp_2025_bio_q05: [
    ['Resolve o sistema.', 'Senha (6, 3, 0).'],
    ['y = 4 e x + z = 2.', '(0, 4, 2), (1, 4, 1) e (2, 4, 0).'],
  ],
  disc_unicamp_2025_bio_q06: [
    ['Usa o ângulo de 60º com a altura de 110 cm.', 'DB = 220√3/3 cm.'],
    ['Equação da parábola com vértice em H.', 'Altura máxima de 289 cm.'],
  ],
  disc_unicamp_2025_bio_q07: [
    ['Fêmea precisa de sangue para maturar os ovos.', 'Calor e chuva.'],
    ['Queda das plaquetas.', 'Plaquetas atuam na coagulação; com poucas, há risco de hemorragia.'],
  ],
  disc_unicamp_2025_bio_q08: [
    ['Predadores já reconhecem e evitam aquele padrão.', 'Padrão novo exigiria novo aprendizado; a semelhança aumenta a sobrevivência.'],
    ['Ciclo curto, com resposta rápida ao ambiente.', 'Outra razão, como ser colorida, diurna e fácil de amostrar.'],
  ],
  disc_unicamp_2025_bio_q09: [
    ['Mais giberelina e menos ácido abscísico.', 'Outra resposta de cada hormônio.'],
    ['Endosperma (ou cotilédones) e amido.', 'Quebra em açúcares usados na respiração e no crescimento.'],
  ],
  disc_unicamp_2025_bio_q10: [
    ['Alterações de longo prazo em temperatura e chuva, em escala global.', 'Duas evidências das manchetes.'],
    ['Queima de combustíveis fósseis libera CO₂.', 'Mais efeito estufa, com retenção de calor.'],
  ],
  disc_unicamp_2025_bio_q11: [
    ['Respiração cutânea insuficiente, pela relação superfície/volume.', 'Falta de esqueleto que sustente e mova tanta massa.'],
    ['Reduz a contagem de ovos.', 'Não reduz o número de vermes, logo não elimina a infecção.'],
  ],
  disc_unicamp_2025_bio_q12: [
    ['Coluna vertebral e crânio.', 'Nadar faz a água passar pelas brânquias, onde há troca gasosa.'],
    ['Predador de topo: presas sem controle e teia alterada.', 'Segundo impacto, como menos retirada de doentes ou invasoras.'],
  ],
  disc_unicamp_2025_bio_q13: [
    ['Fase S: duplicação do DNA.', 'CSC reteve as células em S, com base nos dados do gráfico.'],
    ['Primeira função da placenta, explicada.', 'Segunda função da placenta, explicada.'],
  ],
  disc_unicamp_2025_bio_q14: [
    ['Vetor viral leva o gene funcional do fator de coagulação.', 'Curativo: o corpo passa a produzir o fator.'],
    ['Filha portadora, XᴴXʰ.', 'Probabilidade de 50%, com o cruzamento.'],
  ],
  disc_unicamp_2025_bio_q15: [
    ['Curva exponencial, com metade a cada 110 min.', '330 min = 3 meias-vidas: 12,5%.'],
    ['Concorda parcialmente: a radiação precisa sair do corpo.', 'Certo que o dano aos tecidos deve ser mínimo.'],
  ],
  disc_unicamp_2025_bio_q16: [
    ['Fibrocimento: calcário, silicatos e fibras; sanduíche: bauxita e petróleo.', 'Energia, CO₂ e extração agravam o efeito estufa.'],
    ['Parâmetros: zinco por m², vida útil e ambiente.', 'Mais zinco, mais vida útil; ambiente agressivo, menos.'],
  ],
  disc_unicamp_2025_bio_q17: [
    ['(NH₂)₂CO + 3/2 O₂ → CO₂ + N₂ + 2 H₂O.', '6 mol de elétrons por mol de ureia.'],
    ['46 g de ureia por dia e 2 NH₄⁺ por ureia.', '27,6 g de NH₄⁺.'],
  ],
  disc_unicamp_2025_bio_q18: [
    ['Sem irrigação com alta lotação.', 'Saldo positivo de carbono e maior produção entre as duas opções.'],
    ['CH₄.', 'Compara a variação dos PAG: 6,75 para CH₄ e −45 para N₂O.'],
  ],
  disc_unicamp_2025_bio_q19: [
    ['Razão estequiométrica H₂/CO₂ igual a 2.', 'Cerca de 4 h, com as velocidades lidas.'],
    ['Endotérmica: a temperatura tende a diminuir.', '−3430/12 ≈ −286 kJ/mol.'],
  ],
  disc_unicamp_2025_bio_q20: [
    ['Captar água do ar é mais uma interferência no ciclo.', 'Pode suprir a falta de água onde o céu é seco.'],
    ['Atribui 1, 2 e 3 a três círculos de forma coerente.', 'Química no tratamento ou na prevenção da poluição, com exemplo.'],
  ],

  // 2024, 1º dia (comum)
  disc_unicamp_2024_d1_q01: [
    ['Linguagem neutra: evita marcar masculino ou feminino, para incluir.', 'Estratégia que não marca gênero (e, x, @, ile), justificada.'],
    ['Terminação -e em “últimes entrades”.', 'Entrada e teatro têm gênero fixo, sem oposição a neutralizar.'],
  ],
  disc_unicamp_2024_d1_q02: [
    ['Transcreve as duas afirmações, sobre a crase e sobre o “da”.', 'Pertencimento em um caso, identidade no outro.'],
    ['Pergunta em discurso direto, como “Vocês são desta terra?”.', 'Os povos pertencem à terra, e não o contrário.'],
  ],
  disc_unicamp_2024_d1_q03: [
    ['Invasora que não entende as regras e julga os outros.', 'Também criança perdida que busca compreender: contradição.'],
    ['Episódio da obra, com os personagens envolvidos.', 'Falta de empatia que fere sem intenção.'],
  ],
  disc_unicamp_2024_d1_q04: [
    ['A Mangueira, sujeito coletivo.', 'Vocativo e primeira pessoa do plural como provas.'],
    ['Religiosidade, com elemento da letra.', 'Cordialidade (ou alegria), com elemento da letra.'],
  ],
  disc_unicamp_2024_d1_q05: [
    ['Paródia, não paráfrase.', 'Mantém a forma, mas troca a saudade por humor.'],
    ['Discurso direto, de 3 a 5 linhas.', 'Uma característica do Coelho e uma do Chapeleiro.'],
  ],
  disc_unicamp_2024_d1_q06: [
    ['Sororidade não inclui a vivência das mulheres negras.', 'Liga à herança colonial, racista e machista da língua.'],
    ['Escrita como denúncia e debate sobre o racismo.', 'Lei leva esse debate à escola.'],
  ],
  disc_unicamp_2024_d1_q07: [
    ['IA ajuda só quando o aluno já decompõe o problema; o professor dá a base.', 'Kw varia com a temperatura, logo pH neutro não é sempre 7.'],
    ['Geometria de compostos de coordenação e codificação de estruturas 3D.', 'Simples x dupla; benzeno aromático x ciclohexano saturado.'],
  ],
  disc_unicamp_2024_d1_q08: [
    ['Opressão: disciplinar; depressão: neoliberal.', 'Uma característica de cada regime.'],
    ['Disciplinar: pouca liberdade e exploração por outro, com resistência.', 'Neoliberal: liberdade aparente e autoexploração.'],
  ],
  disc_unicamp_2024_d1_q09: [
    ['Duas origens dos microplásticos.', 'Transporte por rios, esgoto ou vento e deposição no fundo ou na praia.'],
    ['Relaciona calor específico e condutividade à variação de temperatura.', 'Efeito da proporção e da cor do plástico.'],
  ],
  disc_unicamp_2024_d1_q10: [
    ['Sístole em b e d; diástole em a e c.', 'Mais sangue, mais luz absorvida e menos sinal.'],
    ['Utilidade, como medir a frequência cardíaca.', 'Mudança no intervalo entre os picos.'],
  ],

  // 2024, Ciências Biológicas / Saúde
  disc_unicamp_2024_bio_q01: [
    ['Concentração maior nas rupturas e menor na democracia.', 'Dois exemplos, com períodos.'],
    ['Duas políticas, como Plano Real e Bolsa Família.', 'Explica como elevam a renda dos mais pobres.'],
  ],
  disc_unicamp_2024_bio_q02: [
    ['Espada quebrada e mulher errante, ou casamento e estudos.', 'Liga aos ideais de masculinidade e feminilidade.'],
    ['Homens no espaço público e mulheres no privado, nos dois casos.', 'Contestação do papel feminino no século XX.'],
  ],
  disc_unicamp_2024_bio_q03: [
    ['Proposta 1: Chapa 2, com 4,45x contra 3,55x.', 'Proposta 2: Chapa 1, por vencer em B e C; há mudança.'],
    ['8x = 160.', '60, 20, 20 e 60 alunos.'],
  ],
  disc_unicamp_2024_bio_q04: [
    ['Resolve −1/(2x + 3) = 3/5.', 'x = −7/3.'],
    ['f(1) = (a − 1)/5 e a² − 3a − 18 = 0.', 'a = 6 ou a = −3.'],
  ],
  disc_unicamp_2024_bio_q05: [
    ['Volume do cubo 1 e da pirâmide 1/3.', '4/3 m³.'],
    ['Usa Pitágoras com a projeção de A.', '√14/2 m, para a pirâmide regular.'],
  ],
  disc_unicamp_2024_bio_q06: [
    ['AF = 5√2 m.', 'Faltam 5(√2 − 1) m.'],
    ['Triângulo de 25/2 e setor de 25π/2.', 'Setor de 135º com raio 10 − 5√2; total de cerca de 61,9 m².'],
  ],
  disc_unicamp_2024_bio_q07: [
    ['Assoreamento e desmatamento, com menos pesca e caça.', 'Função das proteínas, explicada.'],
    ['Bile do fígado emulsifica as gorduras.', 'Ácido graxo.'],
  ],
  disc_unicamp_2024_bio_q08: [
    ['Peixes menores comem só frutos menores.', 'Sementes de frutos grandes deixam de ser dispersas.'],
    ['Angiospermas, por terem fruto.', 'Epicarpo.'],
  ],
  disc_unicamp_2024_bio_q09: [
    ['Indivíduo 1 é CC e indivíduo 3 é TT.', 'Filhos CT: 100%.'],
    ['Leite fornece anticorpos.', 'Imunidade passiva, com o sistema imune ainda imaturo.'],
  ],
  disc_unicamp_2024_bio_q10: [
    ['Define promotor e plasmídeo.', 'Permease em 1 e glicoquinase em 4.'],
    ['Isola genes de enzimas eficientes na síntese de etanol.', 'Insere por vetor em microrganismo de interesse.'],
  ],
  disc_unicamp_2024_bio_q11: [
    ['Matriz: ciclo do ácido tricarboxílico; cristas: cadeia de elétrons.', 'NADH e FADH₂.'],
    ['Calor e voláteis associados a mais visitas.', 'Polinização para a planta e alimento para o inseto.'],
  ],
  disc_unicamp_2024_bio_q12: [
    ['Não está de acordo.', 'A presa morta não se reproduz; a característica não a beneficia.'],
    ['Actina e miosina.', 'Acetilcolina se liga ao receptor da fibra muscular.'],
  ],
  disc_unicamp_2024_bio_q13: [
    ['Apoptose.', 'Separa os dedos, o que ajuda a locomoção na terra.'],
    ['Brânquias dão lugar aos pulmões.', 'Passa a captar o oxigênio do ar.'],
  ],
  disc_unicamp_2024_bio_q14: [
    ['Correspondência entre códons e aminoácidos.', 'Mais de um códon para o mesmo aminoácido.'],
    ['Proteínas com aminoácidos sintéticos e novas funções.', 'Só há três códons de terminação.'],
  ],
  disc_unicamp_2024_bio_q15: [
    ['Oxirredução: Hg + O₃ → HgO + O₂.', 'Hidrólise: HgO + H₂O → Hg(OH)₂.'],
    ['Detecção 4, mitigação 1, remediação 2, sem mercúrio 3.', 'Filtros e máscaras reduzem o risco de inalar o vapor.'],
  ],
  disc_unicamp_2024_bio_q16: [
    ['Cerca de 4,6 × 10¹³ toneladas de água.', 'Aumento de cerca de 0,06 K.'],
    ['Causas: combustíveis fósseis, indústria, cidades e agropecuária.', 'Gases de efeito estufa retêm calor.'],
  ],
  disc_unicamp_2024_bio_q17: [
    ['Água mais quente extrai mais.', 'Moagem fina tem mais superfície de contato.'],
    ['Substância 1: mais polar, mais solúvel e menor Kow.', 'Justifica pelo tempo de máxima extração.'],
  ],
  disc_unicamp_2024_bio_q18: [
    ['IV e UV mais refletidos; UV não é transmitido.', 'Visível mais absorvido e transmitido, pouco refletido.'],
    ['Primeira aplicação com benefício, como barrar calor e UV.', 'Segunda aplicação com benefício, como gerar energia.'],
  ],
  disc_unicamp_2024_bio_q19: [
    ['Equação de formação do CaC₂O₄ e K = 1/([Ca²⁺][C₂O₄²⁻]).', 'Supersaturada: soluto acima do previsto no equilíbrio.'],
    ['Precipitação perto de 1 000 s sem citrato e de 4 000 s com citrato.', 'Citrato reduz o cálcio livre e retarda a formação do sólido.'],
  ],
  disc_unicamp_2024_bio_q20: [
    ['Material seco inflama e propaga o fogo com facilidade.', 'Combustível, comburente e calor, com os papéis.'],
    ['Fermentação é a causa; combustão, a consequência.', 'Função dos sensores de umidade, CO₂ e temperatura.'],
  ],

  // 2023, 1º dia (comum)
  disc_unicamp_2023_d1_q01: [
    ['Conserva elementos do quadro e altera outros.', 'Cita elementos, como celulares no lugar das espadas.'],
    ['Transcreve “Daí pra frente não consigo pensar no quadro...”.', 'Tecnologia que desorienta reaparece nos celulares.'],
  ],
  disc_unicamp_2023_d1_q02: [
    ['Bordão: frase repetida em muitos contextos.', '“Isso” pode retomar qualquer situação.'],
    ['Visão positiva (conforta) e negativa (esconde sentimentos).', 'O “não” entre parênteses no título antecipa as duas.'],
  ],
  disc_unicamp_2023_d1_q03: [
    ['Esplendor x sepultura e amor x língua rude e dolorosa.', 'Língua ambivalente, com vida e perda.'],
    ['Identifica um elo, como “flor do Lácio” ou Camões.', 'Explica a mudança de sentido, do solene ao popular.'],
  ],
  disc_unicamp_2023_d1_q04: [
    ['Enumeração.', 'Acúmulo de objetos destruídos cria a ruína total.'],
    ['Incêndio do colégio.', 'Fim de uma educação autoritária, ligada à ordem do Império.'],
  ],
  disc_unicamp_2023_d1_q05: [
    ['Imagem 1: arquitetura, com barras que impedem deitar.', 'Imagem 2: discurso que culpa quem doa.'],
    ['Primeira pessoa, na voz do catador, com situação de preconceito.', 'De 40 a 50 palavras, sem copiar a matéria.'],
  ],
  disc_unicamp_2023_d1_q06: [
    ['Termo politicamente correto imposto sem consulta.', 'Problemas e preconceito continuaram.'],
    ['Concorda com a autora e relata uma situação de preconceito.', 'De 40 a 50 palavras, sem copiar o texto.'],
  ],
  disc_unicamp_2023_d1_q07: [
    ['Futuro sustentável e sociedade mais justa.', 'Não libera substâncias nem altera a vacina.'],
    ['Diferença de 3,5 kW.', 'Consumo menor com material reciclado.'],
  ],
  disc_unicamp_2023_d1_q08: [
    ['Elevação do nível do mar; furacões.', 'Placa nega a mudança climática, mas está submersa por ela.'],
    ['Baixa pressão e água do mar quente.', 'Uma medida individual e uma coletiva do texto.'],
  ],
  disc_unicamp_2023_d1_q09: [
    ['Exame de sangue (perfil lipídico); fígado.', 'HDL retira colesterol; LDL leva aos tecidos.'],
    ['Menos gordura e açúcar.', 'LDL acima do limite e IMC de obesidade grau I.'],
  ],
  disc_unicamp_2023_d1_q10: [
    ['Local A.', 'Potência varia com o cubo da velocidade.'],
    ['Ordem: mortalidade, perda de habitat, poluição sonora.', 'Explica o impacto de cada uma.'],
  ],

  // 2023, Ciências Biológicas / Saúde
  disc_unicamp_2023_bio_q01: [
    ['Área lateral de 3 m².', 'R$ 60,00.'],
    ['Planifica o cilindro e usa a diagonal.', '√10 m.'],
  ],
  disc_unicamp_2023_bio_q02: [
    ['Substitui p = q = 1.', '(3/2, −1/2, 2).'],
    ['Reduz a duas equações equivalentes.', 'p = 1/3 e q = 10/9.'],
  ],
  disc_unicamp_2023_bio_q03: [
    ['Substitui π/4.', '−√2.'],
    ['Chega a uma equação do 2º grau em sen x e descarta −3/2.', 'π/6 e 5π/6.'],
  ],
  disc_unicamp_2023_bio_q04: [
    ['Coeficientes angulares diferentes.', '5/6.'],
    ['Iguala as duas equações.', '(−1, 1).'],
  ],
  disc_unicamp_2023_bio_q05: [
    ['b = 1/10 (ou reduz a 1/10 duas vezes).', '50 000 bactérias.'],
    ['10^(−3t) = 1/2.', '0,1 minuto (6 s).'],
  ],
  disc_unicamp_2023_bio_q06: [
    ['Soma 9 e soma dos quadrados 49.', '8 cm².'],
    ['Separa os casos a > 1, a < 1 e a = 1.', '(√5 − 1)/2 < a < (1 + √5)/2.'],
  ],
  disc_unicamp_2023_bio_q07: [
    ['Aspecto econômico comum.', 'Aspecto cultural comum.'],
    ['Sul no alto: afirma a América Latina diante do Norte.', 'Releitura destaca povos indígenas e diversidade.'],
  ],
  disc_unicamp_2023_bio_q08: [
    ['Fome incomoda governos e o orgulho nacional.', 'Questão moral e política, com base nos textos.'],
    ['Um aspecto histórico e um social.', 'Queda até 2013 e aumento até 2020.'],
  ],
  disc_unicamp_2023_bio_q09: [
    ['Exibição para reprodução ou regulação térmica.', 'Liga a estrutura à sobrevivência ou à reprodução.'],
    ['Continentes unidos que se separaram.', 'Mesmos fósseis no Araripe e na África.'],
  ],
  disc_unicamp_2023_bio_q10: [
    ['Dois termos, como epiderme e suor.', 'Justifica a relação de cada um com a pele.'],
    ['Vitamina D aumenta a absorção de cálcio.', 'Raquitismo ou osteoporose.'],
  ],
  disc_unicamp_2023_bio_q11: [
    ['Impermeabilização protege solo e água do chorume.', 'Cobertura do lixo reduz vetores de doenças.'],
    ['Metano, usado para gerar energia.', 'Decomposição anaeróbia.'],
  ],
  disc_unicamp_2023_bio_q12: [
    ['I anfíbio e III réptil.', 'II mamífero e IV ave.'],
    ['Não há mistura de sangue: mais O₂ para os tecidos.', 'Metabolismo alto e endotermia.'],
  ],
  disc_unicamp_2023_bio_q13: [
    ['Fototropismo positivo, com auxina no lado sombreado.', 'Sem ápice, falta auxina e a raiz cresce menos.'],
    ['Fim da dominância apical.', 'Menor razão auxina/citocinina nas gemas laterais.'],
  ],
  disc_unicamp_2023_bio_q14: [
    ['Desnaturação separa as fitas; primers se ligam no anelamento.', 'A polimerase forma as novas fitas na extensão.'],
    ['EEV, por entrar mais rápido e em maior proporção.', 'IMV por lise; EEV por exocitose.'],
  ],
  disc_unicamp_2023_bio_q15: [
    ['CaO + H₂O → Ca(OH)₂ e Ca(OH)₂ + CO₂ → CaCO₃ + H₂O.', 'Carbonato de cálcio, pouco solúvel.'],
    ['Três equilíbrios com carbonato, fosfato e sulfato.', 'Ácido do carbonato com maior pKa, por ser o mais fraco.'],
  ],
  disc_unicamp_2023_bio_q16: [
    ['Transformar plástico em combustível.', 'Quebra catalítica das cadeias, com Ru, em solvente.'],
    ['20 bar (ou 30).', 'Sem fração pesada e com mais de 80% de leves.'],
  ],
  disc_unicamp_2023_bio_q17: [
    ['Concorda parcialmente.', 'Compara proteína e cálcio, muito menores no soro.'],
    ['Usa a média ponderada 60/40.', 'Erros em proteína, gordura e cálcio.'],
  ],
  disc_unicamp_2023_bio_q18: [
    ['Benefício de cada uma das três ações.', 'Propõe e justifica uma nova ação.'],
    ['Queimadas e desmatamento como fogo e machado.', 'Associa atividades a CO₂, CH₄ e NO₂.'],
  ],
  disc_unicamp_2023_bio_q19: [
    ['Só Van der Waals em N501; também ligação de hidrogênio em Y501.', 'Interação mais forte com o receptor, mais contágio.'],
    ['Ligação peptídica, com representação.', 'Ligação de hidrogênio ou Van der Waals com a lisina, com representação.'],
  ],
  disc_unicamp_2023_bio_q20: [
    ['Maior massa molar: menor Kp e reaplicação mais tardia.', 'Mais hidrofóbico: maior Kp e reaplicação mais cedo.'],
    ['Absorção direta por olhos, vias aéreas e boca.', 'Descarte contamina a água, que é ingerida.'],
  ],

  // 2022, 1º dia (comum)
  disc_unicamp_2022_d1_q01: [
    ['Ruído que se revela invasão de ratos no seminário contra ratos.', 'Dois elementos, como isolamento da casa e luxo do evento.'],
    ['Os ratos que invadem a reunião das autoridades.', 'Liga a alegoria à ditadura militar (1977).'],
  ],
  disc_unicamp_2022_d1_q02: [
    ['Quatro pares de opostos.', 'Pares ligados ao tempo ou ao amor, como claro/escuro.'],
    ['Tese: o tempo vence tudo, menos a tristeza do eu lírico.', 'Explica as duas partes e o papel do “Mas”.'],
  ],
  disc_unicamp_2022_d1_q03: [
    ['Aspecto econômico, como a busca do ouro.', 'Aspecto religioso, como a conversão.'],
    ['A fala indígena não é escutada nas duas cenas.', 'Relaciona ao desrespeito atual a direitos e terras.'],
  ],
  disc_unicamp_2022_d1_q04: [
    ['Duas semelhanças, como mesma história e elementos narrativos.', 'Duas diferenças, como extensão e público.'],
    ['Seleciona dois trechos.', 'Explica o humor pela metalinguagem ou quebra de expectativa.'],
  ],
  disc_unicamp_2022_d1_q05: [
    ['Conversa vazia, repetida.', 'Critica o discurso que romantiza a precariedade.'],
    ['Pincel x vassoura: arte x trabalho braçal.', 'Liga à falta de referências de artistas negros e periféricos.'],
  ],
  disc_unicamp_2022_d1_q06: [
    ['Proposta com registro sonoro, como podcast.', 'Justifica pela oralidade.'],
    ['Dois ganhos da escuta: integração, sustentabilidade.', 'Duas perdas da visão: isolamento, dominação.'],
  ],
  disc_unicamp_2022_d1_q07: [
    ['“Paraibada” liga o povo paraibano a ato ruim.', 'Reescreve sem marcar origem.'],
    ['Inversão de “força de expressão” para “expressão de força”.', 'Paraíba como povo forte e resistente.'],
  ],
  disc_unicamp_2022_d1_q08: [
    ['Pessoas negras, sobretudo da periferia.', 'Transcreve dois versos do rap.'],
    ['Duas semelhanças: desejo de voar e queda.', 'Duas diferenças, como a causa da queda.'],
  ],
  disc_unicamp_2022_d1_q09: [
    ['Limite de 14 dias para cultivar embriões humanos.', 'Regra flexibilizada; estudo de perdas e doenças congênitas.'],
    ['Cerca de uma semana, no útero.', 'Gastrulação forma os três folhetos.'],
  ],
  disc_unicamp_2022_d1_q10: [
    ['Compromisso de não repetir as atrocidades da guerra.', 'Holocausto, com explicação.'],
    ['Outro ato do Artigo II.', 'Ruanda ou Srebrenica, com contexto.'],
  ],

  // 2022, Ciências Biológicas / Saúde
  disc_unicamp_2022_bio_q01: [
    ['Um elemento para cada conceito.', 'Sem repetir, com elementos visíveis no quadro.'],
    ['Europa: ruptura com o passado.', 'Brasil: convivência de tradição e novidade, com apoio no quadro.'],
  ],
  disc_unicamp_2022_bio_q02: [
    ['Exibir indígenas como exóticos e inferiores.', 'Crítica ao etnocentrismo ou ao racismo científico.'],
    ['Indígena na cena 1; diretor e público na cena 2.', 'Já viviam em contato com brancos, no aldeamento.'],
  ],
  disc_unicamp_2022_bio_q03: [
    ['Reconhece a inclinação como 6D.', 'D entre 0,06 e 0,07 μm²/s, com unidade.'],
    ['Difusão facilitada por proteínas, a favor do gradiente.', 'Contra o gradiente, gasto de energia.'],
  ],
  disc_unicamp_2022_bio_q04: [
    ['Calor específico.', 'Define: calor por massa e por variação de temperatura.'],
    ['Menos água reduz a transpiração.', 'Menos calor retirado pela vaporização.'],
  ],
  disc_unicamp_2022_bio_q05: [
    ['Áreas da lateral, base e tampa.', 'R$ 21,00.'],
    ['3 cm × 3 cm × 12 cm.', 'R$ 18,90.'],
  ],
  disc_unicamp_2022_bio_q06: [
    ['24 s por volta.', '500 m.'],
    ['Triângulo de lados 100/π, 100/π e 100/π + 10.', '(10 + π)/20.'],
  ],
  disc_unicamp_2022_bio_q07: [
    ['Não é possível.', '189 tem fator 7.'],
    ['3 azuis, 2 verdes e 1 rosa, em 60 ordens.', 'Cerca de 5,8%.'],
  ],
  disc_unicamp_2022_bio_q08: [
    ['Isola x com log₂.', 'Domínio 0 < y < L.'],
    ['x₀ = 2.', 'k = 1.'],
  ],
  disc_unicamp_2022_bio_q09: [
    ['Fatora como (x + 1)(x² + ax + 2).', '−2√2 < a < 2√2.'],
    ['Raízes inteiras de produto 2.', 'a = 3 ou a = −3.'],
  ],
  disc_unicamp_2022_bio_q10: [
    ['V = (5/3, 0).', 'Área 19/6.'],
    ['Máximo 4.', 'Justifica, com o ponto (1, 2).'],
  ],
  disc_unicamp_2022_bio_q11: [
    ['Duas formações do Cerrado.', 'Abertura de pastagem ou lavoura.'],
    ['Mata Atlântica.', 'Aves dispersam sementes.'],
  ],
  disc_unicamp_2022_bio_q12: [
    ['Duas estruturas entre o nariz e os alvéolos.', 'Mutação, perda de controle do ciclo e proliferação.'],
    ['Minhoca cutânea; caranguejo branquial.', 'Beija-flor e baleia pulmonar.'],
  ],
  disc_unicamp_2022_bio_q13: [
    ['Linfócito B ou plasmócito.', 'Resposta celular com linfócito T.'],
    ['Características semelhantes sob mesma pressão seletiva.', 'Mutações vantajosas são selecionadas.'],
  ],
  disc_unicamp_2022_bio_q14: [
    ['Homólogos emparelhados e menos condensados no paquíteno.', 'Aumento da variabilidade genética.'],
    ['F–G: 5 unidades; G–H: 15 unidades.', 'Genes ligados não se separam de forma independente.'],
  ],
  disc_unicamp_2022_bio_q15: [
    ['Espécie 1.', 'Maior fotossíntese com pouco CO₂.'],
    ['Regulam trocas gasosas.', 'Espécie 2: 5 contra 2,5.'],
  ],
  disc_unicamp_2022_bio_q16: [
    ['Controle biológico.', 'Duas vantagens, como menos inseticida.'],
    ['Chuva e água parada favorecem o mosquito.', 'Asas permitem a dispersão.'],
  ],
  disc_unicamp_2022_bio_q17: [
    ['Matéria-prima e fonte de energia.', 'Destino do CO₂.'],
    ['Verde: dependência hidráulica, crise hídrica e expansão de renováveis.', 'Azul: custo da captura e dos combustíveis fósseis.'],
  ],
  disc_unicamp_2022_bio_q18: [
    ['Fermentação dos açúcares produz ácidos.', 'Menos saliva, menos tampão.'],
    ['NH₄Cl acidifica; NaCl não altera o pH.', 'Carbonato e hidrogenocarbonato consomem H⁺.'],
  ],
  disc_unicamp_2022_bio_q19: [
    ['Base + HCl ⇌ cloridrato, com identificação.', 'Explica por íon-dipolo e por forças fracas.'],
    ['Cloridrato.', 'Compara as faixas de pureza.'],
  ],
  disc_unicamp_2022_bio_q20: [
    ['Oxigênio puro: CO₂ sem N₂.', 'Aumentar a pressão e baixar a temperatura.'],
    ['Fóssil neutro e biocombustível negativo.', 'Justifica pela origem e pelo destino do carbono.'],
  ],
  disc_unicamp_2022_bio_q21: [
    ['A: reduzir, com exemplo.', 'B: reutilizar, com exemplo.'],
    ['E; C, F; A, D.', '4, B e 3.'],
  ],
  disc_unicamp_2022_bio_q22: [
    ['5 × 10⁻³ mol/L, 1/4 da solução.', 'Reta horizontal em 20 μA.'],
    ['Carga de 0,81 C.', '4,2 × 10⁻⁶ mol, com 2 elétrons por glicose.'],
  ],

  // 2021, 1º dia (comum)
  disc_unicamp_2021_d1_q01: [
    ['“Campo minado” x “descanse o seu gatilho”.', 'O rap como caminho para a paz.'],
    ['Argumento ético: ouvir a experiência do outro.', 'Argumento estético: linguagem e beleza próprias do rap.'],
  ],
  disc_unicamp_2021_d1_q02: [
    ['Chamado aos mortos, com explicação.', 'Exclamações repetidas, com explicação.'],
    ['Medo ou aflição diante da morte.', 'Mudar de vida em busca da salvação.'],
  ],
  disc_unicamp_2021_d1_q03: [
    ['Corpo ou carne x alma ou sopro.', 'Repulsa e compaixão em conflito moral.'],
    ['Empatia de Ruth ligada à ideia de Compagnon.', 'Trabalho doméstico negro sem direitos após a abolição.'],
  ],
  disc_unicamp_2021_d1_q04: [
    ['“Mas” opõe beleza e surdez: capacitismo.', '“E” soma as características: anticapacitismo.'],
    ['Capacitista.', 'Supõe incapacidade e exclui a pessoa da conversa.'],
  ],
  disc_unicamp_2021_d1_q05: [
    ['Empresários.', 'Protagonistas.'],
    ['Ferramenta de integração usada para lucro.', 'Relaciona rede e pescador à charge.'],
  ],
  disc_unicamp_2021_d1_q06: [
    ['Uma restrição, como só homens.', 'Outra restrição, como possuir terras.'],
    ['“Parça”: o povo ateniense.', '“Mano”: o político atual.'],
  ],
  disc_unicamp_2021_d1_q07: [
    ['“Traça”: planejar, construir.', '“Traças”: insetos que destroem.'],
    ['Trama do tecido.', 'Trama como ardil.'],
  ],
  disc_unicamp_2021_d1_q08: [
    ['Menino e milímetros.', 'Transcreve os versos da última estrofe.'],
    ['“Reforço” e “reforçam”.', 'Falta de apoio leva ao tráfico.'],
  ],
  disc_unicamp_2021_d1_q09: [
    ['Liberação de substâncias químicas na água.', 'Temperatura maior acelera ou aumenta a dissolução.'],
    ['Posição coerente com os textos.', 'Atua na lavagem, não em outras fontes.'],
  ],
  disc_unicamp_2021_d1_q10: [
    ['Recusa em ceder o lugar no ônibus.', 'Consequência no movimento por direitos civis.'],
    ['Museu como lugar de memória e reflexão.', 'Papel de uma mulher na história.'],
  ],

  // 2021, Ciências Biológicas / Saúde
  disc_unicamp_2021_bio_q01: [
    ['Itens coloniais ausentes na Europa.', 'Europa como padrão; o outro como fonte de riqueza.'],
    ['Uma semelhança, como o tráfico de escravizados.', 'Uma diferença, como religião ou comércio.'],
  ],
  disc_unicamp_2021_bio_q02: [
    ['Presente como sinal de prestígio e aliança.', 'Liga ao tráfico de escravizados.'],
    ['Perda para a memória do Brasil.', 'Perda para a memória do Benim.'],
  ],
  disc_unicamp_2021_bio_q03: [
    ['Cozimento mais rápido.', 'Pressão maior, ebulição mais quente, reações mais rápidas.'],
    ['A–3, B–2, C–1.', 'Justifica pela pressão e pelas perdas de calor.'],
  ],
  disc_unicamp_2021_bio_q04: [
    ['Fogo mais lento, e tempo maior, na Amazônia.', 'Justifica pelo acesso ao oxigênio.'],
    ['H como inclinação da reta.', 'Cerca de 1,3 × 10⁴ kJ/kg.'],
  ],
  disc_unicamp_2021_bio_q05: [
    ['Usa os dias 15 a 18.', '28.'],
    ['Monta equações com as médias.', '24, 34 e 34.'],
  ],
  disc_unicamp_2021_bio_q06: [
    ['30 turmas, 22 favoráveis.', '11/15.'],
    ['90 canhotos.', '3/32.'],
  ],
  disc_unicamp_2021_bio_q07: [
    ['Calcula o determinante.', '−1, diferente de zero.'],
    ['sen 2t = −1.', 't = 3π/4 e t = 7π/4.'],
  ],
  disc_unicamp_2021_bio_q08: [
    ['Perímetro 2(a + b).', '4 044 lados.'],
    ['Soma 1 + 2 + … + n.', '(n + 1)/n.'],
  ],
  disc_unicamp_2021_bio_q09: [
    ['Decompõe a área, igual a 63.', 'h = 17.'],
    ['y = 10.', 'x = 8 + 8√2, no oceano.'],
  ],
  disc_unicamp_2021_bio_q10: [
    ['a = 1 ou a = −1.', '(1, 0) e (−1, 2).'],
    ['Reta y = 10x − 15.', '(2, 5) e (−4, −55).'],
  ],
  disc_unicamp_2021_bio_q11: [
    ['Doença disseminada pelo mundo.', '3: liberação do RNA; 4: tradução.'],
    ['Antígeno sem causar a doença.', 'Anticorpos e células de memória.'],
  ],
  disc_unicamp_2021_bio_q12: [
    ['Gradiente de O₂ e nutrientes por difusão.', 'Vasos sanguíneos.'],
    ['Microvilosidades: absorção.', 'Células justapostas: barreira.'],
  ],
  disc_unicamp_2021_bio_q13: [
    ['Combustão incompleta.', 'Etanol renovável ou menos poluente.'],
    ['NO₂ forma HNO₃.', 'Dano explicado, como na reprodução.'],
  ],
  disc_unicamp_2021_bio_q14: [
    ['Planta saudável.', 'Mais clorofila, menos vermelho refletido.'],
    ['ATP e NADPH usados na fixação de CO₂.', 'Mais clorofila, mais fotossíntese e vigor.'],
  ],
  disc_unicamp_2021_bio_q15: [
    ['Ectoderma.', 'Microtúbulos.'],
    ['Mimetismo da falsa coral; camuflagem do camaleão.', 'Diferença reprodutiva, como ovo com casca.'],
  ],
  disc_unicamp_2021_bio_q16: [
    ['Dois alelos iguais.', '87,5%.'],
    ['Retirar os estames antes da autopolinização.', 'Polinizar com pólen de outra planta.'],
  ],
  disc_unicamp_2021_bio_q17: [
    ['Fetal.', 'Maior saturação na mesma pressão.'],
    ['Tracejada.', 'CO₂ gera H⁺ e baixa o pH.'],
  ],
  disc_unicamp_2021_bio_q18: [
    ['Melhor Uthmaniyah, pior Uch.', 'Calcula a energia por volume.'],
    ['Melhor Uch, pior Laeq.', 'H₂S gera SO₂ e chuva ácida.'],
  ],
  disc_unicamp_2021_bio_q19: [
    ['Farinha de penas.', 'Mais biodiesel com menor teor de óleo.'],
    ['Aspecto positivo comentado.', 'Aspecto negativo comentado.'],
  ],
  disc_unicamp_2021_bio_q20: [
    ['Sal 2.', 'Menor Fator-E e maior EMR, com valores.'],
    ['Sal 1.', 'Haleto menos tóxico e persistente.'],
  ],
  disc_unicamp_2021_bio_q21: [
    ['1 acelerado, 2 normal, 3 lento.', 'Justifica pela janela terapêutica.'],
    ['Lento: dose menor ou intervalo maior.', 'Acelerado: dose maior ou intervalo menor.'],
  ],
  disc_unicamp_2021_bio_q22: [
    ['Curva B.', 'Capacidade e reversibilidade.'],
    ['222 kg, cerca de 22% da massa do carro.', 'Conclui que o problema é a massa.'],
  ],

  // 2020, 1º dia (comum)
  disc_unicamp_2020_d1_q01: [
    ['Repetição de sons consonantais.', 'Exemplo do poema, como “t”.'],
    ['“Enfie” e “cante”.', 'Livro como trabalho artístico, não ato mecânico.'],
  ],
  disc_unicamp_2020_d1_q02: [
    ['Um recurso explicado, como personificação.', 'Outro recurso explicado, como rima.'],
    ['Romantismo: infância feliz, idealizada.', 'Diário: infância marcada pela pobreza.'],
  ],
  disc_unicamp_2020_d1_q03: [
    ['Duas características, como imigrante e pobre na origem.', 'Mais duas, como comerciante rico e burguês.'],
    ['Terceira pessoa que conhece os pensamentos.', 'Discurso direto e indireto livre, com função.'],
  ],
  disc_unicamp_2020_d1_q04: [
    ['Gênero: gramática e identidade.', 'Coletivos: substantivo e grupo político.'],
    ['Ironia (ou elipse, bem justificada).', 'Explica a quebra de expectativa.'],
  ],
  disc_unicamp_2020_d1_q05: [
    ['Indisciplinada: foge às regras.', 'Criativa: inventa novas funções.'],
    ['Relaciona gambiarra às táticas.', 'Dois exemplos do texto.'],
  ],
  disc_unicamp_2020_d1_q06: [
    ['Mostra a importância das culturas bantas.', 'Difunde conhecimento.'],
    ['Critica começar pela escravidão.', 'Propõe visão descolonizada.'],
  ],
  disc_unicamp_2020_d1_q07: [
    ['“Seja”: desejo.', '“É”: constatação.'],
    ['Semelhança: miséria e racismo.', 'Diferença entre os países ou recusa.'],
  ],
  disc_unicamp_2020_d1_q08: [
    ['Palavra nova.', 'Derivação sufixal com -izar.'],
    ['Frase com a acepção 1.', 'Frase com a acepção 2.'],
  ],
  disc_unicamp_2020_d1_q09: [
    ['Diversidade genética ou nitrogênio e fósforo.', 'Liga à atividade humana.'],
    ['Termorregulação.', 'Importância para enzimas ou metabolismo.'],
  ],
  disc_unicamp_2020_d1_q10: [
    ['Homenagem aos mortos nos ataques.', 'Passagem do texto, em português.'],
    ['Impacto, como a guerra ao terror.', 'País, como o Iraque.'],
  ],

  // 2020, Ciências Biológicas / Saúde
  disc_unicamp_2020_bio_q01: [
    ['De sudeste para noroeste.', 'Impulsiona os navios a vela até o Brasil.'],
    ['Exemplo de relação, como o tráfico.', 'Explica o exemplo.'],
  ],
  disc_unicamp_2020_bio_q02: [
    ['CLT, de 1943.', 'Trabalho fragmentado enfraquece a organização.'],
    ['Desindustrialização.', 'Avanço de serviços ou commodities.'],
  ],
  disc_unicamp_2020_bio_q03: [
    ['Mineração.', 'Extração e separação do minério, com rejeito.'],
    ['Desequilíbrio da teia alimentar.', 'Explica o efeito entre níveis tróficos.'],
  ],
  disc_unicamp_2020_bio_q04: [
    ['Soja ou verduras.', 'Compensa a lisina e a treonina do arroz.'],
    ['Amido vira glicose.', 'Insulina insuficiente ou ineficaz eleva a glicemia.'],
  ],
  disc_unicamp_2020_bio_q05: [
    ['60/80.', '75%.'],
    ['12,5% e 11,1%.', 'Exame 2.'],
  ],
  disc_unicamp_2020_bio_q06: [
    ['sen θ = 4/5.', '10 cm².'],
    ['Relaciona a base ou o centro ao raio.', '5√5/4 cm.'],
  ],
  disc_unicamp_2020_bio_q07: [
    ['Monta a matriz C.', 'Linhas (1, −1) e (2, −2).'],
    ['y = 2, pela PA.', '(5, 2, −1).'],
  ],
  disc_unicamp_2020_bio_q08: [
    ['Critério de alinhamento correto.', 'Conclui a prova.'],
    ['Iguala as distâncias.', 'a = 4/3.'],
  ],
  disc_unicamp_2020_bio_q09: [
    ['Calcula os quatro valores.', '2 = 2.'],
    ['Equação em sen θ.', '0 e 4/5, conferidos.'],
  ],
  disc_unicamp_2020_bio_q10: [
    ['9 vértices.', '16 arestas.'],
    ['Altura da pirâmide: 12 cm.', '2 000 cm³.'],
  ],
  disc_unicamp_2020_bio_q11: [
    ['Síndrome causada pelo HIV.', 'Aumento nos homens até 29 anos, com a média em queda.'],
    ['Produção na medula e maturação no timo.', 'Impede a integração do DNA viral.'],
  ],
  disc_unicamp_2020_bio_q12: [
    ['Fuso não se forma.', 'Cromátides não se separam; DNA duplicado.'],
    ['20.', 'Uma duplicação e duas divisões.'],
  ],
  disc_unicamp_2020_bio_q13: [
    ['RNA transcrito do DNA.', 'Não informa as proteínas produzidas.'],
    ['A no espaço, B na Terra.', 'Gravitropismo positivo da raiz.'],
  ],
  disc_unicamp_2020_bio_q14: [
    ['Ingestão de alimento contaminado.', 'Medidas, como higiene e pasteurização.'],
    ['Fezes sem o parasita.', 'Menos ovos, menos vetores.'],
  ],
  disc_unicamp_2020_bio_q15: [
    ['Define evolução divergente.', 'Pata e nadadeira homólogas.'],
    ['Uma adaptação explicada.', 'Outra adaptação explicada.'],
  ],
  disc_unicamp_2020_bio_q16: [
    ['1–X e 2–Y.', 'Mais floresta, mais espécies.'],
    ['Um serviço de regulação explicado.', 'Outro serviço de regulação explicado.'],
  ],
  disc_unicamp_2020_bio_q17: [
    ['Efervescência.', 'Equação com liberação de CO₂.'],
    ['Composto A.', 'Carboxilato e interação íon-dipolo.'],
  ],
  disc_unicamp_2020_bio_q18: [
    ['Íons fosfato.', 'Íon comum desloca o equilíbrio, com equação.'],
    ['Oxidante, como Cl₂, O₂ ou H⁺.', 'Equação e oxidação do ferro.'],
  ],
  disc_unicamp_2020_bio_q19: [
    ['Preta Q1, cinza Q2.', 'Justifica pela mudança no vidro ou na pilha.'],
    ['Pilhas: separar componentes tóxicos.', 'Plásticos: separar tipos ou perda de propriedades.'],
  ],
  disc_unicamp_2020_bio_q20: [
    ['Lipídios, com exemplo.', 'Amido, com exemplo.'],
    ['Lavagem a frio com mesmo desempenho.', 'Redução de cerca de 300 g de CO₂.'],
  ],
  disc_unicamp_2020_bio_q21: [
    ['Alternativa, como o etanol.', 'Uma vantagem e uma desvantagem.'],
    ['Uma vantagem do saco plástico.', 'Uma desvantagem.'],
  ],
  disc_unicamp_2020_bio_q22: [
    ['Três processos corretos.', 'Todos os seis corretos.'],
    ['Evaporação e dissolução.', 'Justifica pelas interações intermoleculares.'],
  ],

  // 2019, Língua Portuguesa e Literaturas
  disc_unicamp_2019_lp_q01: [
    ['Cena final: duelo para proteger a família.', 'Relaciona o sacrifício à lição moral.'],
    ['Surra e marca a ferro, a mando do Major Consilva.', 'De violento a homem penitente e virtuoso.'],
  ],
  disc_unicamp_2019_lp_q02: [
    ['“Vos”: os leitores.', '“Elas”: as meninas sérias.'],
    ['Ousar: agir, transgredir.', 'Lustrar pecados: desejo contido, com o título.'],
  ],
  disc_unicamp_2019_lp_q03: [
    ['Relação entre história e ficção.', 'Importância para reescrever o cerco.'],
    ['Deleatur: sinal para apagar.', 'Poder de alterar o texto e a história.'],
  ],
  disc_unicamp_2019_lp_q04: [
    ['Crônica: inimigo com armas e poder.', 'Charge: bala que despedaça a flor.'],
    ['Charge: a flor renasce e se multiplica.', 'Poema: a flor fura o asfalto.'],
  ],
  disc_unicamp_2019_lp_q05: [
    ['Exige domínio de instrumentos culturais.', 'Esse domínio depende de privilégio social.'],
    ['Usar a internet exige leitura lenta.', 'Livros e professores ensinam essa leitura.'],
  ],
  disc_unicamp_2019_lp_q06: [
    ['Expressão: o rei está morto.', 'No jogo, o rei não morre.'],
    ['Grandeza em saber abandonar a partida.', 'Jogo inacabado, que pode recomeçar.'],
  ],

  // 2019, Matemática
  disc_unicamp_2019_mat_q01: [
    ['Lê 15 km/l a 100 km/h.', '4 litros.'],
    ['Lê o máximo de 20 km/l.', '1 000 km.'],
  ],
  disc_unicamp_2019_mat_q02: [
    ['Somas primas: 2, 3, 5 e 7.', '9 maneiras.'],
    ['Usa soma das probabilidades igual a 1.', '12/25, 6/25, 4/25 e 3/25.'],
  ],
  disc_unicamp_2019_mat_q03: [
    ['f(−1) = c + 5 e f(1) = c − 1.', 'c = −1 ± √10.'],
    ['Fatora e divide por p − q ≠ 0.', 'p + q = 3/2 não é inteiro.'],
  ],
  disc_unicamp_2019_mat_q04: [
    ['Reta AB: x + y = 5.', 'Ponto (−4, 9).'],
    ['Centro (2, 3) e raio √2.', '(x − 2)² + (y − 3)² = 2.'],
  ],
  disc_unicamp_2019_mat_q05: [
    ['Monta e iguala os dois produtos.', 'a = 1 e b qualquer, ou a = −1 e b = 1.'],
    ['Considera também k = 0.', 'tan θ = −1 ou tan θ = 2.'],
  ],
  disc_unicamp_2019_mat_q06: [
    ['1 litro = 1 000 cm³ e h = 250/π.', '(8π + 1 000) cm².'],
    ['d² = 16 + h² e h² = 2d.', 'd = (1 + √17) cm.'],
  ],

  // 2019, História
  disc_unicamp_2019_his_q01: [
    ['Questionar ideias preconcebidas.', 'Cosmos perfeito, com a Terra no centro.'],
    ['Unidade política e religiosa do Império.', 'Explica o papel do cristianismo no poder.'],
  ],
  disc_unicamp_2019_his_q02: [
    ['Alteridade: descreve o outro com suas referências.', 'Circulação mundial de pessoas e notícias.'],
    ['Ponto de vista indígena.', 'Leitura não eurocêntrica da colonização.'],
  ],
  disc_unicamp_2019_his_q03: [
    ['Segunda Revolução Industrial.', 'Imperialismo ou outra característica.'],
    ['Crença no avanço pela ciência e técnica.', 'Relação com a guerra ou crise da ideia.'],
  ],
  disc_unicamp_2019_his_q04: [
    ['Pressuposto: convivência racial harmoniosa.', 'Questionada por esconder o racismo.'],
    ['Movimento identificado.', 'Descrição de suas reivindicações.'],
  ],
  disc_unicamp_2019_his_q05: [
    ['Líder religioso e promessa de salvação.', 'Exclusão social do sertanejo.'],
    ['Cultura: linguagem própria, contra o padrão comercial.', 'Política: denúncia da desigualdade.'],
  ],
  disc_unicamp_2019_his_q06: [
    ['Pós-Segunda Guerra, com refugiados na Europa.', 'Proteger e assistir refugiados.'],
    ['Refugiado perde a proteção do seu Estado.', 'Direitos humanos valem para todos.'],
  ],

  // 2019, Geografia
  disc_unicamp_2019_geo_q01: [
    ['Rio Grande do Sul: arroz.', 'Semiárido: fruticultura.'],
    ['Crédito rural subsidiado.', 'Médias e grandes propriedades.'],
  ],
  disc_unicamp_2019_geo_q02: [
    ['Catalunha.', 'País Basco.'],
    ['Uma expressão, como a xenofobia.', 'Outra, como o protecionismo.'],
  ],
  disc_unicamp_2019_geo_q03: [
    ['Ar frio avança sobre ar quente.', 'Friagem.'],
    ['Alísios: origem nos trópicos.', 'Muita chuva na faixa equatorial.'],
  ],
  disc_unicamp_2019_geo_q04: [
    ['Cenário B.', 'Maior inclinação do terreno.'],
    ['Água transborda e cobre área normalmente seca.', 'Lagos, açudes ou barragens.'],
  ],
  disc_unicamp_2019_geo_q05: [
    ['Desconcentração ou interiorização.', 'Agronegócio.'],
    ['Cidades articuladas por fluxos.', 'Goiânia: metrópole regional.'],
  ],
  disc_unicamp_2019_geo_q06: [
    ['Terceirização: repassar atividade a outra empresa.', 'Precarização: perda de direitos e condições.'],
    ['Meio: atividade de apoio.', 'Fim: objetivo da empresa.'],
  ],

  // 2019, Ciências Biológicas
  disc_unicamp_2019_bio_q01: [
    ['Água líquida e sua função.', 'Rochas ou minerais e sua função.'],
    ['Fator ao acaso, como mutação ou deriva.', 'Mutação gera variabilidade.'],
  ],
  disc_unicamp_2019_bio_q02: [
    ['Extrato degrada o PE sem mastigação.', '100 horas.'],
    ['Gene de uma espécie no genoma de outra.', 'Gene da PETase.'],
  ],
  disc_unicamp_2019_bio_q03: [
    ['X: moluscos; Y: platelmintos.', 'Espaços preenchidos e exemplos corretos.'],
    ['Platelmintos à esquerda; moluscos à direita.', 'Cladograma: parentesco evolutivo.'],
  ],
  disc_unicamp_2019_bio_q04: [
    ['Planta com micorriza cresce mais.', 'Mutualismo, positivo para os dois.'],
    ['Planta cresce com menos fertilizante.', 'Menos N₂O ou mais oxigênio na água.'],
  ],
  disc_unicamp_2019_bio_q05: [
    ['Dois papéis, como fuso e cílios.', 'MAP2.'],
    ['Axônio conduz o impulso nervoso.', 'Formam e modificam sinapses.'],
  ],
  disc_unicamp_2019_bio_q06: [
    ['CG.', 'Inserção desloca a leitura; deleção perde um pixel.'],
    ['Duas bases: pixel; três bases: aminoácido.', 'Ribossomo.'],
  ],

  // 2019, Física
  disc_unicamp_2019_fis_q01: [
    ['Usa v² = v₀² + 2ad.', '0,05 m/s².'],
    ['Reta de 0,4 a 1,2 m/s em 15 s.', 'Área: 12 m.'],
  ],
  disc_unicamp_2019_fis_q02: [
    ['Áreas proporcionais aos tempos.', '68 800 km/h.'],
    ['Conserva a quantidade de movimento.', 'V_B = (3M − m)v₀/(M + m); razão 2,96.'],
  ],
  disc_unicamp_2019_fis_q03: [
    ['1 a 2 com pressão constante; 2 a 3 isotérmica.', '300 K.'],
    ['Trabalho é a área do ciclo.', 'Cerca de 0,76(P₄ − P₁)(V₂ − V₁).'],
  ],
  disc_unicamp_2019_fis_q04: [
    ['n = 3 e L ≈ 3,4 cm.', '15 kHz.'],
    ['Conserva energia: mgd = kd²/2.', '0,5 mm.'],
  ],
  disc_unicamp_2019_fis_q05: [
    ['Lê q ≈ 50 μC.', '2,5 V.'],
    ['Leis dos nós e das malhas.', '60 μA.'],
  ],
  disc_unicamp_2019_fis_q06: [
    ['Lê λmax = 500 nm.', '6 000 K.'],
    ['Reflexão no mesmo ângulo para as duas cores.', 'Azul mais perto da normal que o vermelho.'],
  ],

  // 2019, Química
  disc_unicamp_2019_qui_q01: [
    ['x: mel; y: frutas; z: cana.', 'Liga pH baixo e duração ao desgaste.'],
    ['Fluoroapatita tem Kps menor.', 'Ca²⁺ e PO₄³⁻ comuns às duas equações.'],
  ],
  disc_unicamp_2019_qui_q02: [
    ['Reduzir o teor de NaCl.', 'Trocar NaCl por outros sais.'],
    ['Conclusão coerente com os dados.', 'Compara os valores de duas formulações.'],
  ],
  disc_unicamp_2019_qui_q03: [
    ['Desvantagem, como uso de combustível fóssil.', '2 C₃H₆O₃ → C₆H₁₀O₅ + H₂O.'],
    ['Desvantagem, como metano ou lentidão.', 'Equação de decomposição balanceada.'],
  ],
  disc_unicamp_2019_qui_q04: [
    ['Formulação (ou pesticida C).', 'Morte em concentração menor, pelo gráfico.'],
    ['Testar a formulação completa.', 'Mistura mais tóxica que o princípio ativo.'],
  ],
  disc_unicamp_2019_qui_q05: [
    ['Monta o sistema com os dois frutos.', '≈ 9,4 kJ/g (carboidratos) e ≈ 44,1 kJ/g (lipídios).'],
    ['Escolhe o lipídio.', 'Equação com 3 NaOH, glicerol e sabão.'],
  ],
  disc_unicamp_2019_qui_q06: [
    ['Cloreto também se oxida, junto com a água.', 'Utilidade, como hidrogênio limpo.'],
    ['IrOₓ interno e MnOₓ externo.', '2 H₂O → O₂ + 4 H⁺ + 4 e⁻.'],
  ],
};

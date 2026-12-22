// Critérios do corretor para Biologia, Física e Química da 2ª fase da Fuvest,
// uma lista por item, na ordem dos subItems. Mesmo formato e mesmas regras de
// fuvestExpectedChecks.ts (que guarda o caderno de Direito): escritos pelo
// CRIVO e conferidos com as respostas esperadas da banca, sem peso por ponto.

export const fuvestCienciasExpectedChecks: Record<string, string[][]> = {
  // 2026 — Biologia
  disc_fuvest_bio_2026_oceanos: [
    ['Invertebrados marinhos, tartarugas e peixes (e não as baleias).'],
    ['Ectotérmicos.', 'Justificativa: dependem de fonte externa de calor; a temperatura do corpo acompanha a do meio.'],
    ['Uma consequência coerente (menos O₂ dissolvido, branqueamento de corais, mudança de rotas ou de reprodução, floração de algas).', 'Explicação do efeito sobre o ecossistema.'],
  ],
  disc_fuvest_bio_2026_hidrocarbonetos: [
    ['Carbono e hidrogênio.'],
    ['Atravessam com facilidade a bicamada lipídica das membranas e são mais absorvidos.'],
    ['Organela: retículo endoplasmático liso (peroxissomo também é aceito).', 'Órgão: fígado.'],
  ],
  disc_fuvest_2026_b03: [
    ['O plantio em março e o crescimento até maio coincidem com os meses mais chuvosos.', 'Conclusão: há alinhamento.'],
    ['Duas adaptações à seca da Caatinga (perda de folhas, espinhos, caule que armazena água, folhas pequenas ou coriáceas, ciclo curto).'],
    ['A chuva pode mudar de época ou diminuir.', 'Efeito sobre a tradição: calendário alterado ou cultivo inviável.'],
  ],
  disc_fuvest_2026_b04: [
    ['Y: fotossíntese.', 'Z: respiração.'],
    ['A respiração não depende da intensidade luminosa; ocorre no claro e no escuro.'],
    ['1: ponto de compensação fótico.', '2: ponto de saturação luminosa.', 'Em 2 a fotossíntese chega ao máximo e mais luz não a aumenta.'],
  ],
  disc_fuvest_bio_2026_parkinson: [
    ['Neurônio.'],
    ['Leva o sinal químico de um neurônio até a célula-alvo (outro neurônio, músculo ou glândula).'],
    ['1: fenda sináptica.', '2: membrana (ou neurônio) pós-sináptica.', '3: vesículas com neurotransmissores.', '4: neurotransmissores.'],
  ],
  disc_fuvest_2026_b06: [
    ['Animais sem exoesqueleto (crescimento contínuo).'],
    ['Fases i e iii.'],
    ['Quitina.', 'Nos artrópodes, no exoesqueleto.', 'Nos fungos, na parede celular.'],
  ],
  // 2026 — Física
  disc_fuvest_fis_2026_pipoca: [
    ['Leitura do gráfico: de cerca de 0,02 m a cerca de 0,42 m.', 'Deslocamento máximo ≈ 0,4 m.'],
    ['Conservação de energia ou Torricelli: h = v₀²/(2g).', '0,45 m.'],
    ['Na velocidade máxima, o arrasto equilibra o peso: m·g = b·v².', 'v = √5 ≈ 2,2 m/s.'],
  ],
  disc_fuvest_2026_f02: [
    ['Alcance de 53 µm (ou energia necessária de 10 MeV).', 'Conclusão: não atravessa a epiderme.'],
    ['Carga da partícula: 2 × 1,6 × 10⁻¹⁹ C.', 'F = 6,4 × 10⁻¹⁴ N.'],
    ['Trabalho da força elétrica igual a 1% da energia inicial (5,3 × 10⁴ eV).', 'E = 2,65 × 10⁵ V/m.'],
  ],
  disc_fuvest_2026_f03: [
    ['D-A.', 'Justificativa: o volume diminui a temperatura constante.'],
    ['A-B e B-C.', 'A-B: energia interna aumenta sem trabalho.', 'B-C: trabalho realizado com energia interna constante.'],
    ['Potência solar: 15 kW ÷ 0,30 = 50 kW.', 'Energia em 3 600 s: 1,8 × 10⁸ J.'],
  ],
  disc_fuvest_fis_2026_homem_aranha: [
    ['Conservação da energia mecânica com desnível de 20 m.', 'v = 20 m/s.'],
    ['Conservação da quantidade de movimento: M·v = 2M·v′.', 'Razão 1/2.'],
    ['Subida de 5 m a partir do ponto mais baixo.', 'Altura em relação ao chão: 6 m.'],
  ],
  disc_fuvest_2026_f05: [
    ['Leitura de um ponto da reta de R.', 'R = 2 Ω.'],
    ['Ddp no fusível em 6 A: 5 V.', 'Ddp no paralelo: 15 − 5 = 10 V.'],
    ['R_eq = 15 V ÷ 6 A (ou soma do paralelo com o fusível).', '2,5 Ω.'],
  ],
  disc_fuvest_2026_f06: [
    ['Vermelha.', 'P/A = I_r·λ, com I_r constante: cresce com o comprimento de onda.'],
    ['Energia absorvida: 2,88 × 10⁶ J (com o fator 5/6).', 'Massa de água: 200 kg.', 'ΔT = 3,6 °C.'],
    ['Energia do fóton: 2,5 × 10⁻¹⁹ J.', 'Cerca de 3,8 × 10²¹ fótons.'],
  ],
  // 2026 — Química
  disc_fuvest_qui_2026_oxido_calcio: [
    ['CaO + H₂O → Ca(OH)₂ (ou Ca²⁺ + 2 OH⁻).'],
    ['Proporção 1 CaO : 1 CO₂.', '8,8 × 10⁹ kg.'],
    ['Dois fatores (catalisador, temperatura, pressão ou concentração).', 'Justificativa: menor energia de ativação ou mais colisões efetivas.'],
  ],
  disc_fuvest_2026_q02: [
    ['Aroma (safranal): fase orgânica.', 'Sabor (picrocrocina): fase aquosa.', 'Justificativa pela polaridade.'],
    ['Crocetina.', 'Sem meio básico, os grupos –COOH não são desprotonados e a solubilidade em água cai.'],
    ['7,0 × 10⁻⁶ mol obtidos, corrigidos pela eficiência para 1,0 × 10⁻⁵ mol.', '1,5 mg de safranal.', '0,3%.'],
  ],
  disc_fuvest_2026_q03: [
    ['Mesmo anel, com os dois N–Cl trocados por N–H.'],
    ['Cl₂ + 2 OH⁻ ⇌ ClO⁻ + Cl⁻ + H₂O.', 'O ácido do vinagre consome OH⁻ e desloca o equilíbrio para o Cl₂, tóxico.'],
    ['Lewis: três ligações N–Cl e um par livre no N.', 'Geometria piramidal, molécula polar, solúvel em água.'],
  ],
  disc_fuvest_2026_q04: [
    ['Leitura do patamar: 1,5 L/min.', '75 L ÷ 22,5 L/mol ≈ 3,3 mol.'],
    ['112,5 kcal por mol de O₂.', 'Q = 5 kcal/L.'],
    ['ΔH = −20 kcal/mol.', 'Cerca de 34 vezes (33,75).'],
  ],
  disc_fuvest_qui_2026_aluminio_combustivel: [
    ['Al: 0 em Al(s) e +3 em Al(OH)₄⁻.', 'H: +1 em OH⁻ e 0 em H₂.'],
    ['Energia do etanol: 1,425 × 10⁶ kJ, igual a 5,0 × 10³ mol de H₂.', 'Proporção 2 Al : 3 H₂.', '90 kg de Al.'],
    ['Ligação metálica no Al e iônica no Al₂O₃.', 'A fusão libera os íons, que passam a conduzir corrente.'],
  ],
  disc_fuvest_2026_q06: [
    ['Combustão incompleta, por falta de O₂, com formação de carbono sólido.'],
    ['Partes que interagem com o óleo: as cadeias carbônicas das pontas.', 'Eficiência menor com C₃H₇.', 'Justificativa: forças de London mais fracas na cadeia menor.'],
    ['Em água, ligações de hidrogênio com a água mantêm a molécula dissolvida.', 'No óleo, as ligações de hidrogênio passam a ser entre os gelificantes, formando o gel.'],
  ],
  // 2025 — Biologia
  disc_fuvest_2025_b01: [
    ['Uma forma de prevenção (evitar contato com lesões ou infectados, vacina, isolamento, higiene, máscara, não compartilhar objetos).'],
    ['Proteínas (ou glicoproteínas).', 'Justificativa: são antígenos reconhecidos pelos anticorpos ou linfócitos.'],
    ['Mutações (alteração do material genético).', 'Justificativa: variantes com vantagem são selecionadas e se espalham.'],
  ],
  disc_fuvest_bio_2025_cerrado: [
    ['Caatinga.', 'Mata Atlântica.', 'Pantanal.'],
    ['Clima sazonal.', 'Verão chuvoso e inverno seco.'],
    ['Clima → savanização: menos chuva, seca mais longa ou mais calor.', 'Savanização → clima: menos captura de CO₂ ou perda da regulação do clima.'],
  ],
  disc_fuvest_2025_b03: [
    ['50%.'],
    ['Continua 50%.', 'O transplante não altera as células germinativas.'],
    ['O vírus leva o gene normal para a célula hepática.', 'A célula transcreve e traduz o gene, produzindo o fator IX.'],
  ],
  disc_fuvest_2025_b04: [
    ['Actina e miosina.'],
    ['Tecido nervoso.', 'Tecido muscular.'],
    ['Sem ATP o músculo não relaxa.', 'Mecanismo: a miosina não se solta da actina ou o Ca²⁺ não volta ao retículo.'],
  ],
  disc_fuvest_2025_b05: [
    ['Um filo (moluscos).'],
    ['São filtradores.', 'Acumulam no corpo as microalgas ou suas toxinas.'],
    ['Causa: eutrofização, calor, luz intensa, água parada ou menos predadores.', 'Consequência: hipóxia, morte de organismos, toxinas ou alteração da cadeia alimentar.'],
  ],
  disc_fuvest_bio_2025_clorofila: [
    ['Capta (absorve) a energia da luz.'],
    ['Vem do solo, absorvido pelas raízes.', 'Chega à folha pelo xilema.'],
    ['Não.', 'O O₂ sai primeiro, na fotólise da água (fase clara).', 'O açúcar se forma depois, na fixação do CO₂.'],
  ],
  // 2025 — Física
  disc_fuvest_2025_f01: [
    ['Velocidade constante: tração igual ao peso.', '50 N.'],
    ['Trabalho do peso: 25 J.', 'Variação da energia potencial: −25 J.'],
    ['ΔT = 3,5 × 10⁻³ K.', 'Conclusão: não consegue medir, pois é menor que 0,1 K.'],
  ],
  disc_fuvest_2025_f02: [
    ['Menor.', 'Justificativa: a resultante centrípeta aponta para baixo (P − N).'],
    ['Arco de 180 m e velocidade de 20 m/s.', '9 s.'],
    ['Condição de limite: N = 0 e peso igual à força centrípeta.', '30 m/s.'],
  ],
  disc_fuvest_2025_f03: [
    ['Raio de 10⁻⁵ m.', 'Volume de 4 × 10⁻¹⁵ m³.'],
    ['Q = σ·A = 8,4 × 10⁻¹³ C.'],
    ['C = Q/V.', '10⁻¹² F.'],
  ],
  disc_fuvest_2025_f04: [
    ['Pascal, ou kg/(m·s²).'],
    ['A frequência não muda na interface.', '1000 m.'],
    ['Lei de Snell: v₂ = 1400 m/s.', 'Arenito.'],
  ],
  disc_fuvest_2025_f05: [
    ['Módulo em B: 25 km/s.', 'Aumento de 5 km/s.'],
    ['Componente x: −13 500 kg·km/s.', 'Componente y: −12 000 kg·km/s.', 'Tangente: 8/9.'],
    ['A energia ganha pela sonda é perdida pelo planeta.', 'Cerca de −2,3 × 10⁻²⁴ (−2,7 × 10⁻²⁴ também é aceito).'],
  ],
  disc_fuvest_2025_f06: [
    ['Negativa.', 'Justificativa: a luz arranca elétrons, que estavam em excesso.'],
    ['Energia do fóton: 2,4 eV.', 'Somente o potássio.'],
    ['Energia do fóton: 3 eV.', 'Energia cinética: 0,5 eV.'],
  ],
  // 2025 — Química
  disc_fuvest_2025_q01: [
    ['Cu: 292,8 g.', 'Sn: 144,2 g.'],
    ['Au(NO₃)₃ com a medalha de ouro e AgNO₃ com a de prata.', 'Ouro se deposita na medalha de ouro.'],
    ['750 kg de sedimento.', '10,8 g de Hg chegam à água: 1,8 × 10⁻⁶ g/L.', 'Conclusão: imprópria para consumo.'],
  ],
  disc_fuvest_2025_q02: [
    ['Na₃PO₄ (fosfato de sódio ou íon fosfato).'],
    ['O Mg²⁺ sai primeiro.', 'Precipitados: Mg(OH)₂ e CaCO₃.'],
    ['Retirar 800 g, ou 20 mol, de Ca²⁺.', '2,12 kg de Na₂CO₃.'],
  ],
  disc_fuvest_2025_q03: [
    ['Desenho com fundo chato, corpo cônico e pescoço cilíndrico.'],
    ['Lewis do eteno, C₂H₄, com dois pares entre os carbonos.', 'Lewis do etino, C₂H₂, com três pares entre os carbonos.'],
    ['Cetona: (CH₃)₂CH–CO–R.', 'Aldeído: (CH₃)₂CH–CHO.'],
  ],
  disc_fuvest_2025_q04: [
    ['70 mol de O₂.', '2,24 kg.'],
    ['Pressão total de 2,98 atm.', 'Profundidade de 19,8 m.', '47% de O₂ e 53% de N₂.'],
    ['0,01 L do cilindro por inspiração.', 'Bolha de 1,5 L na superfície.'],
  ],
  disc_fuvest_2025_q05: [
    ['Não há risco.', 'O aço é mais denso que o alumínio, que já barra a radiação beta.'],
    ['Curva do ⁶³Ni: queda exponencial.', 'Curva do ⁶³Cu: parte de zero e cresce até estabilizar.'],
    ['Duas meias-vidas: 200 anos.', 'A massa se mantém.'],
  ],
  disc_fuvest_2025_q06: [
    ['Amina.'],
    ['Reduzido.', 'Protonada, a molécula fica mais polar e menos lipossolúvel.'],
    ['Bupivacaína.', 'Justificativa: parte apolar (cadeia carbônica) maior.'],
  ],
  // 2024 — Biologia
  disc_fuvest_2024_b01: [
    ['Relação inversa: menos grãos, mais mortalidade (e vice-versa).'],
    ['Pardais: queda a partir de 1958 e aumento depois de 1960.', 'Gafanhotos: aumento a partir de 1958 e queda depois de 1960.'],
    ['Setas dos grãos para pardais, gafanhotos e humanos.', 'Seta dos gafanhotos para os pardais.'],
  ],
  disc_fuvest_2024_b02: [
    ['Seleção natural.'],
    ['Predação.', 'Justificativa: as claras perderam a camuflagem no fundo escurecido.'],
    ['Curva com o pico deslocado para os fenótipos mais escuros.'],
  ],
  disc_fuvest_bio_2024: [
    ['Eritrócitos, hemoglobina e hematócrito dentro da referência.'],
    ['Leucócitos e neutrófilos acima do normal.', 'Eosinófilos, basófilos, linfócitos e monócitos abaixo do normal.'],
    ['Toxoplasma.', 'Um sintoma da toxoplasmose (febre, dores, fadiga, gânglios inchados, alteração visual, convulsões).'],
  ],
  disc_fuvest_2024_b04: [
    ['Característica dos insetos: três pares de pernas, corpo em cabeça, tórax e abdômen, ou asas.'],
    ['Autossômica dominante.', 'Justificativa: só o homozigoto para a mutação não sente o cheiro.'],
    ['No DNA.', 'Adenina trocada por guanina (U por C no RNAm).'],
  ],
  disc_fuvest_2024_b05: [
    ['Temperada (ou subtropical).'],
    ['Duas alterações: produção antecipada, folhas verdes por mais tempo, queda antecipada ou queda mais longa.'],
    ['Reduz o carbono atmosférico (mais sequestro).', 'Justificativa: folhas verdes por mais tempo fazem mais fotossíntese.'],
  ],
  disc_fuvest_2024_b06: [
    ['Raízes adventícias ou caule rastejante (estolonífero).'],
    ['O feijão-da-praia é mais tolerante.', 'Justificativa: a 3% cresce bem, enquanto o maracujá quase não cresce.'],
    ['Curva crescente do mar para o interior.'],
  ],
  // 2024 — Física
  disc_fuvest_fis_2024: [
    ['Conversão das unidades e m = d·V.', '5,5 × 10¹⁵ kg.'],
    ['Espessura = volume ÷ área.', '0,4 m.'],
    ['Aquecimento até 0 °C: 4 × 10⁷ J.', 'Fusão: 3 × 10⁸ J.', 'Total: 3,4 × 10⁸ J.'],
  ],
  disc_fuvest_2024_f02: [
    ['Área de 1,2 × 10⁻³ m².', '120 N.'],
    ['h = 27 m.', 'Diferença de pressão: 270 kPa.'],
    ['Vazão de 4,8 × 10⁻⁵ m³/s.', '4 m/s.'],
  ],
  disc_fuvest_2024_f03: [
    ['Não é correta.', 'Justificativa: superposição de duas ondas que se propagam em sentidos opostos.'],
    ['L é meio comprimento de onda.', '120 cm.'],
    ['Mesma velocidade nos dois diagramas.', '330 Hz.'],
  ],
  disc_fuvest_2024_f04: [
    ['8,4 g.'],
    ['Energia interna proporcional à temperatura: 10 000 J a 400 K.', '2500 J.'],
    ['Primeira lei: ΔU = 9000 J.', 'Δm = 10⁻¹³ kg.'],
  ],
  disc_fuvest_2024_f05: [
    ['Forças de atração, na linha dos centros e de sentidos opostos.', 'Mesmo módulo.'],
    ['Quantidade de movimento nula: v_e/V_p = 1800.', 'Razão 1/1800.'],
    ['Força elétrica igual à centrípeta.', 'K = k₀·e²/(2D).'],
  ],
  disc_fuvest_2024_f06: [
    ['v = √(2K/m).', '2 × 10⁷ m/s.'],
    ['F = q·v·B.', '2,56 × 10⁻¹⁷ N.'],
    ['E = h·c/λ.', '3,6 × 10⁻¹⁹ J.'],
  ],
  // 2024 — Química
  disc_fuvest_2024_q01: [
    ['Teores: 18% na rocha e 44% no óxido.', 'Maior no P₄O₁₀.'],
    ['P₄ + 5 O₂ + 6 H₂O → 4 H₃PO₄.', 'Número de oxidação: 0 e +5.'],
    ['Refrigerante com 1,0 g/L, pela diluição de cinco vezes.', 'Limite de 0,7 g/L: fora do permitido.'],
  ],
  disc_fuvest_2024_q02: [
    ['Curva que parte do mesmo ponto e quase não sobe.'],
    ['Formação de 2,0 g de galactose e, portanto, 2,0 g de glicose.', '2,3 g no total.'],
    ['Anel da glicose e anel da frutose unidos por um átomo de oxigênio.'],
  ],
  disc_fuvest_2024_q03: [
    ['0,06%.'],
    ['Menor.', 'Justificativa: a solução se dilata e a quantidade de NaCl não muda.'],
    ['pH inicial 13.', 'pH final 12.', 'Diferença de 1 unidade.'],
  ],
  disc_fuvest_2024_q04: [
    ['Ligação N–H···O.', 'Ligação N–H···N.'],
    ['Menor que 1.', 'Justificativa: há menos produto (Hoogsteen) que reagente.'],
    ['A adenina consome mais.', 'Justificativa: tem grupos amina; a timina só tem amidas.'],
  ],
  disc_fuvest_2024_q05: [
    ['Mais O₂ desloca o equilíbrio para a direita.', 'O CO se solta da hemoglobina.'],
    ['Não.', 'Justificativa: o sal é consumido (reduzido) na reação.'],
    ['Volume de 48 000 L e 480 g de CO.', '2,4 h.'],
  ],
  disc_fuvest_qui_2024: [
    ['Olivina.', 'Justificativa: menor razão Si:O e consumo de 4 mol de H⁺ por mol.'],
    ['Sim.', 'O consumo de H⁺ desloca o equilíbrio para a direita e dissolve mais CO₂.'],
    ['Anortita, olivina e albita, nessa ordem.', 'Justificativa: do maior para o menor ponto de fusão.'],
  ],
  // 2023 — Biologia
  disc_fuvest_2023_b01: [
    ['Mata Atlântica.'],
    ['Característica abiótica da Amazônia (chuva, umidade ou temperatura altas, solo pobre).', 'Consequência para a biodiversidade (perda de habitat, extinção, menos diversidade genética).'],
    ['Rondônia e Pará.', 'Ocupação desde o período colonial, a partir do litoral (madeira, cana, café, urbanização).'],
  ],
  disc_fuvest_2023_b02: [
    ['O volume diminui.'],
    ['Segmento 1.', 'Justificativa: microvilosidades aumentam a superfície de absorção.'],
    ['Rato canguru: urina concentrada e maior proporção (alto, à direita).', 'Castor: urina diluída e menor proporção (embaixo, à esquerda).'],
  ],
  disc_fuvest_2023_b03: [
    ['Uma infecção sexualmente transmissível (sífilis, gonorreia, HPV, herpes, entre outras).'],
    ['Sangue colhido após o transplante.', 'Justificativa: os glóbulos brancos vêm da medula do doador, com a mutação.'],
    ['Éxon (região codificadora).', 'Justificativa: a proteína fica alterada, menor e não funcional.'],
  ],
  disc_fuvest_2023_b04: [
    ['Célula muscular ou célula nervosa.'],
    ['Gráfico I: crescente, de 0% a 100% em 5 s.', 'Gráfico II: decrescente, de 100% a 0% em 12 min.'],
    ['Processo citado: fotossíntese, respiração celular ou defesa contra herbivoria.', 'Justificativa ligada ao ganho ou ao gasto de energia.'],
  ],
  disc_fuvest_2023_b05: [
    ['Frutas.'],
    ['Amido na África Subsaariana (IV).', 'Consequência: obesidade, alteração da glicemia ou diabetes.'],
    ['Primeiro grupo: produto e impacto ambiental.', 'Segundo grupo: produto e impacto ambiental.'],
  ],
  disc_fuvest_2023_b06: [
    ['Corpo mole (manto ou massa visceral).'],
    ['Fator biótico com causa: competição pela espécie invasora ou predação excessiva pela pesca.', 'Fator abiótico com causa: menor salinidade pelas chuvas ou sedimentos trazidos pelo rio.'],
    ['Risco: ingerir contaminantes acumulados pela filtração.', 'Prevenção: cozimento, depuração, monitoramento ou saneamento.'],
  ],
  // 2023 — Física
  disc_fuvest_2023_f01: [
    ['Potência das TVs: 4,5 × 10⁸ W.', '3%.'],
    ['Conservação de energia: v = √(2gh).', '20 m/s.'],
    ['Leitura do pico: 180 V.', '4,5 A.'],
  ],
  disc_fuvest_2023_f02: [
    ['Raio 1 refletido passa pelo foco.', 'Raio 2 refletido segue paralelo ao eixo.'],
    ['Equação dos espelhos: D_I = D·d/(D − d).', 'A = d/(D − d).'],
    ['Aumento do James Webb: 2d/(D − 2d).', 'Razão: 2(D − d)/(D − 2d).'],
  ],
  disc_fuvest_2023_f03: [
    ['Afunda.', 'Justificativa: densidade do conjunto de 1,125 kg/L, maior que a da água.'],
    ['p = p₀ + ρgh.', '10 m.'],
    ['Temperaturas em kelvin: 280 K e 300 K.', 'Razão 3,0.'],
  ],
  disc_fuvest_2023_f04: [
    ['Mesma tensão: P inversamente proporcional a R.', 'P₁/P₂ = ρ₂/ρ₁.'],
    ['I₁ = I·ρ₂/(ρ₁ + ρ₂).', 'I₂ = I·ρ₁/(ρ₁ + ρ₂).'],
    ['I₁ = I/5 e I₂ = 4I/5, com campos opostos em C.', 'B = 3μ₀I/(5πd).'],
  ],
  disc_fuvest_2023_f05: [
    ['3 × 10⁻³ m.'],
    ['Observador se aproxima: fator (300 + 30)/300.', '1,1 × 10⁵ Hz.'],
    ['Duas etapas: carro como observador e depois como fonte.', '60 m/s.'],
  ],
  disc_fuvest_2023_f06: [
    ['T_máx = D/v.', '1 s.'],
    ['Colidem os carros de 1 a 5.', '100 m.'],
    ['T_máx entre T₄ = 1,0 s e T₃ = 1,6 s.', 'De 12,5 m/s a 20 m/s.'],
  ],
  // 2023 — Química
  disc_fuvest_2023_q01: [
    ['Clara: hidrogênio; escura: carbono.'],
    ['Lewis do etino, com ligação tripla.', 'Não apresenta isomeria.'],
    ['Molécula B.', 'Três halogênios.'],
  ],
  disc_fuvest_2023_q02: [
    ['Menor.'],
    ['Menor.', 'Justificativa: o grafite é menos denso, com menos massa no mesmo volume.'],
    ['11 g de gelo seco.', '6,15 atm.'],
  ],
  disc_fuvest_2023_q03: [
    ['Ureia com dois anéis cicloexila: C₆H₁₁–NH–CO–NH–C₆H₁₁.'],
    ['EDC: íon-dipolo.', 'DCC: dipolo-dipolo e London.'],
    ['2 × 10⁻⁴ mol de peptídeo e 7 × 10⁻³ mol de N.', '3,5 × 10⁻³ mol de sulfato de amônio.'],
  ],
  disc_fuvest_2023_q04: [
    ['Metano.'],
    ['2 H₂O → 2 H₂ + O₂.', 'Argumento: não usa combustível fóssil, usa energia solar.'],
    ['Proporção de 1 metano para 1 ureia: 1,6 × 10⁶ t de metano.', '3,2 × 10⁶ t de gás natural.'],
  ],
  disc_fuvest_2023_q05: [
    ['0 antes e +1 depois.'],
    ['2 Al + 3 Ag₂S → 2 Al³⁺ + 6 Ag + 3 S²⁻.', '+0,97 V.'],
    ['Não contribui.', 'Potencial de −3,56 V: reação não espontânea.'],
  ],
  disc_fuvest_2023_q06: [
    ['Curva decrescente.'],
    ['Maior.', 'Justificativa: menos proteína consome menos Cu²⁺.'],
    ['2,5 × 10⁻⁴ mol de Cu²⁺.', '0,025 mol/L.'],
  ],
  // 2022 — Biologia (critérios nossos: a banca não publicou os dela)
  disc_fuvest_2022_b01: [
    ['Seis pontos marcados nas posições corretas.', 'Reta de tendência crescente.'],
    ['Primeira razão com dado da tabela (uso humano, população ou área protegida).', 'Segunda razão com dado da tabela.'],
    ['Não é correto.', 'Primeira evidência com uso humano ou população (ex.: Pantanal).', 'Segunda evidência com uso humano ou população (ex.: Mata Atlântica).'],
  ],
  disc_fuvest_2022_b02: [
    ['Núcleo com carioteca, organelas membranosas ou citoesqueleto.'],
    ['Animais, fungos e plantas: monofiléticos.', 'Bactérias e protistas: não monofiléticos.'],
    ['Dois pontos entre K, L e P.', 'Característica que depende da multicelularidade (tecidos, órgãos, sistemas).'],
  ],
  disc_fuvest_2022_b03: [
    ['Medida de prevenção: água tratada, higiene, saneamento ou tratamento de infectados.'],
    ['Parasitismo.', 'Justificativa: a giárdia se beneficia e o mamífero é prejudicado.'],
    ['A absorção diminui, pela menor superfície de contato.', 'Exemplo do intestino delgado e exemplo do intestino grosso.'],
  ],
  disc_fuvest_2022_b04: [
    ['Vento (anemocoria).'],
    ['Etapa com células haploides: polinização ou floração.', 'Etapa com células diploides: planta adulta, sementes ou germinação.'],
    ['Etapa ausente nas samambaias: polinização, frutificação ou sementes.', 'Significado evolutivo: independência da água, proteção ou dispersão do embrião.'],
  ],
  disc_fuvest_2022_b05: [
    ['Detergente, óleo ou matéria orgânica.'],
    ['Impacto à saúde, como doença respiratória ou cardiovascular.', 'Justificativa ligada aos poluentes do ar.'],
    ['Medida que reduz a queima de combustíveis.', 'Justificativa: os veículos são a principal fonte de CO₂ no centro.'],
  ],
  disc_fuvest_2022_b06: [
    ['Anelídeos, outro grupo de vertebrados ou cefalópodes.'],
    ['A e E: coração; C: hemocele.', 'G: capilares das brânquias; I: capilares dos tecidos.'],
    ['Insetos: traqueias levam o oxigênio direto às células.', 'Moluscos: dependem da hemolinfa, que circula devagar.'],
  ],
  // 2022 — Física
  disc_fuvest_2022_f01: [
    ['Para o interior da célula.', 'Justificativa: das cargas positivas para as negativas (maior para menor potencial).'],
    ['E = U₀/d.', '1,25 × 10⁷ V/m.'],
    ['F_e = 1,6 × 10⁻¹² N e F_g = 10⁻²⁹ N.', '1,6 × 10¹⁷.'],
  ],
  disc_fuvest_2022_f02: [
    ['T = λ/v.', '5/3 s, cerca de 1,7 s.'],
    ['Volumes deslocados iguais: A·h = (A/10)·d.', 'd = 10h.'],
    ['Transformação isotérmica: P₀·L = P·(L − h).', 'P = P₀·L/(L − h).'],
  ],
  disc_fuvest_2022_f03: [
    ['Azul.', 'Justificativa: menor comprimento de onda, maior frequência e energia.'],
    ['Leitura do laranja: cerca de 600 nm.', '5 × 10¹⁴ Hz.'],
    ['Energia do fóton: 1,5 eV.', '800 nm.'],
  ],
  disc_fuvest_2022_f04: [
    ['Para baixo.', 'Justificativa: a velocidade para baixo ainda aumenta em módulo.'],
    ['Velocidades de 3 m/s e 2 m/s.', '0,125 J.'],
    ['Teorema do impulso ou aceleração média de 6 m/s².', '0,2 N.'],
  ],
  disc_fuvest_2022_f05: [
    ['Peso para baixo e tração ao longo do fio.', 'Força elétrica horizontal, para a esquerda.'],
    ['Força elétrica igual ao peso e distância L√2.', 'q²/m = 2gL²/k.'],
    ['Deformação de 2 × 10⁻³ m.', '1 × 10⁻⁴ J.'],
  ],
  disc_fuvest_2022_f06: [
    ['Diminui.', 'Justificativa: o volume específico cai entre 1 °C e 3 °C.'],
    ['Leitura de 1,00016 a 9 °C.', 'Cerca de 11 cm.'],
    ['Massa de 7 × 10⁸ g por m².', 'Cerca de 5,9 × 10⁹ J/m².'],
  ],
  // 2022 — Química
  disc_fuvest_2022_q01: [
    ['B e D.'],
    ['Sim, estão descafeinados.', 'Perderam também os compostos de sabor e aroma.'],
    ['Maior temperatura, maior eficiência.', 'Justificativa: a solubilidade aumenta com a temperatura.'],
  ],
  disc_fuvest_2022_q02: [
    ['Reta horizontal abaixo da de T₁.'],
    ['Curva mais lenta, abaixo da curva com Ni.', 'O catalisador diminui a energia de ativação.'],
    ['CO₂ + 4 H₂ ⇌ CH₄ + 2 H₂O.', 'Pouco CO₂ na atmosfera da Terra: equilíbrio deslocado para os reagentes.'],
  ],
  disc_fuvest_2022_q03: [
    ['Enxofre central com par livre, ligado aos dois oxigênios.'],
    ['SO₃ + H₂O → H₂SO₄.', 'H₂SO₄ + CaCO₃ → CaSO₄ + H₂O + CO₂.'],
    ['3,2 × 10⁴ kg de enxofre por dia.', '5,6 × 10⁴ kg de CaO.'],
  ],
  disc_fuvest_2022_q04: [
    ['A cadeia apolar do etanol é menor.'],
    ['Primeiro álcool isômero correto.', 'Segundo álcool isômero correto.'],
    ['Éter dietílico: 34,6 °C; 1-butanol: 117 °C.', 'Justificativa: ligações de hidrogênio entre as moléculas do álcool.'],
  ],
  disc_fuvest_2022_q05: [
    ['Cátodo.', 'Justificativa: recebe elétrons e não se oxida.'],
    ['Zinco.', 'Polo negativo.'],
    ['Cerca de 4065 mol de gás e 167 mol de etano.', '5 kg.'],
  ],
  disc_fuvest_2022_q06: [
    ['Podem estar abaixo do limite de detecção.'],
    ['Não.', 'Justificativa: não há ligação dupla entre carbonos.'],
    ['0,002 g de sódio por g.', 'Não seria detectado: fica abaixo de 0,03 g por g.'],
  ],
  // Fuvest 2021 (critérios nossos: a banca não publicou os dela).
  disc_fuvest_2021_b01: [['80/50 = 1,6.'], ['Linha crescente, de 1 no início a 4 no final.'], ['Competição interespecífica.', 'B come microcrustáceos de todos os tamanhos; A, só os pequenos, raros ao sol.']],
  disc_fuvest_2021_b02: [['Diabetes ou má digestão.'], ['Autossômica recessiva.', 'Pais não afetados com filha afetada (pai não afetado exclui herança ligada ao X).'], ['GUA, GCA e UGA.', 'Proteína mais curta, com menos aminoácidos.']],
  disc_fuvest_2021_b03: [['Espécie 1.'], ['45 a 50 °C.', 'Quatro espécies crescem nesse intervalo.'], ['Espécies 1, 2 e 4.', 'Desnaturação de proteínas.']],
  disc_fuvest_2021_b04: [['Craca.'], ['Fator biótico (predação ou competição).', 'Fator abiótico (maré, salinidade, temperatura ou ondas).'], ['Ecossistemas e bioma.', 'Comunidade e populações.']],
  disc_fuvest_2021_b05: [['Dificulta a multiplicação do vírus ou estimula a defesa.'], ['Método X, que acompanha a produção de anticorpos.', 'Por volta do dia 20.'], ['O líquido dificulta a difusão dos gases entre alvéolo e capilar.', 'O pH diminui (acidose).']],
  disc_fuvest_2021_b06: [['Na artificial, o ser humano escolhe; na natural, o ambiente seleciona.'], ['Uma monocotiledônea para cada órgão: caule, flor e fruto.'], ['Durum: tetraploide (4n = 28).', 'Aestivum: hexaploide (6n = 42).']],
  disc_fuvest_2021_f01: [['Queda livre de 5h.', 't = √(10h/g).'], ['v = √(2gh).'], ['Componentes iguais a √(gh) e t = 2√(h/g).', 'D = 2h.']],
  disc_fuvest_2021_f02: [['Peso e força da pressão atmosférica, para baixo.', 'Força da pressão interna e normal, para cima.'], ['PA = P₀A + mg no limite.', 'P₀A/g ≤ m ≤ 2,5P₀A/g.'], ['Energia cinética média proporcional a T.', 'P₂/P₁ = 1,1.']],
  disc_fuvest_2021_f03: [['Leitura de cerca de 9 A em 6 V.', 'Cerca de 0,67 Ω.'], ['Ponto 2.', 'Nos pontos 1 e 3, a potência é nula.'], ['P₂ = P₁·cos 30° ≈ 0,86P₁.']],
  disc_fuvest_2021_f04: [['Diagrama 2.'], ['AO = D.', 'OB = 3D.'], ['Distâncias ao quadrado: 2D² (T) e 10D² (F).', '1/5.']],
  disc_fuvest_2021_f05: [['Comprimento de 14 cm.', 'Cerca de 0,24 Ω.'], ['Cerca de 3,8 A.'], ['Força nula em (2) e (4).', 'Em (1) e (3): cerca de 0,019 N por fio, ou 0,19 N nas 10 espiras.']],
  disc_fuvest_2021_f06: [['Peso e normal.', 'Atrito horizontal, contrário ao movimento.'], ['Desaceleração máxima de 4 m/s².', '12,5 m.'], ['Sim: 6,7 m/s² é maior que 4 m/s².']],
  disc_fuvest_2021_q01: [['Semana 4.'], ['Não: continuam radioativos.', 'Meia-vida muito longa.'], ['Retirar 1.800 mg de ²³⁴U por tonelada.', '1.500 kg.']],
  disc_fuvest_2021_q02: [['PH₃ + 2 O₂ → H₃PO₄.'], ['Anaeróbios.', 'A fosfina reage com o O₂; só se acumula onde ele falta.'], ['Energia de ativação menor na fosfina.', 'O calor liberado supera a energia de ativação do metano.']],
  disc_fuvest_2021_q03: [['Misturas sem O₂: 2 e 3.'], ['Estruturas de Lewis de N₂ e O₂.', 'Ligação tripla mais forte que a dupla.'], ['2.000 mol de N₂.', '50.000 L.']],
  disc_fuvest_2021_q04: [['Camada que isola o ferro da água e do oxigênio.'], ['Fe³⁺ + e⁻ → Fe²⁺.', '0,8 V.'], ['(I) FeO₄²⁻ e (II) Fe(OH)₂.', 'Maior potencial, maior Nox do ferro.']],
  disc_fuvest_2021_q05: [['Ácido acrílico: CH₂=CH–COOH.'], ['Menos eficiente, por causa dos sais da urina.'], ['Íon-dipolo.', 'O sal reduz a entrada de água por osmose ou a repulsão entre os grupos COO⁻.']],
  disc_fuvest_2021_q06: [['Acelera a reação ou elimina o CO₂ dissolvido.'], ['Não: o SiO₂, óxido ácido, não reage com HCl.'], ['0,025 mol de HCl reagiu.', '25%.']],
  // Fuvest 2020 (critérios nossos: a banca não publicou os dela).
  disc_fuvest_2020_b01: [['Intestino delgado.'], ['Região regulatória.', 'Autossômica dominante.'], ['Retirar os íntrons ou usar promotor bacteriano.', 'Justificativa: bactérias não fazem splicing ou não reconhecem o promotor.']],
  disc_fuvest_2020_b02: [['Lobo-guará ou jararaca-pintada.', 'Níveis tróficos corretos.'], ['Capim, gafanhoto, rã, jararaca e lobo-guará.', 'Pirâmide com base larga e topo estreito.'], ['Mais gafanhotos e mais alimento: o lobo-guará tende a aumentar.', 'Competição interespecífica.']],
  disc_fuvest_2020_b03: [['Amônia, ureia, ácido úrico.'], ['Peixe de água doce: amônia.', 'Ser humano: ureia.'], ['Osmolaridade, ADH e reabsorção diminuem.', 'Volume de urina aumenta.']],
  disc_fuvest_2020_b04: [['Entre 12 e 14 horas.'], ['Estresse hídrico: III.', 'Maior fotossíntese: II.'], ['Planta A.', 'Intensidade entre 2 e 3.']],
  disc_fuvest_2020_b05: [['Liquens, cianobactérias ou musgos.'], ['Curva crescente que se estabiliza.', 'Clímax no trecho estável.'], ['Substituição por plantas maiores e, depois, clímax.', 'Fase 3.']],
  disc_fuvest_2020_b06: [['Março.'], ['Consumo de animais que acumulam as toxinas.', 'Evitar frutos do mar da região no período.'], ['Chuva e esgoto trouxeram nutrientes.', 'Queda dos nutrientes com menos chuva e esgoto.']],
  disc_fuvest_2020_f01: [['Vetor vertical para baixo.'], ['2 Hz.', '2,5 m.'], ['2 Hz.', '2 m.']],
  disc_fuvest_2020_f02: [['Expansão, com justificativa pela queda da energia interna.'], ['W = −ΔU.', 'RT₁.'], ['P proporcional a T^(5/2).', '√3/27, cerca de 0,064.']],
  disc_fuvest_2020_f03: [['Duas meias-vidas.', '1/4.'], ['E = mc² por fóton.', '8,1 × 10⁻¹⁴ J.'], ['2 × 10⁵ elétrons.', '3,2 × 10⁻¹⁴ C.']],
  disc_fuvest_2020_f04: [['Trajetória 1.'], ['a = 10⁵ m/s² e t = 10⁻⁴ s.', 'x = 1 cm.'], ['Entrando na página.', '10⁴ T.']],
  disc_fuvest_2020_f05: [['20,5.'], ['Raio da órbita 2R_L.', 'v = √(GM_L/(2R_L)).'], ['E = −GMm/(2r).', '−GM_L·m_S/(12R_L).']],
  disc_fuvest_2020_f06: [['Peso da tábua e força da equilibrista, para baixo.', 'Duas normais, para cima, nas colunas.'], ['Mg(d − D/2) − mgD/2.'], ['Normal nula na coluna distante.', '2,0 m.']],
  disc_fuvest_2020_q01: [['CO₂ da atmosfera dissolvido.'], ['Mar: 3; chuva: 1; rio: 2.'], ['Menor.', 'Longe do mar, há menos sal no ar.']],
  disc_fuvest_2020_q02: [['Favorece (íon comum).'], ['Água fria.', 'PbI₂ menos solúvel e KNO₃ ainda solúvel.'], ['2 × 10⁻³ mol/L.', '3,2 × 10⁻⁸.']],
  disc_fuvest_2020_q03: [['R₁–CH₂–CO–R₂.'], ['Espécie II.', 'Desenhos dos isômeros cis e trans.'], ['(III) faz ligações de hidrogênio com a água.', '(I) e (II) são apolares.']],
  disc_fuvest_2020_q04: [['CoO₂ + Li → LiCoO₂.'], ['Lítio metálico.', 'Menor potencial de redução.'], ['Massa molar da petalita, cerca de 307 g/mol.', 'Massa de X próxima de 7 g/mol.']],
  disc_fuvest_2020_q05: [['Estrutura com C=O, duas ligações C–N e pares livres.'], ['40 g de ureia.', '0,125 L.'], ['4NH₃ + 6NO → 5N₂ + 6H₂O.', 'Menor (metade).']],
  disc_fuvest_2020_q06: [['Região entre as linhas do Ti⁴⁺ e do Cr³⁺.'], ['n = 3.', 'Inclinação igual a −n.'], ['Ca(OH)₂.', 'Precipita em pH maior para a mesma concentração.']],
  // Fuvest 2019 (critérios nossos: a banca não publicou os dela).
  disc_fuvest_2019_b01: [['Ovário forma o fruto.'], ['Espécie B.', 'Anteras acima e perto do estigma.'], ['Beija-flor, mariposa ou borboleta.', 'Bico, língua ou espirotromba longos.']],
  disc_fuvest_2019_b02: [['L4.'], ['L2.', 'Mais calor e luz com a mesma chuva.'], ['L3 com maior diversidade.', 'L3 com cadeias mais complexas, pela maior produtividade.']],
  disc_fuvest_2019_b03: [['Um aminoácido pode ter mais de um códon.'], ['Trp – Ser – Pro – Ser – Leu – Asn – Ala.', 'UGG-AGU-CAU-CAC-UUA-AUG-CA.'], ['Trecho de DNA correto.', 'Perda de G (C na outra fita) na terceira trinca.']],
  disc_fuvest_2019_b04: [['Simetria radial.'], ['Rede nervosa difusa.', 'Propagação em todas as direções.'], ['Região anterior (cabeça).', 'A cabeça encontra primeiro o ambiente no deslocamento.']],
  disc_fuvest_2019_b05: [['Respiração marinha ou CO₂ dissolvido da atmosfera.'], ['Primeira fonte de metano.', 'Segunda fonte.'], ['Quimiossíntese.', 'Produtores.']],
  disc_fuvest_2019_b06: [['AAbb e Aabb.'], ['1 : 1 : 1 : 1 nos genótipos.', '1 roxa : 1 rósea : 2 brancas.'], ['9 roxas : 3 róseas : 4 brancas.']],
  disc_fuvest_2019_f01: [['E = V/d.'], ['T = (mg + qV/d)/cos θ.', 'F = (mg + qV/d)·tg θ.'], ['Raio L·sen θ.', 'ω = √[(g + qV/(md))/(L·cos θ)].']],
  disc_fuvest_2019_f02: [['1,1 × 10⁴ kg/s.'], ['Empuxo de 3,3 × 10⁷ N.', 'Resultante de 2,3 × 10⁷ N.'], ['a ≈ 23 m/s².', 'v = 1.500 m/s.']],
  disc_fuvest_2019_f03: [['8.000 W.'], ['Leitura do pico, perto de 1.040 W/m².', 'Área próxima de 19 m².'], ['Total de 80 kWh.', 'Cerca de 27 kWh.']],
  disc_fuvest_2019_f04: [['0,6 J.'], ['v_A = 3 m/s.', 'v_B = 3√5 m/s.'], ['Energia da mola igual a 9,6 J.', '480 N/m.']],
  disc_fuvest_2019_f05: [['100 Ω.'], ['i = 1,2 A.', 'i₄ = 0,3 A.'], ['P = 144 W.', 'P₃ = 72 W.']],
  disc_fuvest_2019_f06: [['2 cm.'], ['y₁ próximo de 7,5 cm.', 'b próximo de 4 cm.'], ['λ dobra, com velocidade constante.', '2,5 Hz.']],
  disc_fuvest_2019_q01: [['81 g de água.', 'Cerca de 22%.'], ['3,0 × 10⁻²³ cm³.', '4,0 × 10²⁴ moléculas.'], ['Orientação 1: 60 pm.', 'Orientação 2: 150 pm.']],
  disc_fuvest_2019_q02: [['Fósforo preto.'], ['Proporção 2.016 g : 372 g.', '4.032.000 t.'], ['Branco: forças intermoleculares.', 'Vermelho e preto: ligações covalentes.']],
  disc_fuvest_2019_q03: [['Três ligações N–Cl e pares isolados corretos.'], ['2 NCl₃ → N₂ + 3 Cl₂.', 'Zero no N₂ e valor coerente no NCl₃.'], ['ΔH = −460 kJ (−230 kJ por mol de NCl₃).', 'Exotérmica.']],
  disc_fuvest_2019_q04: [['Superior.'], ['Protonação do O⁻, formando OH.', 'Mais solúvel em diclorometano: fase inferior vermelha.'], ['Superior azul e inferior incolor.', 'A base refaz a forma iônica.']],
  disc_fuvest_2019_q05: [['[C⁸¹Br³⁷ClF₂]⁺.'], ['⁷⁹Br com ³⁷Cl.', '⁸¹Br com ³⁵Cl.'], ['Linhas em 164, 166 e 168.', 'Intensidades 3, 4 e 1.']],
  disc_fuvest_2019_q06: [['A reação libera H⁺ e o pH cai.'], ['Éter etílico e sec-butílico.', 'AgCl.'], ['sec-butila > metila > terc-butila.', 'Justificativa pela cor e pelo precipitado.']],
};

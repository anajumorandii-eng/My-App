// Critérios das provas da Fuvest que entraram completas (Português,
// Matemática, Geografia e História com 6 questões cada no 2º dia). Ficam fora
// de fuvestExpectedChecks porque o teste daquele arquivo exige só as 22 do
// caderno de Direito. Sem respostas publicadas pela banca, os critérios são
// nossos.
export const fuvestGeralExpectedChecks: Record<string, string[][]> = {
  disc_fuvest_2022_p01: [
    ['A ausência do tubarão indica extinção ou desequilíbrio causado pela exploração.', 'Contraste com o cocar, feito sem matar animais.'],
    ['Adjunto adverbial de causa (motivo).', 'Explica a demora como escolha de respeito à natureza.'],
  ],
  disc_fuvest_2022_p02: [
    ['Sentido próprio: perdeu de fato a vontade de comer.', 'Reforça o efeito do mau atendimento.'],
    ['Troca de "comensais" por clientes, fregueses ou convivas.', 'Troca de "brigada" por equipe do restaurante.'],
  ],
  disc_fuvest_2022_p03: [
    ['Carnaval, festa e fantasia contra cotidiano e sofrimento.', 'Dois versos, um de cada universo.'],
    ['Oração em que "os dias" raiam (que raiavam sem sol).', 'Oração em que "o sol" não raia (sem que o sol raiasse).'],
  ],
  disc_fuvest_2022_p04: [
    ['Metáfora ou hipérbole, em "cada esquina é um Vietnã ou Iraque".', 'Efeito: a cidade como zona de guerra, sem lugar seguro.'],
    ['Cidade popular, do cotidiano.', 'Mistura e diversidade, sem oposições rígidas.'],
  ],
  disc_fuvest_2022_p05: [
    ['"Gostaria": desejo ou hipótese, imagem idealizada.', '"Acho": suposição, imagem piorada pela insegurança.'],
    ['Livre e leve, acima do julgamento alheio.', 'Referência ao poema de Mário Quintana.'],
  ],
  disc_fuvest_2022_p06: [
    ['Nos dois casos, alguém impõe uma verdade única.', 'Eliminação do diferente: pôr fogo em templos.'],
    ['Não.', 'Primeiro caso, figurado (claro, honesto); segundo, próprio (límpido).'],
  ],
  disc_fuvest_2022_p07: [
    ['Clichê estrangeiro do lar confortável.', 'Crítica à felicidade acomodada da burguesia.'],
    ['"Bruto romance": vida complexa e dura.', '"Folhetim": versão sentimental e ilusória, vivida pela burguesia.'],
  ],
  disc_fuvest_2022_p08: [
    ['Luís da Silva, narrador, defende decência e honradez.', 'Tensão: esses valores se chocam com o mundo do dinheiro e da aparência.'],
    ['Rico, retórico vazio, sedutor sem escrúpulos.', 'Oposto à decência e ao sacrifício elogiados por Braga.'],
  ],
  disc_fuvest_2022_p09: [
    ['Identifica-se com as crianças abandonadas no mato pelos pais.', 'Medo da ameaça do próprio pai.'],
    ['Sim, é estória: ficção poética, não registro da História.', 'Exemplo da obra, como o episódio dos óculos ou as estórias de Miguilim.'],
  ],
  disc_fuvest_2022_p10: [
    ['Farida.', 'Justificativa: nasceu gêmea, sinal de desgraça para a comunidade.'],
    ['Colono português que se diria civilizado.', 'Conduta violenta e corrupta: exploração e abuso de Farida.'],
  ],
  disc_fuvest_2022_m01: [
    ['17.'],
    ['Retorno passo a passo: t₃ = 20 ou 3.', '12, 13 e 80.'],
    ['Ciclo 4, 2, 1 a partir do 9º termo.', '4.'],
  ],
  disc_fuvest_2022_m02: [
    ['[0, 2] e [5, 9].'],
    ['9/4 e 4.', '11/2.'],
    ['x²(9 − x) para 0 < x ≤ 2 e 4(9 − x) para 2 < x ≤ 5.', '(x + 3)(9 − x)/2 para 5 < x < 9.'],
  ],
  disc_fuvest_mat_2022: [
    ['Os seis pontos: (7, 9), (9, 7), (8, 8), (8, 9), (9, 8), (9, 9).'],
    ['19 pontos favoráveis em 49.', '19/49.'],
    ['80 pares a distância √13, em 1176.', '10/147.'],
  ],
  disc_fuvest_2022_m04: [
    ['Lados de 1/3 e de √2/3.', '4(1 + √2)/3.'],
    ['Volume de P: √2/6.', 'Volumes retirados: √2/81 e √2/162.', '4√2/27.'],
    ['Coordenadas ou triângulo com A₁ e E₂.', '√6/3.'],
  ],
  disc_fuvest_2022_m05: [
    ['(0, 1).'],
    ['(0, 1), (√3, 4) e (−√3, 4).'],
    ['x²[a²x² + (1 − 4a)] = 0.', 'a > 1/4.'],
  ],
  disc_fuvest_2022_m06: [
    ['101.'],
    ['Soma de 201 − 2k, de k = 0 a 100.', '10.201.'],
    ['Soma de (j + 1)(21 − 2j), de j = 0 a 10.', '506.'],
  ],
  disc_fuvest_2022_g01: [
    ['Capacidade de absorver distúrbios e se recuperar.'],
    ['A erosão diminuiu, com o terraceamento.', 'Erosão: desgaste, transporte e deposição de partículas do solo.', 'Outra prática: plantio direto, rotação de culturas ou agrofloresta.'],
  ],
  disc_fuvest_2022_g02: [
    ['Água disponível insuficiente para a demanda.'],
    ['Primeiro impacto econômico (energia, safra ou hidrovia).', 'Segundo impacto econômico.'],
    ['Primeira medida explicada.', 'Segunda medida explicada.'],
  ],
  disc_fuvest_2022_g03: [
    ['Brasil: maioria renovável, com hidrelétricas; China: maioria não renovável, com carvão.'],
    ['Primeira razão (dependência da chuva ou uso de termelétricas).', 'Segunda razão (investimento, demanda ou limites ambientais).'],
    ['Seca e queda da geração hidrelétrica, com termelétricas acionadas.', 'Aumento da demanda por energia.'],
  ],
  disc_fuvest_2022_g04: [
    ['Falha normal.'],
    ['Cavidades abertas pela retirada do sal.', 'Perda de sustentação e movimentação das falhas.'],
    ['Consequência urbana: remoção de moradores ou perda de serviços.', 'Explicação do efeito sobre a cidade.'],
  ],
  disc_fuvest_2022_g05: [
    ['Mapa B.', 'Justificativa: Pacífico mais frio, costa seca e Nordeste chuvoso.'],
    ['Degradação de terras em clima seco, por causas naturais e humanas.', 'Caatinga: adaptada à seca.'],
    ['Alteração climática: redução das chuvas.', 'Consequência: falta de água, solo degradado, perdas na lavoura.'],
  ],
  disc_fuvest_2022_g06: [
    ['União Soviética ou Reino Unido.'],
    ['Primeira causa (relevo e guerrilha ou divisão étnica).', 'Segunda causa.'],
    ['Primeiro país e seu interesse.', 'Segundo país e seu interesse.'],
  ],
  disc_fuvest_2022_h01: [
    ['Catolicismo militante, Contrarreforma ou Inquisição.'],
    ['Sociedade estamental.', 'Explicação: privilégios do clero e da nobreza.'],
    ['Evangelização como missão.', 'A religião legitimou a conquista e a exploração.'],
  ],
  disc_fuvest_2022_h02: [
    ['Vida, liberdade ou busca da felicidade.'],
    ['"Busca da felicidade" ocupa o lugar de "propriedade" na fórmula habitual.', 'Comparação implícita entre as duas.'],
    ['Sim.', 'Justificativa: direitos naturais, consentimento dos governados ou direito de rebelião.'],
  ],
  disc_fuvest_2022_h03: [
    ['Venda de remédio contra o amarelão.'],
    ['Personagem de Monteiro Lobato.', 'Trabalhador rural pobre, caboclo.'],
    ['Personagem conhecido, com quem o público se identifica.', 'Associa a "preguiça" à doença, que o remédio cura.'],
  ],
  disc_fuvest_2022_h04: [
    ['Referência ao Quilombo dos Palmares, símbolo de resistência.'],
    ['Redemocratização e Constituição de 1988.', 'Centenário da Abolição ou ação do movimento negro.'],
    ['Primeira política pública.', 'Segunda política pública.'],
  ],
  disc_fuvest_2022_h05: [
    ['Integração do território, comunicação ou controle das fronteiras.'],
    ['Desconhecido para o litoral e o Estado, com pouca presença do governo.', 'Região já habitada por povos indígenas.'],
    ['Contato pacífico e proteção (SPI).', 'Limite: tutela e integração à sociedade nacional.'],
  ],
  disc_fuvest_2022_h06: [
    ['Revolução Praieira.'],
    ['Primeira reivindicação explicada.', 'Segunda reivindicação explicada.'],
    ['Ideias liberais.', 'Reivindicações sociais ou participação popular.'],
  ],
  // Fuvest 2021
  disc_fuvest_2021_p01: [['Nos dois casos, uma informação importante fica escondida em letras miúdas.'], ['Criança usa um truque da publicidade numa carta ao Papai Noel.', 'Crítica à propaganda enganosa.']],
  disc_fuvest_2021_p02: [['Cruzamento de "Mariana" e "lama".', 'Semelhança sonora entre "-ana" e "-ama".'], ['Evitar o uniforme da escola de Bento Rodrigues.', 'Esconder a origem para fugir do preconceito.']],
  disc_fuvest_2021_p03: [['A luz do celular lembra a fumaça do cigarro.', 'Ideia de vício que domina a pessoa.'], ['Expectativa de recompensa e repetição do gesto.', 'Recursos dos cassinos usados de propósito.']],
  disc_fuvest_2021_p04: [['Primeira característica, com exemplo do texto.', 'Segunda característica, com exemplo do texto.'], ['Tamanho muito pequeno.', 'Tom didático, de proximidade com o leitor.']],
  disc_fuvest_2021_p05: [['Troca de "pretensamente" (supostamente).', 'Troca de "ditas" (consideradas, tidas como).'], ['"É fogo!": queimada e dificuldade.', '"Produzir incêndios": queimadas e destruição ou crise.']],
  disc_fuvest_2021_p06: [['Nem todos têm condições de estudar em casa.', 'Crítica à desigualdade social.'], ['Introduz um caso que ilustra a dificuldade dos alunos.']],
  disc_fuvest_2021_p07: [['Linguagem pomposa: latim, imagens religiosas, perguntas retóricas.', 'A forma encobre a disputa por interesses.'], ['"Ao vencedor, as batatas."', 'Rubião passa de vencedor (herança) a vencido (ruína e loucura).']],
  disc_fuvest_2021_p08: [['Alimento não material, do espírito.', 'Justificativa com o poema.'], ['Poema: refeição interior, poética.', 'Crônica: convivência concreta, acima da política.']],
  disc_fuvest_2021_p09: [['"Dito morto ... no Dito vivo" / "Dito vivo ... no Dito morto".', 'Inversão da ordem dos termos opostos.'], ['Perda do irmão que o guiava.', 'Busca de sentido e amadurecimento.']],
  disc_fuvest_2021_p10: [['Narrador-jornalista que investiga a morte de Buell Quain.', 'Contexto posterior ao 11 de setembro de 2001.'], ['O filho do fotógrafo (Schlomo Parsons).', 'Segredo sobre a relação do fotógrafo com Quain e o suicídio.']],
  disc_fuvest_2021_m01: [['600 m².'], ['Bases de 60 m e 65 m.', '2.500 m².'], ['7,5%.']],
  disc_fuvest_2021_m02: [['2x + 5y − 1 = 0.'], ['(x − 3)² + (y − 1)² = 4.'], ['P = (3 − √3; 0).', 'y = −√3x + 3√3 − 3.']],
  disc_fuvest_2021_m03: [['p = 4/5 e q = 6/5.'], ['q = 6/5 e p qualquer.'], ['q = 3p/2.', 'p ≠ 4/5.']],
  disc_fuvest_2021_m04: [['10.626.'], ['Quatro grupos contaminados: 3.840 casos.', '640/1.771.'], ['1.026 casos (um ou dois grupos).', '171/1.771.']],
  disc_fuvest_2021_m05: [['14/5.'], ['Lados ℓ, √2ℓ e √5ℓ.', '(1 + √2 + √5)/√5.'], ['Arco 4πr/3, corda √3r e diâmetro 2r.', '2π/3 + √3/2.']],
  disc_fuvest_2021_m06: [['Valor 2.'], ['Período 2.', 'Amplitude 4.'], ['p = 1/2 e q = 5/2.', 'r = π/2 e s = 3π/4 (ou equivalente).']],
  disc_fuvest_2021_g01: [['Rotas comerciais antigas entre a China e o Ocidente.'], ['Objetivo econômico citado.', 'Explicação do objetivo.'], ['Impacto econômico negativo (dívida ou dependência).', 'Impacto social positivo (mobilidade, serviços ou emprego).']],
  disc_fuvest_2021_g02: [['A oeste.'], ['A altura do mapa representa a renda média.', 'Vermelho: menor renda; azul: maior.'], ['Primeiro problema de infraestrutura.', 'Segundo problema.']],
  disc_fuvest_2021_g03: [['O pico perto de 65 milhões de anos.'], ['Primeira condição (asteroide, vulcanismo ou clima).', 'Segunda condição.'], ['Evidência na superfície.', 'Evidência na atmosfera.']],
  disc_fuvest_2021_g04: [['O vento.'], ['Aspecto positivo: renovável, sem emissão na geração.', 'Aspecto negativo: aves, morcegos ou vegetação.'], ['Impacto social positivo.', 'Impacto social negativo.']],
  disc_fuvest_2021_g05: [['Ecótono.'], ['A classificação define quanto deve ser preservado.', 'Exemplo coerente, como a reserva legal.'], ['Antes: radar em avião e fotos aéreas.', 'Hoje: satélites e SIG.']],
  disc_fuvest_2021_g06: [['Neomalthusiana.'], ['Primeiro argumento contrário.', 'Segundo argumento contrário.'], ['Controle da natalidade.', 'Explicação da política.']],
  disc_fuvest_2021_h01: [['Um pensador iluminista.'], ['Primeiro elemento crítico.', 'Segundo elemento crítico.'], ['Medida libertadora do período.', 'Medida reformadora do período.']],
  disc_fuvest_2021_h02: [['Terras devolutas adquiridas só por compra.'], ['Grandes proprietários e cafeicultores.'], ['Trabalhadores livres sem acesso à terra.', 'Estímulo à imigração e ao trabalho livre.']],
  disc_fuvest_2021_h03: [['UDN.'], ['Primeira diferença (regime ditatorial ou eleito).', 'Segunda diferença (desfecho).'], ['Medida econômico-social caracterizada.', 'Relação com as crises.']],
  disc_fuvest_2021_h04: [['Unidade política do império.'], ['Primeiro exemplo de herança pagã.', 'Segundo exemplo.'], ['Imperador com autoridade religiosa.', 'Interferência na Igreja.']],
  disc_fuvest_2021_h05: [['Viagem vista como missão cristã.'], ['Disputa entre Estados pelo comércio com o Oriente.'], ['Primeiro momento de memória.', 'Segundo momento.']],
  disc_fuvest_2021_h06: [['Concorrência do açúcar antilhano.'], ['Outros produtos exportados.'], ['Esgotamento das minas.', 'O açúcar manteve ou recuperou espaço.']],
};

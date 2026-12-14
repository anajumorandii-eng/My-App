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
  // 2023 — 1º dia, Português
  disc_fuvest_2023_p01: [
    ['Raízes profundas (formadas no passado) sustentam a árvore no futuro.', 'Texto e imagem convergem no apelo a preservar.'],
    ['"Suas" se refere às raízes da árvore e às do leitor.', 'Preservar a natureza é preservar o ser humano.'],
  ],
  disc_fuvest_2023_p02: [
    ['O artista designa o que é arte e precisa convencer os outros.', 'A ironia: o "gênio" depende de um trabalho contínuo, como um ofício.'],
    ['"Não apenas... mas também".', 'Adição de dois requisitos (autoconfiança e convicção dos outros).'],
  ],
  disc_fuvest_2023_p03: [
    ['Metáfora do depósito: o professor deposita o saber no aluno.', 'Crítica à educação transmissiva e autoritária.'],
    ['Repetição (anáfora) que nega as práticas do educador bancário.', 'Ênfase na superação dessas práticas.'],
  ],
  disc_fuvest_2023_p04: [
    ['Espera-se um gráfico; a charge mostra pessoas (rico no dinheiro, pobre no papelão).', 'A desigualdade apresentada como concreta, não como número.'],
    ['"Frágil" no papelão passa a designar o homem pobre.', 'Contraste com o cuidado/proteção do texto 2.'],
  ],
  disc_fuvest_2023_p05: [
    ['Dois versos transcritos que indicam possibilidade de mudança.'],
    ['Duas antíteses identificadas (sadias × adoecem, feliz × dor, querer × sentir...).', 'Explicação: as oposições apontam para a transformação possível.'],
  ],
  disc_fuvest_2023_p06: [
    ['"Jogo de dominó": encadeamento entre biografado, autor, instituição e nação.'],
    ['Os dois são adjuntos adverbiais de tempo.', 'Vírgulas por estarem intercalados/deslocados.'],
  ],
  disc_fuvest_2023_p07: [
    ['Clemência / bondade divina.', 'Justificativa com o texto (mais pecado, mais empenho em perdoar; um só gemido basta).'],
    ['Premissas: a ovelha recuperada deu glória a Deus; o eu lírico é a ovelha desgarrada.', 'Conclusão: Deus deve perdoá-lo para não perder a glória.'],
  ],
  disc_fuvest_2023_p08: [
    ['Ambição (ouro, derrama), injustiça (julgamento e execução exemplar), covardia (medo das testemunhas).'],
    ['A voz projeta as consequências da violência sobre as gerações seguintes.', 'Recusa da barbárie, ponto de vista dos justos.'],
  ],
  disc_fuvest_2023_p09: [
    ['Verbo e adjetivo de utilidade/trabalho (servia, útil), não de valor moral.'],
    ['Frase sobre não enxergar ("Não estava vendo").', 'Final: diagnóstico de miopia e os óculos que revelam o mundo.'],
  ],
  disc_fuvest_2023_p10: [
    ['Sim: Drummond resiste ao nacionalismo de Mário.', 'O título de Gonçalves Dias soaria irônico; "Alguma poesia" marca a reserva.'],
    ['Gonçalves Dias: saudade romântica e idealização da pátria.', 'Drummond: ironia, a pátria lembrada vagamente, paródia.'],
  ],
  // 2023 — 2º dia, Geografia
  disc_fuvest_2023_g01: [
    ['Uma fonte (pneus, roupas sintéticas, embalagens, cosméticos, redes de pesca).'],
    ['Ambientes aquáticos (rios, oceanos, praias, fundo marinho).', 'Explicação: descarte, transporte pela água e fragmentação sem decomposição.'],
    ['Duas estratégias da população (reduzir, reutilizar/reciclar, trocar materiais, fibras naturais).'],
  ],
  disc_fuvest_2023_g02: [
    ['Acesso regular a alimentos suficientes e de qualidade, sem comprometer outras necessidades.'],
    ['Duas medidas explicadas (renda, agricultura familiar, merenda, cesta básica, emprego).'],
    ['Alta até 2013 e queda depois, com dados.', 'Uma causa (crise e desemprego, corte de programas, inflação, pandemia).'],
  ],
  disc_fuvest_2023_g03: [
    ['Monções.'],
    ['Outra causa explicada (degelo do Himalaia, chuvas extremas pelo aquecimento, ocupação das várzeas).'],
    ['Planície fluvial plana com meandros, área naturalmente inundável.'],
  ],
  disc_fuvest_2023_g04: [
    ['Grandes Navegações / mercantilismo (século XVI).'],
    ['Exagero das áreas nas altas latitudes.', 'Explicação: projeção cilíndrica conforme.'],
    ['Outra projeção (Peters, Robinson, cônica, azimutal) com sua distorção.'],
  ],
  // 2023 — 2º dia, História
  disc_fuvest_2023_h01: [
    ['Uruguai como Província Cisplatina do Brasil.', 'Os 33 orientais iniciam a luta (Guerra da Cisplatina) pela independência.'],
    ['Um elemento de pompa em Pedro Américo.', 'Um de despojamento em Blanes.'],
    ['Pedro Américo: hierarquia, monarquia.', 'Blanes: horizontalidade, república.'],
  ],
  disc_fuvest_2023_h02: [
    ['Um tema (exploração operária, luta de classes, consciência de classe).'],
    ['Dois elementos (tomada de consciência, organização, sindicatos, socialismo, greves).'],
    ['Duas razões (promessa de igualdade não cumprida, contradição liberal, precedente de revolta).'],
  ],
  disc_fuvest_2023_h03: [
    ['O rei em plano superior, reverenciado.'],
    ['Dois símbolos (coroa, cetro, trono, castelo).'],
    ['Europeus em posição de deferência.', 'Relação de negociação/entendimento (aperto de mão).'],
  ],
  disc_fuvest_2023_h04: [
    ['Um artista ou canção tropicalista.'],
    ['Duas características (mistura pop e brasileiro, antropofagia, alegoria, guitarra, performance).'],
    ['Diferença em relação à canção de protesto.', 'Diferença em relação à Jovem Guarda.'],
  ],
  // 2023 — 2º dia, Matemática
  disc_fuvest_2023_m01: [
    ['f_A(x) = 4x + 30.'],
    ['Comparação nos dois trechos de B.', '15 < x < 45.'],
    ['Equação nos dois casos.', 'B com 10 kg (A 190) ou B com 50 kg (A 150).'],
  ],
  disc_fuvest_2023_m02: [
    ['a = 1, b = 0, c = 0.'],
    ['Área = (4 + c)^(3/2)/2.', 'c = 12.'],
    ['Raiz de f em [−1, 1] por f(−1) ≥ 0 ou f(1) ≥ 0.', 'b ≤ −5 ou b ≥ 5.'],
  ],
  disc_fuvest_2023_m03: [
    ['4⁴ = 256.'],
    ['Casos por número de pares trocados: 1 + 15 + 45 + 15.', '76.'],
    ['265 sem ponto fixo de 720.', '455/720 = 91/144.'],
  ],
  disc_fuvest_2023_m04: [
    ['P = (8, 0) por cos 60°.', 'Raio de C = 6.'],
    ['rₙ + rₙ₊₁ = 2rₙ − 2rₙ₊₁.', 'Razão 1/3.'],
    ['Soma das áreas em PG: 18π.', 'Área sombreada 18π.'],
  ],
  // 2024 — 1º dia, Português
  disc_fuvest_2024_p01: [
    ['Incômodo e ironia com o anglicismo ("rooftop") no Museu da Língua Portuguesa.', 'Defesa do português como língua oficial e patrimônio.'],
    ['Dois registros informais (né, meu, pra, tão).', 'Efeito: tom de conversa, interação, reforço da crítica.'],
  ],
  disc_fuvest_2024_p02: [
    ['"Olhos de ver": olhar crítico, que interpreta e busca significação.', 'Ligação com o filtro contra desinformação e manipulação.'],
    ['Três sinônimos na ordem (rápidas; descrentes; repletas/impregnadas).'],
  ],
  disc_fuvest_2024_p03: [
    ['Sufixação (-idade) e prefixação (sub-).', 'Humanidade como casta; sub-humanidade como os excluídos.'],
    ['"Estávamos sendo lembrados de que éramos tão vulneráveis que, se cortassem nosso ar por alguns minutos, a gente morreria."'],
  ],
  disc_fuvest_2024_p04: [
    ['Michaelis: "traveco" como sinônimo; Glossário: termo ofensivo.', 'Os sentidos se afastam.'],
    ['Substantivo feminino.', 'Definição como identidade de gênero, sem sinônimos pejorativos.'],
  ],
  disc_fuvest_2024_p05: [
    ['"Ainda": permanência com expectativa de mudança (devolução).', 'Reescrita com "até o momento" ou "até agora".'],
    ['O manto como artefato sagrado e ancestral, não peça de coleção.'],
  ],
  disc_fuvest_2024_p06: [
    ['Violência policial e execução sem processo.', 'O mesmo agente acusa, julga, condena e mata, contra o Estado de Direito.'],
    ['"Execução" como cumprimento de sentença e como assassinato.'],
  ],
  disc_fuvest_2024_p07: [
    ['Drummond: destino de exclusão, ser deslocado.', 'Caetano: ordem de inclusão no consumo das telas; paradoxo da virtude no vício.'],
    ['Azul de Drummond: serenidade natural perdida.', 'Azul de Caetano: artificial e excessivo, das telas.'],
  ],
  disc_fuvest_2024_p08: [
    ['Rubião ingênuo, dominado pelas circunstâncias.', 'Explorado (Palha, Sofia), perde a fortuna e a razão.'],
    ['Risível: louco que se julga Napoleão III, cópia da cópia.', 'Sério/trágico: ruína e morte na miséria.'],
  ],
  disc_fuvest_2024_p09: [
    ['Disfarce pastoril (Dirceu, pastora).', 'Referências greco-latinas e iluministas.'],
    ['O pastor ideal virou "mísero coitado".', 'A razão vencida pela Fortuna, contra a ordem árcade.'],
  ],
  disc_fuvest_2024_p10: [
    ['O amor desejado e perigoso nas duas obras.', 'Tratamento distanciado, de advertência.'],
    ['Amor personificado (Cupido).', 'Contradição: belo e inocente, mas traidor e armado.'],
  ],
  // 2024 — 2º dia, Geografia
  disc_fuvest_2024_g01: [
    ['Comunidades quilombolas.'],
    ['Dois fatores (escravidão no açúcar nordestino, quilombos como Palmares, porto de Salvador).'],
    ['Um fator explicado (agronegócio e especulação, demora na titulação, sobreposição com outras áreas).'],
  ],
  disc_fuvest_2024_g02: [
    ['Grupo de emergentes Brasil, Rússia, Índia, China e África do Sul, de cooperação (não bloco comercial).'],
    ['Duas vantagens (mercado consumidor, petróleo e capital, peso econômico, comércio em moedas locais).'],
    ['Uma mudança explicada (multipolaridade, Sul Global, influência no Oriente Médio, menos dólar).'],
  ],
  disc_fuvest_2024_g03: [
    ['Quaternário.'],
    ['Duas causas (máquina a vapor, combustíveis fósseis, emissões, transformação da paisagem).'],
    ['Uma medida explicada (metas de emissão, renováveis, conservação, legislação, educação ambiental).'],
  ],
  disc_fuvest_2024_g04: [
    ['Percentual médio de crescimento ao ano, composto.'],
    ['Duas causas (queda da mortalidade com natalidade alta, imigração, expectativa de vida).'],
    ['Uma consequência explicada (envelhecimento, previdência e saúde, menos população ativa).'],
  ],
  // 2024 — 2º dia, História
  disc_fuvest_2024_h01: [
    ['Função residencial (moradia real ou principesca).'],
    ['Dois elementos militares (muralhas e torres, fosso, arqueiros e cavaleiros).'],
    ['Poder fragmentado entre senhores feudais.', 'O castelo como base do poder local e da defesa, na suserania e vassalagem.'],
  ],
  disc_fuvest_2024_h02: [
    ['Atônito, passivo, sem participar.'],
    ['Proclamação feita por militares.', 'Povo como espectador, sem participação.'],
    ['Um evento de 1889–1909 caracterizado (Canudos, Revolta da Vacina, Revolta da Armada).'],
  ],
  disc_fuvest_2024_h03: [
    ['Pompeia: catástrofe natural (vulcão).', 'Hiroshima: ação de guerra deliberada.'],
    ['Dois motivos (Projeto Manhattan, forçar a rendição do Japão, demonstrar poder à URSS).'],
    ['Início da era nuclear e da corrida armamentista.', 'Equilíbrio do terror / Guerra Fria.'],
  ],
  disc_fuvest_2024_h04: [
    ['Movimento de união e valorização dos povos africanos e da diáspora contra o colonialismo.'],
    ['Consciência negra como condição para a emancipação total (política, econômica, cultural).'],
    ['Recusa do legado colonial pós-independência (fronteiras, elites, guerras, dependência).'],
  ],
  // 2024 — 2º dia, Matemática
  disc_fuvest_2024_m01: [
    ['Vazios 4 e 11 à esquerda.', 'Direita com 8, 8 e 16; topo 64.'],
    ['Metades sucessivas 456, 228, 114, 57.', 'n = 27.'],
    ['Cada lado do topo vale 35.', 'x = 5/4, y = 35/12, z = 7/4, w = 7/6.'],
  ],
  disc_fuvest_2024_m02: [
    ['Aponta, com justificativa, que as preferências somam 110% (questão impossível) — ou normaliza os dados e calcula (≈ 0,209).'],
    ['Condiciona aos pares de preferências distintas.', '≈ 0,629.'],
    ['Teorema de Bayes: 0,9·B dividido pela probabilidade de ser atendido.', '≈ 0,310.'],
  ],
  disc_fuvest_2024_m03: [
    ['(3, 9) e (−1, 1).'],
    ['Pé da perpendicular por O.', '(28/25, 21/25).'],
    ['Paralelismo dá c = b − 1.', 'B = (5/2, 25/4) e C = (3/2, 9/4).'],
  ],
  disc_fuvest_2024_m04: [
    ['Mínimo em x = 0: 2 m.'],
    ['y(1,5) = 9√2/4 ≈ 3,18 m.'],
    ['t = 2ˣ: t² − 4t + 1 = 0, t = 2 ± √3.', 'Distância 2·log₂(2 + √3) ≈ 3,80 m.'],
  ],
  // 2025 — 1º dia, Português
  disc_fuvest_2025_p01: [
    ['Transcreve versos que mostram o contraste (Arcádia/primavera ao lado de impostos; campos ao lado da terra revirada).', 'Justifica: o lugar ameno é desmentido pela opressão e pela mineração.'],
    ['"E as ideias" como refrão que quebra a enumeração.', 'Indica as ideias ilustradas e o prenúncio da Inconfidência e da repressão.'],
  ],
  disc_fuvest_2025_p02: [
    ['Passagem do trabalho escravizado ao assalariado.', 'A usina como modernização da propriedade.'],
    ['Paralelismo em sentidos opostos: a propriedade progride, Sinhá decai.', 'Sinhá vira a Choca, mendiga (a borboleta que vira lagarta).'],
  ],
  disc_fuvest_2025_p03: [
    ['Não é abolicionista.', 'Curiosidade mórbida e indiferença ("outros negócios") diante do condenado.'],
    ['A foto: Machado, negro, no palanque da elite que celebra a Abolição.', 'O romance: a mesma sociedade trata a violência contra negros com desdém e conveniência.'],
  ],
  disc_fuvest_2025_p04: [
    ['Dois traços expressionistas em Os ratos (angústia de Naziazeno, distorção da percepção, opressão social, animalização, delírio dos ratos).', 'Justificativa ligada ao romance.'],
    ['Não se aproxima do padrão regionalista e realista de 1930.', 'É urbano, psicológico e onírico.'],
  ],
  disc_fuvest_2025_p05: [
    ['Dois contos nomeados (o conto-título, "Dina", "As mãos dos pretos").', 'A perspectiva do colonizado sobre a violência e o racismo coloniais.'],
    ['Um traço da imagem (preto e branco, corpos fragmentados, mãos, negativo, deslocamento) ligado à obra.'],
  ],
  disc_fuvest_2025_p06: [
    ['Norma idealizada, distante do uso real.', 'Língua dinâmica e plural, variedade brasileira legítima.'],
    ['Predicado antes do sujeito, destacando o julgamento a contestar.', 'Serve ao argumento: expõe a tese para refutá-la.'],
  ],
  disc_fuvest_2025_p07: [
    ['Ironia: a IA que deu o diploma ocupa a vaga (o robô).', 'Crítica ao diploma sem formação e à substituição do trabalho humano.'],
    ['Conectivo concessivo na oração das notas boas, com subjuntivo ("Embora suas notas sejam boas...").'],
  ],
  disc_fuvest_2025_p08: [
    ['Personificação (a bola beija, morre).', 'Metáfora (beijar = tocar de leve; morrer = parar; bochecha = lateral).'],
    ['Troca do sufixo -nte por -ância.', '-ância indica estado ou qualidade.'],
  ],
  disc_fuvest_2025_p09: [
    ['História de amor entre coco e canudo, personificados.', 'Imagem e texto separam os dois e indicam o descarte de cada um.'],
    ['Os dois sentidos de "destino" (fatalidade e encaminhamento do resíduo).', 'O humor de tratar o descarte como tragédia romântica.'],
  ],
  disc_fuvest_2025_p10: [
    ['Necro- = morte; necropolítica = política da morte.', 'Combate pressupõe vencedor e vencido, aniquilar o outro.'],
    ['Pérolas: as informações valiosas.', 'Porcos: os negacionistas, que não as reconhecem.'],
  ],
  // 2025 — 2º dia, Geografia
  disc_fuvest_2025_g01: [
    ['Escarpa da Serra do Mar.'],
    ['Um produto (açúcar ou ouro) e o destino europeu.', 'Romper o isolamento do planalto e ligar São Paulo ao porto.'],
    ['Um fator natural (declividade, chuvas, rios, mata).', 'Mão de obra escravizada.'],
  ],
  disc_fuvest_2025_g02: [
    ['Um atrativo econômico (turismo, ligação litorânea, energia e portos).'],
    ['Especulação imobiliária sobre territórios tradicionais.', 'Quilombolas, caiçaras ou indígenas afetados.'],
    ['Ditadura militar e o projeto de integração nacional.', 'Obras de infraestrutura com crédito externo ("milagre").'],
  ],
  disc_fuvest_2025_g03: [
    ['Um minério (ouro, diamante, estanho, coltan, cobalto).'],
    ['Duas razões (exploração ilegal e contrabando, milícias, ausência do Estado, trabalho inseguro e infantil).'],
    ['Duas razões explicadas (dependência de preços de commodities, renda concentrada, conflitos e corrupção, herança colonial).'],
  ],
  disc_fuvest_2025_g04: [
    ['Comprador e investidor fora das sanções.', 'Comércio em moeda local, contornando o dólar.'],
    ['Crescimento: as sanções afastaram o Ocidente e a China ocupou o espaço.', 'Queda: o fim das sanções (acordo de 2015) reabriu outros parceiros.'],
    ['Dois interesses (Ormuz, corredor da Rota da Seda, influência no Oriente Médio, contrapeso aos EUA).'],
  ],
  // 2025 — 2º dia, História
  disc_fuvest_2025_h01: [
    ['O controle das mulheres sobre a reprodução visto como ameaça após a queda populacional.'],
    ['Peste Negra.', 'Catástrofe demográfica.'],
    ['Igreja Católica / Inquisição (Santo Ofício).', 'Acusava, julgava e condenava as tidas como bruxas.'],
  ],
  disc_fuvest_2025_h02: [
    ['Ocupação holandesa do Nordeste, na comitiva de Maurício de Nassau.'],
    ['Dois elementos europeus (tecido no corpo, plantação ordenada, bananeira, objetos).'],
    ['Dois elementos de "selvageria" (canibalismo, nudez, paisagem sem ação europeia).'],
  ],
  disc_fuvest_2025_h03: [
    ['O regime militar e seus agentes (censores, repressão).'],
    ['Duas reivindicações, com o verso (fim da censura, das prisões, da tortura; democracia).'],
    ['"Pesadelo": viver sob o autoritarismo.', '"Cicatrizes": as marcas da repressão.'],
  ],
  disc_fuvest_2025_h04: [
    ['Racismo científico / eugenia: brancura como limpeza e civilização.'],
    ['"Metamorfose imperial": a promessa de civilizar o colonizado.', '"Híbrido racial passivo": a transformação incompleta e subordinada, hierarquia racista.'],
    ['Britânicos contra bôeres, com a causa (abolição, terras, ouro e diamantes, Guerras dos Bôeres).'],
  ],
  // 2025 — 2º dia, Matemática
  disc_fuvest_2025_m01: [
    ['2C + L + N = 86; 3C + 3L + 3N = 174; 3C + 2L + 2N = 142.'],
    ['L + N = 32.'],
    ['Preço do caderno em cada promoção em função de K = L + N.', 'Promoções I e III (C = 30, K = 26).'],
  ],
  disc_fuvest_2025_m02: [
    ['600/24.000 = 0,025.'],
    ['500/600 ≈ 0,833.'],
    ['500/800 dividido por 100/23.200.', 'RR = 145.'],
  ],
  disc_fuvest_2025_m03: [
    ['S = 46 + 40n.'],
    ['D = 10, sem depender de n.'],
    ['Retângulo k, k + 1, k + n, k + n + 1.', 'D = n.'],
  ],
  disc_fuvest_2025_m04: [
    ['38 parcelas.'],
    ['V = P·[1 − (1 + j)⁻ⁿ]/j.', 'V ≈ R$ 19.294,05.'],
    ['(1,01)⁻ⁿ = 0,62.', 'n = log(1/0,62)/log 1,01 ≈ 48,04.'],
  ],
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

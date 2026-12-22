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
};

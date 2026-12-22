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
};

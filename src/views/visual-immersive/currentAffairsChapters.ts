import { diagramChapter } from './comparisonChapter';

const chapter = diagramChapter<number>;

export const CURRENT_AFFAIRS_SCENES = {
  'atu-desastres-socioclimaticos': chapter('Chuva e risco urbano', [{
    title: ['A mesma', 'chuva.'], rail: 'Bacia', number: 'Chuva', unit: 'Mantida nos dois cenários', model: 0,
    label: 'Infiltração', diagram: 'Corte de uma bacia urbana. Em solo permeável, parte da água entra no terreno antes de chegar ao rio.',
    text: 'Uma chuva cai da encosta à planície. Parte da água entra no solo e parte segue pela superfície.',
    detail: 'A infiltração depende do solo e de quanta água ele já contém. O corte mantém a chuva e a posição das casas iguais.',
    predict: { question: 'Qual superfície favorece a chegada mais rápida da água ao rio?', options: ['Solo permeável', 'Área pavimentada'], right: 1, why: 'Neste corte, mais pavimento reduz a infiltração e facilita o escoamento superficial.' },
  }, {
    title: ['A água', 'corre mais.'], rail: 'Escoamento', number: 'Rio', unit: 'Recebe o escoamento', model: 1,
    label: 'Escoamento superficial', diagram: 'A pavimentação reduz o caminho da água para dentro do solo e aumenta o fluxo superficial em direção ao rio.',
    text: 'O solo pavimentado deixa menos água entrar. Mais água chega ao rio pela superfície durante a chuva.',
    detail: 'A casa perto do leito fica mais exposta à água. A casa mais alta tem outra posição na mesma bacia.',
  }, {
    title: ['Quem está', 'exposto?'], rail: 'Compare', number: 'Várzea', unit: 'Observe a cota das casas', model: 0,
    label: 'Casa na planície', diagram: 'No corte com solo permeável, a casa mais baixa fica junto ao leito. A segunda casa está acima, na encosta.',
    text: 'Compare a aproximação da água da casa mais baixa. A chuva e a posição dos imóveis se mantêm.',
    detail: 'Além da exposição, o risco depende da vulnerabilidade, como a capacidade de receber um alerta e sair com segurança.',
  }], 'Solo permeável', {
    option: 'Pavimento', number: 'Várzea', unit: 'Água chega mais alto', model: 1,
    label: 'Casa na planície', diagram: 'O rio chega perto da casa mais baixa depois que a infiltração diminui e o escoamento aumenta.',
    text: 'No corte pavimentado, a água avança pela planície e alcança a casa mais baixa. A ocupação determina quem está no caminho.',
    detail: 'As alturas representam um cenário hipotético. A avaliação de uma bacia real exige dados de chuva, solo, relevo e drenagem.',
  }),

  'atu-enso': chapter('El Niño e La Niña', [{
    title: ['O Pacífico', 'em corte.'], rail: 'Alísios', number: 'Leste', unit: 'Água fria sobe no padrão usual', model: 0,
    label: 'Termoclina', diagram: 'Os alísios sopram de leste para oeste. A termoclina fica mais alta no leste, onde água fria sobe.',
    text: 'Os alísios empurram água da superfície rumo ao oeste. No leste, a água fria sobe com mais facilidade.',
    detail: 'A termoclina é a faixa em que a temperatura cai rapidamente com a profundidade. Sua inclinação muda ao longo do Pacífico.',
    predict: { question: 'Se os alísios enfraquecem no El Niño, que região tende a aquecer?', options: ['Centro-leste equatorial', 'Só o extremo oeste'], right: 0, why: 'A água quente se estende para centro e leste, onde a termoclina se aprofunda e a ressurgência esfria menos a superfície.' },
  }, {
    title: ['O calor', 'avança a leste.'], rail: 'El Niño', number: 'El Niño', unit: 'Aquecimento no centro-leste', model: 1,
    label: 'Superfície aquecida', diagram: 'No El Niño, os alísios estão mais fracos, a camada quente se estende para leste e o centro da convecção se desloca.',
    text: 'Com alísios mais fracos, a camada quente se estende para leste. A convecção acompanha a reorganização da superfície.',
    detail: 'O acoplamento altera a circulação atmosférica. Os efeitos sobre chuvas e secas variam por região, estação e episódio.',
  }, {
    title: ['Compare', 'as duas fases.'], rail: 'Compare', number: 'El Niño', unit: 'Alísios mais fracos', model: 1,
    label: 'Vento e temperatura', diagram: 'Em El Niño, os ventos mais fracos acompanham águas relativamente mais quentes no centro-leste.',
    text: 'Observe vento, termoclina e temperatura superficial em conjunto. Use o oeste e o leste como referência.',
    detail: 'A cena representa padrões típicos e qualitativos do Pacífico equatorial.',
  }], 'El Niño', {
    option: 'La Niña', number: 'La Niña', unit: 'Alísios mais fortes', model: 2,
    label: 'Ressurgência reforçada', diagram: 'Em La Niña, os alísios ficam mais fortes e a água fria ocupa uma faixa maior perto da superfície no centro-leste.',
    text: 'Os alísios se intensificam. A termoclina fica mais rasa no leste e a faixa superficial mais fria se amplia.',
    detail: 'O contraste oeste–leste se reforça no padrão de La Niña. Use um boletim datado para identificar a fase vigente.',
  }),

  'atu-desastres-antropicos': chapter('Riscos produzidos', [{
    title: ['O terreno', 'se move.'], rail: 'Subsolo', number: 'Solo', unit: 'Deslocamento vertical', model: 0,
    label: 'Cavidade no subsolo', diagram: 'Corte esquemático com cavidades subterrâneas abaixo de uma área construída, inspirado no caso de Maceió.',
    text: 'A extração de sal-gema deixa cavidades subterrâneas. Em Maceió, o Serviço Geológico do Brasil relacionou a mineração à instabilidade do terreno.',
    detail: 'O contorno representa a relação entre cavidades e área construída. A geometria é esquemática.',
    predict: { question: 'Qual sinal combina com o afundamento do terreno neste corte?', options: ['A superfície cede', 'Uma onda percorre o vale'], right: 0, why: 'Na subsidência, o deslocamento principal observado é o afundamento da superfície sobre a região instável.' },
  }, {
    title: ['Acima', 'das cavidades.'], rail: 'Subsidência', number: '↓', unit: 'Afundamento da superfície', model: 1,
    label: 'Terreno rebaixado', diagram: 'A superfície cede sobre a região das cavidades. Construções e vias ficam expostas ao deslocamento.',
    text: 'O terreno cede acima da zona instável. Os danos atingem moradias, ruas e a possibilidade de permanecer no lugar.',
    detail: 'Vias, redes de serviço e vínculos de vizinhança também entram na análise de impactos.',
  }, {
    title: ['Solo', 'ou rejeitos?'], rail: 'Compare', number: '↓', unit: 'Subsidência', model: 1,
    label: 'Solo em movimento', diagram: 'O corte de subsidência mostra um rebaixamento acima da região instável.',
    text: 'Compare o afundamento com a propagação de rejeitos a jusante após uma ruptura hipotética.',
    detail: 'A posição das pessoas e estruturas em relação a cada mecanismo muda a exposição.',
  }], 'Subsidência', {
    option: 'Ruptura no vale', number: '→', unit: 'Fluxo a jusante', model: 2,
    label: 'Área a jusante', diagram: 'Após uma ruptura hipotética, o material segue a descida do vale, alcançando estruturas no seu caminho.',
    text: 'O material liberado se desloca ao longo do vale. Localizar as construções a jusante ajuda a identificar a exposição.',
    detail: 'A trajetória é ilustrativa. Estudos de uma barragem real usam topografia, volume, propriedades do material e modelos de propagação.',
  }),

  'atu-foz-amazonas': chapter('Petróleo na Foz do Amazonas', [{
    title: ['Da costa', 'ao poço.'], rail: 'Localização', number: 'Mar', unit: 'Bloco offshore', model: 0,
    label: 'Poço marítimo', diagram: 'Mapa esquemático com costa, foz do rio e localização conceitual de um poço no mar.',
    text: 'A Foz do Amazonas é também o nome de uma bacia sedimentar. O poço exploratório do bloco FZA-M-59 fica no mar.',
    detail: 'A faixa de terra e o bloco ajudam a orientar a leitura. Para posições exatas, consulte o mapa do licenciamento.',
    predict: { question: 'Qual é a função de um poço exploratório?', options: ['Começar a venda de petróleo', 'Investigar a presença de petróleo'], right: 1, why: 'A perfuração exploratória produz informações sobre o subsolo. Projetos de produção passam por etapas e autorizações próprias.' },
  }, {
    title: ['O poço', 'investiga.'], rail: 'Pesquisa', number: '2025', unit: 'Licença de perfuração · 20 out.', model: 1,
    label: 'Camadas investigadas', diagram: 'O mapa dá lugar a um corte com o poço atravessando camadas abaixo do fundo do mar.',
    text: 'A licença anunciada em 20 de outubro de 2025 dizia respeito à perfuração de um poço exploratório.',
    detail: 'O corte mostra a perfuração de modo conceitual. Dados do poço ajudam a avaliar a presença e a viabilidade do recurso.',
  }, {
    title: ['Poço', 'e costa.'], rail: 'Compare', number: 'Poço', unit: 'Lente geológica', model: 1,
    label: 'Evidência do subsolo', diagram: 'A lente geológica acompanha o poço e as camadas amostradas abaixo do mar.',
    text: 'A perfuração ajuda a avaliar o subsolo. Troque a lente para examinar a capacidade de resposta ambiental.',
    detail: 'O marco de 2025 identifica um documento histórico. Novas etapas precisam de checagem nos registros públicos.',
  }], 'Subsolo', {
    option: 'Resposta ambiental', number: 'Costa', unit: 'Lente de resposta', model: 2,
    label: 'Área sensível', diagram: 'O mapa realça a relação entre poço, costa e uma zona costeira sensível, com um percurso conceitual de travessia.',
    text: 'A avaliação ambiental inclui ambientes sensíveis e capacidade de resposta a um acidente, considerando as condições marítimas.',
    detail: 'As setas servem para orientar a leitura espacial. A cena não projeta a dispersão de um vazamento.',
  }),

  'atu-petroleo-opep': chapter('Oferta de petróleo', [{
    title: ['Do produtor', 'ao mercado.'], rail: 'Fluxos', number: 'Oferta', unit: 'Petróleo disponibilizado', model: 0,
    label: 'Fluxo de produtores', diagram: 'Dois fluxos de petróleo, dos produtores coordenados e dos demais, convergem para o mercado.',
    text: 'Produtores coordenados e outros produtores abastecem o mercado. A largura das faixas representa a oferta efetiva no cenário.',
    detail: 'OPEP e parceiros da OPEP+ podem coordenar metas. A oferta efetiva depende do cumprimento e da reação de outros produtores.',
    predict: { question: 'Com a mesma demanda e menos oferta, qual é a pressão inicial sobre o preço?', options: ['Para cima', 'Para baixo'], right: 0, why: 'Para a mesma demanda, menos oferta pressiona o preço para cima neste modelo.' },
  }, {
    title: ['Menos óleo', 'chega.'], rail: 'Oferta reduzida', number: '↑', unit: 'Pressão de alta', model: 1,
    label: 'Menor fluxo ao mercado', diagram: 'A faixa que abastece o mercado estreita enquanto a demanda desenhada mantém a mesma largura.',
    text: 'A faixa coordenada encolhe. Os demais produtores e a demanda ficam constantes neste cenário.',
    detail: 'Estoques, demanda e resposta de outros produtores podem mudar o preço observado. A seta exprime a tendência do exemplo.',
  }, {
    title: ['Mantenha', 'a demanda.'], rail: 'Compare', number: 'Base', unit: 'Oferta inicial', model: 0,
    label: 'Oferta total', diagram: 'Os fluxos originais convergem para o mercado, com a demanda fixa.',
    text: 'Compare a chegada de petróleo nas duas situações. A faixa da demanda fica no mesmo lugar e com a mesma largura.',
    detail: 'As faixas são relativas e qualitativas. Cada cenário serve para isolar o efeito de uma mudança na oferta.',
  }], 'Oferta inicial', {
    option: 'Oferta menor', number: '↑', unit: 'Pressão de alta', model: 1,
    label: 'Oferta total menor', diagram: 'O mercado recebe menos petróleo, com a mesma indicação de demanda.',
    text: 'O fluxo menor reduz o que chega ao mercado. Mantidas as outras condições, o preço sofre pressão de alta.',
    detail: 'A previsão qualitativa vale sob as condições do modelo. Cotações observadas dependem também de fatores fora do desenho.',
  }),

  'atu-cop30-belem': chapter('COP30 em Belém', [{
    title: ['Da proposta', 'ao texto.'], rail: 'Negociação', number: 'COP30', unit: 'Belém · 2025', model: 0,
    label: 'Proposta em negociação', diagram: 'Uma peça documental parte da mesa de negociação e segue para possíveis adoção e verificação posterior.',
    text: 'Durante a conferência, textos são negociados. Para dizer o que foi adotado, identifique a versão e o órgão deliberativo.',
    detail: 'O Pacote Político de Belém publica textos adotados. A página oficial permite identificar cada decisão.',
    predict: { question: 'Que documento permite confirmar a adoção?', options: ['O pacote de decisões', 'Um anúncio paralelo'], right: 0, why: 'O registro oficial da decisão confirma o texto adotado. Um anúncio precisa ser lido com seu signatário e sua data.' },
  }, {
    title: ['Um texto', 'foi adotado.'], rail: 'Decisão', number: '2025', unit: 'Pacote Político de Belém', model: 1,
    label: 'Registro da decisão', diagram: 'Uma peça identificada como decisão Mutirão ocupa a etapa de adoção. A etapa seguinte pede evidência de execução.',
    text: 'A decisão Mutirão está no pacote oficial. Resultados de implementação exigem registros posteriores.',
    detail: 'Localize o texto adotado, a medida em questão e o relatório apropriado para avaliar a execução.',
  }, {
    title: ['Qual é', 'o documento?'], rail: 'Compare', number: 'Texto', unit: 'Adotado no foro oficial', model: 1,
    label: 'Documento oficial', diagram: 'O documento adotado percorre a trilha que liga negociação, decisão e acompanhamento.',
    text: 'Compare a trilha da decisão com a de um anúncio ilustrativo de uma iniciativa.',
    detail: 'Confira autor, data e natureza do documento antes de atribuir uma obrigação ou declarar uma entrega.',
  }], 'Texto adotado', {
    option: 'Anúncio ilustrativo', number: 'Ação', unit: 'Anúncio hipotético', model: 2,
    label: 'Anúncio de iniciativa', diagram: 'Um anúncio hipotético usa a trilha de seu signatário até a verificação de resultados, fora da etapa de adoção.',
    text: 'O exemplo anuncia uma iniciativa. A adesão se confere com o responsável e a execução se verifica nos registros dela.',
    detail: 'Esta peça é didática e não corresponde a um anúncio feito na COP30.',
  }),

  'atu-povos-tradicionais': chapter('Território e uso coletivo', [{
    title: ['Um limite,', 'muitos usos.'], rail: 'Território', number: 'Mapa', unit: 'Comunidade fictícia', model: 0,
    label: 'Limite no mapa', diagram: 'O mapa fictício mostra casas, roças, rio e um caminho, dentro e ao redor de um perímetro cadastral.',
    text: 'O território envolve casas, locais de uso coletivo, caminhos e acesso à água. Cada camada do mapa responde a uma pergunta.',
    detail: 'A delimitação representada é fictícia. Povos indígenas e comunidades quilombolas, entre outros grupos, têm regimes territoriais próprios.',
    predict: { question: 'Se o caminho ao rio for interrompido, que informação muda primeiro?', options: ['A posição das casas', 'O acesso à água'], right: 1, why: 'As casas permanecem onde estão. A conexão entre a comunidade e o local de uso é interrompida.' },
  }, {
    title: ['O caminho', 'é interrompido.'], rail: 'Acesso', number: 'Rio', unit: 'Acesso interrompido', model: 1,
    label: 'Trecho bloqueado', diagram: 'Uma barreira interrompe o caminho entre as mesmas casas e o ponto de acesso ao rio.',
    text: 'Um bloqueio no caminho afeta a atividade junto ao rio. As casas continuam na mesma posição.',
    detail: 'Mapear o uso do território revela perdas possíveis mesmo quando o perímetro e as moradias continuam iguais.',
  }, {
    title: ['Veja', 'as conexões.'], rail: 'Compare', number: 'Rio', unit: 'Caminho livre', model: 0,
    label: 'Trajeto até o rio', diagram: 'O caminho contínuo liga a comunidade ao ponto de acesso ao rio.',
    text: 'Compare os dois mapas e acompanhe a trilha entre as casas e o rio.',
    detail: 'Linhas de limite e caminhos usam traços diferentes. Leia cada linha pela sua função.',
  }], 'Caminho livre', {
    option: 'Caminho bloqueado', number: 'Rio', unit: 'Caminho interrompido', model: 1,
    label: 'Trecho bloqueado', diagram: 'O trecho interrompido corta o acesso desenhado. O perímetro cadastral e a posição das casas permanecem iguais.',
    text: 'O acesso muda quando o trajeto se rompe. A cena traz uma interrupção hipotética em um mapa fictício.',
    detail: 'Em um caso real, confira os usos descritos pela comunidade, o local da intervenção e os documentos territoriais.',
  }),

  'atu-trabalho-america-latina': chapter('Trabalho e proteção social', [{
    title: ['Horas', 'iguais.'], rail: 'Vínculos', number: 'Horas', unit: 'Iguais nas duas trajetórias', model: 0,
    label: 'Vínculo e contribuição', diagram: 'Duas trajetórias com a mesma jornada passam por vínculos diferentes. Uma tem contribuição prevista e a outra não tem contribuição neste exemplo.',
    text: 'Duas pessoas trabalham o mesmo número de horas. Na primeira trajetória há vínculo registrado e contribuição. Na segunda, o cenário estipula trabalho informal sem contribuição.',
    detail: 'A jornada mede tempo trabalhado. A cobertura exige saber quais regras se aplicam e qual é a situação de cada pessoa.',
    predict: { question: 'Qual informação ajuda a avaliar a cobertura após a perda de renda?', options: ['Vínculo e contribuições', 'Apenas a quantidade de horas'], right: 0, why: 'Benefícios podem depender de filiação, contribuição e outros critérios. A quantidade de horas não determina a cobertura.' },
  }, {
    title: ['A renda', 'é interrompida.'], rail: 'Proteção', number: 'Renda', unit: 'Mesma interrupção', model: 1,
    label: 'Condições de acesso', diagram: 'As duas trajetórias passam pela mesma interrupção de renda. Uma tem contribuição registrada para examinar e a outra precisa verificar outras vias de proteção.',
    text: 'A perda de renda atinge as duas pessoas. Uma tem registro de contribuições. A outra precisa conferir as vias de proteção a que pode ter acesso.',
    detail: 'Os critérios de cobertura dependem do programa e do país. O exemplo não garante benefício para nenhum dos vínculos.',
  }, {
    title: ['Tempo', 'ou proteção?'], rail: 'Compare', number: 'Tempo', unit: 'Perspectiva da jornada', model: 0,
    label: 'Jornada igual', diagram: 'Os dois trajetos têm marcas iguais de horas trabalhadas. Os registros de vínculo e contribuição diferem.',
    text: 'Comece pela jornada. Em seguida, altere a lente e compare a informação disponível para avaliar proteção após a interrupção.',
    detail: 'Ao comparar dados oficiais, confira indicador, população, território e período antes de ler a diferença.',
  }], 'Jornada', {
    option: 'Proteção', number: 'Acesso', unit: 'Exige verificar critérios', model: 1,
    label: 'Registros após a interrupção', diagram: 'As duas trilhas convergem para uma verificação. A de vínculo registrado tem contribuições previstas e a outra tem vias alternativas a verificar.',
    text: 'A comparação de proteção precisa dos critérios aplicáveis. Horas iguais podem coexistir com condições de acesso diferentes.',
    detail: 'Formalização descreve o enquadramento do vínculo. O acesso efetivo precisa ser avaliado com os critérios do programa.',
  }),
};

export type CurrentAffairsSceneId = keyof typeof CURRENT_AFFAIRS_SCENES;

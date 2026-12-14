import React, { useState } from 'react';
import { STAGE_LABEL } from '../../lib/visualStudy';
import BoardShell from '../visual-boards/BoardShell';
import { boardPair } from '../visual-boards/pair';
import type { BoardProps } from '../visual-boards/types';
import { Arrow, Box, Drawing, Line, OperationWorkshop, type Foundation } from './LiteratureFoundations';

/** A auditoria apontou que os dezesseis capítulos de repertório e análise de
 *  tema reutilizavam a mesma cena LENTE→TESE, trocando só o ícone do domínio.
 *  Aqui o desenho sai de dados do próprio capítulo — o caso autoral, a lei e
 *  sua prática, as palavras que restringem o tema, os cinco elementos da
 *  intervenção —, e cada estado cita literalmente o resumo.
 *
 *  O lote R2 (estrutura, banca, introdução e conclusão) entrou na mesma
 *  oficina. A fila registrava que as cenas antigas desses quinze capítulos
 *  repetiam “quem lê / voz / função / efeito” ou cartões que só acendiam: o
 *  desenho nomeava fatores sem mostrar o efeito de uma decisão sobre um texto.
 *  Por isso as cenas novas são versões do mesmo trecho, notas que mudam com o
 *  defeito corrigido, cortes no mapa de ideias e proporções da introdução. */
type Scene =
  | { kind: 'pick'; case: string; options: [string, string][] }
  | { kind: 'gap'; law: string; practice: string }
  | { kind: 'steps'; steps: string[] }
  | { kind: 'restrict'; words: string[]; off: string }
  | { kind: 'args'; args: [string, string] }
  | { kind: 'elements'; values: [string, string, string, string, string] }
  /** O mesmo trecho em versões alternativas, cada uma com o efeito que produz. */
  | { kind: 'versions'; context: string; options: [name: string, text: string, verdict: string][] }
  /** Um trecho conferido item a item: o que cumpre e o que falha. */
  | { kind: 'check'; text: string; items: [label: string, ok: boolean, note: string][] }
  /** Notas das cinco competências; cada defeito corrigido devolve os pontos. */
  | { kind: 'score'; base: [number, number, number, number, number]; defects: [label: string, competency: number, loss: number][] }
  /** Partes de um parágrafo ou plano; `drop` permite retirar uma e ver a falta. */
  | { kind: 'sequence'; items: [role: string, text: string][]; drop?: { index: number; label: string; without: string; with: string } }
  /** Matéria-prima do brainstorm: o critério de corte risca e ordena. */
  | { kind: 'cut'; items: [text: string, reason: string | null][] }
  /** Frases que se afastam do recorte, uma de cada vez. */
  | { kind: 'drift'; items: string[] }
  /** Quanto da introdução é contexto e quanto sobra para a tese. */
  | { kind: 'share'; options: [name: string, context: number, thesis: string][] }
  /** Trecho-modelo com as marcas da leitura analítica. */
  | { kind: 'marks'; lines: string[]; marks: [label: string, line: number, note: string][] };
type WritingConfig = Foundation & { scenes: [Scene, Scene, Scene]; manuscript?: string; caption?: string; closing?: string; formula?: string };

const R2_CAPTION = 'Exemplos autorais, escritos para o exercício. Não são redações reais nem gabaritos oficiais.';
const R2_TEXT = { manuscript: 'A forma se prova no efeito sobre o texto, não no nome da regra.', caption: R2_CAPTION, closing: 'Na redação, cada decisão de forma muda o que o leitor recebe.', formula: 'decisão → versão do texto → efeito' };

export const WRITING_OPERATIONS = {
  'rep-environment': {
    topic: 'Incrementando o Repertório: Meio Ambiente', question: 'Que conceito explica o mecanismo do recorte?', relation: 'conceito pelo mecanismo + marco com tensão + adaptação ao recorte',
    states: [
      { label: 'Conceito', section: 'Conceitos-chave', anchor: 'a fábrica despeja efluente no rio e a cidade de baixo paga o tratamento da água', observation: 'O mesmo rio pode ser lido por três conceitos; cada um explica outra coisa.', conclusion: 'Escolha o conceito pelo mecanismo, não pelo prestígio.' },
      { label: 'Marco', section: 'Marcos e dados', anchor: 'citar Brumadinho apenas como tragédia', observation: 'A tragédia citada decora; a escolha da barragem argumenta.', conclusion: 'Marco só vale quando vira argumento.' },
      { label: 'Adaptação', section: 'Recortes prováveis', anchor: 'o tema pede os desafios da transição energética no Brasil', observation: 'A mesma dupla é reescrita para o novo recorte.', conclusion: 'Repertório preparado é ponto de partida, não texto pronto.' },
    ],
    scenes: [
      { kind: 'pick', case: 'efluente no rio', options: [['Externalidade', 'a cidade de baixo paga'], ['Bens comuns', 'o rio de todos se esgota'], ['Justiça ambiental', 'o dano cai nos mais pobres']] },
      { kind: 'gap', law: 'Brumadinho: tragédia', practice: 'barragem a montante' },
      { kind: 'steps', steps: ['mesma dupla', 'emissão fóssil', 'eólicas sem consulta'] },
    ],
  },
  'theme-environment': {
    topic: 'Analisando Tema de Redação: Meio Ambiente', question: 'O texto responde ao recorte, e a intervenção ataca as causas?', relation: 'recorte → dois argumentos → intervenção coerente',
    states: [
      { label: 'Recorte', section: 'Lendo a proposta', anchor: 'o estudante escreveu sobre aquecimento global num tema sobre lixo eletrônico', observation: 'Palavras restritivas excluem o assunto vizinho.', conclusion: 'Bem escrito e fora do recorte ainda tangencia.' },
      { label: 'Argumentos', section: 'Montando os argumentos', anchor: 'dois parágrafos sobre conscientização do consumidor', observation: 'Causa estrutural e consequência desigual, não a mesma ideia duas vezes.', conclusion: 'Dois argumentos, duas dimensões.' },
      { label: 'Intervenção', section: 'Intervenção', anchor: '“a população deve se conscientizar” não tem agente, meio nem finalidade', observation: 'Cinco elementos, cada um ligado à causa argumentada.', conclusion: 'Retire um elemento e veja a proposta empobrecer.' },
    ],
    scenes: [
      { kind: 'restrict', words: ['descarte', 'eletrônicos'], off: 'aquecimento global' },
      { kind: 'args', args: ['causa: obsolescência', 'efeito: catadores'] },
      { kind: 'elements', values: ['Ministério do Meio Ambiente', 'ampliar a coleta', 'pontos em lojas', 'reduzir contaminação', 'metas anuais'] },
    ],
  },
  'rep-work': {
    topic: 'Incrementando o Repertório: Educação e Trabalho', question: 'Que conceito explica a desigualdade do caso?', relation: 'conceito explicado + marco com tensão + recorte ajustado',
    states: [
      { label: 'Conceito', section: 'Conceitos-chave', anchor: 'dois alunos tiram notas diferentes na mesma redação', observation: 'A diferença parece mérito e tem origem social.', conclusion: 'Explique o conceito; o nome sozinho não argumenta.' },
      { label: 'Marco', section: 'Dados e marcos', anchor: 'a lei garante a vaga, mas o jovem precisa trabalhar à tarde para ajudar em casa', observation: 'O direito existe; a permanência falha.', conclusion: 'Acesso formal não é permanência.' },
      { label: 'Adaptação', section: 'Recortes prováveis', anchor: 'o impacto da automação sobre o emprego juvenil', observation: 'Requalificação e informalidade entram no lugar de Freire.', conclusion: 'O mecanismo é reescrito para cada proposta.' },
    ],
    scenes: [
      { kind: 'pick', case: 'mesma redação, notas diferentes', options: [['Capital cultural', 'debate em casa vira nota'], ['Educação bancária', 'conteúdo sem diálogo'], ['Meritocracia', 'nota lida como esforço']] },
      { kind: 'gap', law: 'vaga garantida', practice: 'trabalho à tarde' },
      { kind: 'steps', steps: ['vagas encolhem', 'sem requalificação', 'informalidade'] },
    ],
  },
  'theme-work': {
    topic: 'Analisando Tema de Redação: Educação e Trabalho', question: 'Por que o jovem sai, e o que o faria ficar?', relation: 'recorte → renda e instituição → ações por causa',
    states: [
      { label: 'Recorte', section: 'Delimitando o problema', anchor: 'Caminhos para combater a evasão no ensino médio brasileiro', observation: '“Ensino médio” e “brasileiro” fecham o foco.', conclusion: 'A tese responde à pergunta do tema.' },
      { label: 'Argumentos', section: 'Estrutura de argumentos', anchor: 'o jovem começa como ajudante de pedreiro para completar a renda', observation: 'A família precisa da renda; a escola não retém.', conclusion: 'Agentes diferentes preparam duas frentes.' },
      { label: 'Intervenção', section: 'Intervenção', anchor: 'a fim de evitar o abandono antes que ele se consolide', observation: 'Cinco faltas disparam a visita: a ação fica verificável.', conclusion: 'Retire um elemento e veja a proposta empobrecer.' },
    ],
    scenes: [
      { kind: 'restrict', words: ['ensino médio', 'brasileiro'], off: 'evasão universitária' },
      { kind: 'args', args: ['renda: trabalho cedo', 'escola: currículo distante'] },
      { kind: 'elements', values: ['secretarias estaduais', 'busca ativa', 'visitas às famílias', 'evitar o abandono', 'após cinco faltas'] },
    ],
  },
  'rep-abstract': {
    topic: 'Incrementando o Repertório: Temas Abstratos', question: 'Que sentido do conceito a tese escolhe?', relation: 'sentido escolhido → autor com função → âncora concreta',
    states: [
      { label: 'Sentido', section: 'O que são temas abstratos', anchor: 'o tema pede os limites da liberdade na era digital', observation: 'Cada definição leva a outra tese.', conclusion: 'A definição decide o percurso do texto.' },
      { label: 'Autor', section: 'Repertório filosófico e literário', anchor: 'o tema pede a relação entre trabalho e felicidade', observation: 'Han explica por que quem se diz livre adoece.', conclusion: 'Um autor por função, explicado em duas frases.' },
      { label: 'Ancorar', section: 'Como concretizar', anchor: 'a estudante que estuda doze horas e se sente preguiçosa no domingo', observation: 'Afirmação, âncora, retorno ao conceito.', conclusion: 'Parágrafo que termina no exemplo perdeu o terceiro tempo.' },
    ],
    scenes: [
      { kind: 'pick', case: 'liberdade na era digital', options: [['Sem impedimento', 'moderação vira censura'], ['Condição de escolha', 'algoritmo reduz a escolha'], ['Autonomia', 'dar a si a própria lei']] },
      { kind: 'gap', law: 'ninguém obriga', practice: 'ele mesmo se cobra' },
      { kind: 'steps', steps: ['afirmação', 'âncora: domingo', 'autoexploração'] },
    ],
  },
  'theme-abstract': {
    topic: 'Analisando Tema Abstrato de Redação', question: 'O texto executa o verbo do enunciado?', relation: 'verbo → progressão conceito, manifestação, tensão → fecho conforme o comando',
    states: [
      { label: 'Verbo', section: 'Lendo a proposta', anchor: 'o estudante elogiou o erro do começo ao fim', observation: 'O conceito estava certo; a operação pedida era outra.', conclusion: 'O verbo diz o que fazer com o conceito.' },
      { label: 'Progressão', section: 'Estruturando', anchor: 'os limites da liberdade de expressão', observation: 'Manifestação social, depois limite com repertório.', conclusion: 'O segundo parágrafo traz a tensão.' },
      { label: 'Fecho', section: 'Conclusão', anchor: 'a conclusão propôs uma campanha de conscientização num tema que não pedia intervenção', observation: 'O comando decide entre síntese e intervenção.', conclusion: 'Leia o comando antes de escolher o fecho.' },
    ],
    scenes: [
      { kind: 'restrict', words: ['analise os limites'], off: 'elogio ao erro' },
      { kind: 'args', args: ['manifestação: redes', 'limite: dano a outro'] },
      { kind: 'steps', steps: ['pede intervenção?', 'não: sintetizar', 'sim: alvo concreto'] },
    ],
  },
  'rep-body': {
    topic: 'Incrementando o Repertório: Corpo, Saúde e Sexualidade', question: 'Que conceito explica o desfecho diferente?', relation: 'determinantes sociais + direito × acesso + recorte sensível',
    states: [
      { label: 'Conceito', section: 'Conceitos-chave', anchor: 'duas crianças com a mesma asma', observation: 'A doença é igual; a casa muda o desfecho.', conclusion: 'Adoecer não é só biologia nem escolha.' },
      { label: 'Marco', section: 'Dados e marcos', anchor: 'o SUS garante atendimento universal, mas o Caps mais próximo fica a duas horas de ônibus', observation: 'O direito está escrito; a distância barra o acesso.', conclusion: 'Direito garantido não é acesso efetivo.' },
      { label: 'Adaptação', section: 'Recortes prováveis', anchor: 'o tema pede a invisibilidade da endometriose', observation: 'Silenciamento da dor e diagnóstico tardio.', conclusion: 'Repertório ajustado, linguagem respeitosa.' },
    ],
    scenes: [
      { kind: 'pick', case: 'mesma asma, casas diferentes', options: [['Determinantes sociais', 'cômodo úmido piora'], ['Biopoder', 'Estado gere a população']] },
      { kind: 'gap', law: 'SUS universal', practice: 'Caps a duas horas' },
      { kind: 'steps', steps: ['dor silenciada', 'diagnóstico tardio', 'recorte atendido'] },
    ],
  },
  'theme-body': {
    topic: 'Analisando Tema de Redação: Corpo, Saúde e Sexualidade', question: 'O texto trata de estruturas, com respeito, e amplia direitos?', relation: 'recorte sensível → cultura e instituição → ação que amplia direitos',
    states: [
      { label: 'Recorte', section: 'Delimitação sensível', anchor: 'a redação sobre saúde mental chamou a ansiedade de frescura de geração mimada', observation: 'Julgamento moral no lugar do problema social.', conclusion: 'Escolha o problema certo e fale dele com respeito.' },
      { label: 'Argumentos', section: 'Argumentos possíveis', anchor: 'a escola tem um orientador para mil e duzentos alunos e nenhum psicólogo', observation: 'Autocobrança explica a origem; a escola sem psicólogo, a demora.', conclusion: 'Origem e falta de tratamento, duas frentes.' },
      { label: 'Intervenção', section: 'Intervenção', anchor: 'por meio da Lei 13.935/2019', observation: 'A lei existe; falta a contratação.', conclusion: 'Retire um elemento e veja a proposta empobrecer.' },
    ],
    scenes: [
      { kind: 'restrict', words: ['saúde mental', 'jovens'], off: '“frescura”' },
      { kind: 'args', args: ['cultura: autocobrança', 'escola: sem psicólogo'] },
      { kind: 'elements', values: ['Ministério da Saúde', 'ampliar psicólogos', 'Lei 13.935/2019', 'identificar cedo', 'proporção por aluno'] },
    ],
  },
  'rep-violence': {
    topic: 'Incrementando o Repertório: Violência, Leis e Punição', question: 'A lei é diferente, ou a aplicação é desigual?', relation: 'conceito pelo mecanismo + lei × prática + recorte certo',
    states: [
      { label: 'Conceito', section: 'Conceitos-chave', anchor: 'dois jovens são flagrados com a mesma quantidade de maconha', observation: 'Mesma lei, tratamento diferente por bairro, cor e renda.', conclusion: 'O conceito escolhido define o argumento.' },
      { label: 'Marco', section: 'Dados e marcos', anchor: 'a cela abriga o triplo da capacidade', observation: 'A lei aposta na ressocialização; a prática produz o contrário.', conclusion: 'A falha está na distância entre lei e condição.' },
      { label: 'Adaptação', section: 'Recortes prováveis', anchor: 'o estudante usou encarceramento em massa num tema sobre cyberbullying', observation: 'Conceito sério, mecanismo de outro problema.', conclusion: 'Repertório certo no recorte errado tangencia.' },
    ],
    scenes: [
      { kind: 'pick', case: 'mesma quantidade, dois destinos', options: [['Seletividade penal', 'aplicação desigual'], ['Violência estrutural', 'dano sem agressor visível'], ['Retribuição', 'punir pelo que fez']] },
      { kind: 'gap', law: 'LEP: estudo e trabalho', practice: 'cela com o triplo' },
      { kind: 'steps', steps: ['encarceramento', 'cyberbullying', 'tangencia'] },
    ],
  },
  'theme-violence': {
    topic: 'Analisando Tema de Redação: Violência, Leis e Punição', question: 'Por que a violência persiste, apesar da lei?', relation: 'enfrentamento → cultura e rede → ações sobre cada obstáculo',
    states: [
      { label: 'Recorte', section: 'Delimitação', anchor: 'o texto descreveu tipos de violência por três parágrafos', observation: '“Enfrentamento” pedia obstáculos às respostas.', conclusion: 'Descrever não é responder ao recorte.' },
      { label: 'Argumentos', section: 'Argumentos possíveis', anchor: 'em briga de marido e mulher não se mete a colher', observation: 'A cultura protege o agressor; a rede não alcança a vítima.', conclusion: 'Lei necessária, insuficiente sozinha.' },
      { label: 'Intervenção', section: 'Intervenção', anchor: 'garantir funcionamento 24 horas das delegacias da mulher', observation: 'Horário e porte da cidade tornam a ação verificável.', conclusion: 'Retire um elemento e veja a proposta empobrecer.' },
    ],
    scenes: [
      { kind: 'restrict', words: ['enfrentamento'], off: 'descrever os tipos' },
      { kind: 'args', args: ['cultura: naturalização', 'rede: delegacia fechada'] },
      { kind: 'elements', values: ['secretarias de segurança', 'delegacia 24 horas', 'remanejar efetivo', 'atender na hora', 'cidades acima de 100 mil'] },
    ],
  },
  'rep-citizenship': {
    topic: 'Incrementando o Repertório: Cidadania e Poder', question: 'O direito existe no papel, ou também na prática?', relation: 'igualdade formal × material + canal concreto + recorte ajustado',
    states: [
      { label: 'Conceito', section: 'Conceitos-chave', anchor: 'a lei garante o voto, mas a seção eleitoral fica a três horas da aldeia', observation: 'O direito é igual; a condição de exercê-lo não.', conclusion: 'Cada conceito explica outra falha.' },
      { label: 'Canal', section: 'Marcos institucionais', anchor: 'recebe a resposta em vinte dias', observation: 'A Lei de Acesso à Informação vira fiscalização cidadã.', conclusion: 'Canal concreto torna a participação verificável.' },
      { label: 'Adaptação', section: 'Recortes prováveis', anchor: 'a lei exige ao menos 30% de candidatas por partido', observation: 'Regra de candidatura não garante resultado.', conclusion: 'Formal × material explica a sub-representação.' },
    ],
    scenes: [
      { kind: 'pick', case: 'voto a três horas da aldeia', options: [['Igualdade formal', 'direito escrito'], ['Igualdade material', 'condição de exercer'], ['Cidadania regulada', 'direito preso à carteira']] },
      { kind: 'gap', law: 'pedido pela LAI', practice: 'contratos em 20 dias' },
      { kind: 'steps', steps: ['30% de candidatas', 'menos recursos', 'poucas eleitas'] },
    ],
  },
  'theme-citizenship': {
    topic: 'Analisando Tema de Redação: Cidadania e Poder', question: 'Por que o jovem participa pouco?', relation: 'recorte → formação e canal → ações que removem barreiras',
    states: [
      { label: 'Recorte', section: 'Delimitação', anchor: 'a redação passou dois parágrafos criticando a corrupção dos políticos', observation: 'Assunto vizinho, sem explicar a pouca participação.', conclusion: 'Cada parágrafo responde à pergunta do tema.' },
      { label: 'Argumentos', section: 'Argumentos possíveis', anchor: 'a estudante de dezesseis anos tirou o título, mas não sabe o que faz um vereador', observation: 'Falta formação; o canal exclui quem trabalha.', conclusion: 'O cidadão e a instituição, duas frentes.' },
      { label: 'Intervenção', section: 'Intervenção', anchor: 'simulações de sessões legislativas', observation: 'Nenhuma ação depende de os jovens “se interessarem mais”.', conclusion: 'Retire um elemento e veja a proposta empobrecer.' },
    ],
    scenes: [
      { kind: 'restrict', words: ['jovens', 'desafios'], off: 'corrupção em geral' },
      { kind: 'args', args: ['formação: o que faz?', 'canal: audiência às 14h'] },
      { kind: 'elements', values: ['MEC e TREs', 'oficinas no ensino médio', 'simulações legislativas', 'aproximar os jovens', 'visitas às câmaras'] },
    ],
  },
  'rep-culture': {
    topic: 'Incrementando o Repertório: Arte, Cultura e Relações Sociais', question: 'Quem lucra, e quem segue desvalorizado?', relation: 'conceito pela relação de poder + marco com tensão + recorte certo',
    states: [
      { label: 'Conceito', section: 'Conceitos-chave', anchor: 'a grife vende como tendência o turbante', observation: 'O objeto é o mesmo; a relação de poder define o conceito.', conclusion: 'Apropriação não é qualquer uso.' },
      { label: 'Marco', section: 'Marcos e políticas', anchor: 'o samba de roda é registrado como patrimônio imaterial, mas os mestres envelhecem sem aprendizes', observation: 'Reconhecimento sem transmissão.', conclusion: 'Use o marco com sua contradição.' },
      { label: 'Adaptação', section: 'Recortes prováveis', anchor: 'o estudante usou a Lei Rouanet num tema sobre o apagamento da memória indígena', observation: 'O marco não explica o mecanismo do apagamento.', conclusion: 'Marco certo no recorte errado tangencia.' },
    ],
    scenes: [
      { kind: 'pick', case: 'turbante na vitrine e na rua', options: [['Apropriação', 'o poder decide quem lucra'], ['Intercâmbio', 'troca sem assimetria'], ['Indústria cultural', 'fórmula vendida em série']] },
      { kind: 'gap', law: 'registro do Iphan', practice: 'mestres sem aprendizes' },
      { kind: 'steps', steps: ['Lei Rouanet', 'memória indígena', 'não explica'] },
    ],
  },
  'theme-culture': {
    topic: 'Analisando o Tema de Redação: Arte, Cultura e Relações Sociais', question: 'O que impede o acesso?', relation: 'democratizar → barreira material e simbólica → ação para cada uma',
    states: [
      { label: 'Recorte', section: 'Delimitação', anchor: 'a redação dedicou dois parágrafos à beleza da arte', observation: 'Concorda com o tema sem explicar a desigualdade.', conclusion: 'Elogiar a arte não é analisar o acesso.' },
      { label: 'Argumentos', section: 'Argumentos possíveis', anchor: 'não sabe se pode aplaudir entre os movimentos', observation: 'Distância de um lado; códigos desconhecidos do outro.', conclusion: 'Material e simbólica pedem soluções diferentes.' },
      { label: 'Intervenção', section: 'Intervenção', anchor: 'exposições itinerantes em escolas e centros comunitários', observation: 'Levar a obra e formar o público.', conclusion: 'Retire um elemento e veja a proposta empobrecer.' },
    ],
    scenes: [
      { kind: 'restrict', words: ['democratizar', 'caminhos'], off: 'beleza da arte' },
      { kind: 'args', args: ['material: duas conduções', 'simbólico: aplaudir?'] },
      { kind: 'elements', values: ['secretarias de cultura', 'levar a programação', 'exposições itinerantes', 'reduzir a distância', 'visita por semestre'] },
    ],
  },
  'rep-media': {
    topic: 'Incrementando o Repertório: Mídia e Sociedade', question: 'Que mecanismo explica o que circula?', relation: 'conceito pelo mecanismo + marco com tensão + recorte certo',
    states: [
      { label: 'Conceito', section: 'Conceitos-chave', anchor: 'o vídeo indignado tem dez vezes mais visualizações que a correção', observation: 'Três conceitos, três explicações para a mesma diferença.', conclusion: 'Escolha o que descreve o mecanismo cobrado.' },
      { label: 'Marco', section: 'Marcos e dados', anchor: 'o aplicativo gratuito de lanterna pede acesso à agenda de contatos', observation: 'A LGPD exige finalidade; o pedido revela o produto.', conclusion: 'O dado do usuário é o pagamento.' },
      { label: 'Adaptação', section: 'Recortes prováveis', anchor: 'o estudante usou agenda-setting num tema sobre vazamento de dados pessoais', observation: 'Destaque de pautas não explica exploração de dados.', conclusion: 'Conceito pelo mecanismo do recorte.' },
    ],
    scenes: [
      { kind: 'pick', case: 'vídeo indignado × correção', options: [['Economia da atenção', 'indignação rende tempo'], ['Câmara de eco', 'circula entre quem concorda'], ['Agenda-setting', 'define sobre o que pensar']] },
      { kind: 'gap', law: 'LGPD: finalidade', practice: 'lanterna quer contatos' },
      { kind: 'steps', steps: ['agenda-setting', 'vazamento de dados', 'mecanismo errado'] },
    ],
  },
  'theme-media': {
    topic: 'Analisando Tema de Redação: Mídia e Sociedade', question: 'Que danos a desinformação causa, e como combater sem censura?', relation: 'impactos → circulação e leitor → transparência e formação',
    states: [
      { label: 'Recorte', section: 'Delimitação', anchor: 'a redação definiu fake news por três parágrafos', observation: 'Definição certa; a proposta pedia consequências.', conclusion: 'O tema vira pergunta antes do plano.' },
      { label: 'Argumentos', section: 'Argumentos possíveis', anchor: 'o áudio alarmista sobre a vacina chega a cem grupos antes do almoço', observation: 'A plataforma premia o medo; o leitor não checa a fonte.', conclusion: 'Nem só o usuário, nem só a plataforma.' },
      { label: 'Intervenção', section: 'Intervenção', anchor: 'relatórios periódicos sobre os critérios de recomendação', observation: 'Tornar visível o critério sem remover opinião.', conclusion: 'Retire um elemento e veja a proposta empobrecer.' },
    ],
    scenes: [
      { kind: 'restrict', words: ['impactos', 'saúde pública'], off: 'definir fake news' },
      { kind: 'args', args: ['circulação: engajamento', 'leitor: sem checagem'] },
      { kind: 'elements', values: ['Congresso Nacional', 'exigir relatórios', 'lei de transparência', 'controle público', 'semestrais'] },
    ],
  },
  'banca-rules': {
    ...R2_TEXT,
    topic: 'A Dissertação no Vestibular: Mitos e Verdades', question: 'A mesma frase serve a todas as bancas?', relation: 'três cláusulas da proposta + regra do edital + fecho de cada banca',
    states: [
      { label: 'Contrato', section: 'O que a banca pede', anchor: 'o candidato escreveu um texto elegante sobre tecnologia num tema que pedia os efeitos das telas sobre o sono de adolescentes', observation: 'A frase bonita cumpriu uma cláusula e falhou em duas.', conclusion: 'Cumpra tema, gênero e comando antes de caprichar na frase.' },
      { label: 'Mito', section: 'Mitos comuns', anchor: 'a estudante cortou um bom exemplo porque acreditava que parágrafo de desenvolvimento não pode passar de sete linhas', observation: 'A regra inventada cortou o desenvolvimento.', conclusion: 'Antes de obedecer a uma regra, procure-a no edital.' },
      { label: 'Bancas', section: 'Diferenças entre bancas', anchor: 'Cabe ao Ministério da Educação, por meio de formação continuada, capacitar professores para mediar o uso de celulares em sala', observation: 'O mesmo parágrafo final muda de valor em cada banca.', conclusion: 'A banca decide o que o fecho precisa fazer.' },
    ],
    scenes: [
      { kind: 'check', text: 'texto elegante sobre tecnologia', items: [['Tema: telas e sono', false, 'falou de tecnologia em geral'], ['Gênero: dissertação', true, 'cumprido'], ['Comando: os efeitos', false, 'nenhum efeito analisado']] },
      { kind: 'versions', context: 'parágrafo com um exemplo de nove linhas', options: [['Regra inventada', 'cortar: “no máximo sete linhas”', 'perde o desenvolvimento avaliado'], ['Regra do edital', 'manter: o limite é o texto inteiro', 'no Enem, até sete linhas no texto zera']] },
      { kind: 'versions', context: 'Ministério capacita professores (celulares)', options: [['Enem', 'intervenção exigida na competência 5', 'cumpre, se detalhar um elemento'], ['Fuvest', 'fecho esperado: reflexão da coletânea', 'não erra, mas não fecha a reflexão'], ['Unicamp', 'carta à direção da escola', 'erra o interlocutor da proposta']] },
    ],
  },
  'competency-score': {
    ...R2_TEXT,
    topic: 'O que se Avalia na Dissertação: Competências e Habilidades', question: 'Onde a nota cai, e o que a devolve?', relation: 'cinco camadas + 0 a 200 sem compensação + frase de ligação',
    states: [
      { label: 'Camadas', section: 'As cinco competências do Enem', anchor: 'Segundo Bauman, vivemos tempos líquidos, por isso a evasão escolar aumenta', observation: 'A mesma frase vai bem numa competência e mal em outra.', conclusion: 'Cada competência lê outra camada do parágrafo.' },
      { label: 'Soma', section: 'Como as notas se compõem', anchor: 'o governo deve investir em educação', observation: 'Gramática no máximo não compensa projeto e proposta fracos.', conclusion: 'A soma premia a regularidade nos cinco.' },
      { label: 'Detalhe', section: 'O que separa as notas altas', anchor: 'esse direito existe só no papel', observation: 'A frase de ligação transforma menção em aplicação.', conclusion: 'Procure onde falta explicação, não enfeite.' },
    ],
    scenes: [
      { kind: 'check', text: '“Segundo Bauman… a evasão aumenta”', items: [['C1 norma', true, 'nenhum desvio'], ['C2 repertório', false, 'citado, sem aplicação'], ['C3 argumento', false, 'causa sem explicação'], ['C4 coesão', false, 'um único conectivo']] },
      { kind: 'score', base: [200, 160, 200, 160, 200], defects: [['2º argumento repete o 1º', 2, 80], ['proposta sem meio nem fim', 4, 120]] },
      { kind: 'versions', context: 'Constituição × abandono escolar', options: [['Versão A', 'garante a educação, mas jovens abandonam', 'lado a lado: menção'], ['Versão B', 'trabalho à tarde: direito só no papel', 'mecanismo explicado: aplicação']] },
    ],
  },
  'idea-cut': {
    ...R2_TEXT,
    topic: 'Organizando as Ideias: Brainstorm e Mind Maps', question: 'O que fica no mapa, e em que ordem?', relation: 'plano em quatro linhas + perguntas + corte por critério',
    states: [
      { label: 'Plano', section: 'Antes de escrever', anchor: 'o desperdício resulta mais da cadeia de distribuição que da casa do consumidor', observation: 'Tese, dois argumentos e conclusão em quatro linhas.', conclusion: 'O plano à vista é o teste de cada frase.' },
      { label: 'Perguntas', section: 'Brainstorm dirigido', anchor: 'o tomate amassado na caixa de baixo', observation: 'Cada pergunta abre outra parte do problema.', conclusion: 'Pergunte antes de julgar.' },
      { label: 'Seleção', section: 'Mapa mental e seleção', anchor: 'a fome no mundo” sai porque desloca o tema para a escala global', observation: 'Fora do recorte, conselho e repetição saem do mapa.', conclusion: 'Dois ramos dominados valem mais que quatro nomeados.' },
    ],
    scenes: [
      { kind: 'sequence', items: [['Tese', 'a cadeia desperdiça, não a casa'], ['Argumento 1', 'perdas no transporte e no varejo'], ['Argumento 2', 'descarte pela aparência'], ['Conclusão', 'logística e doação']] },
      { kind: 'pick', case: 'desperdício de alimentos no Brasil', options: [['Causas', 'caminhão sem refrigeração'], ['Efeitos', 'lixo orgânico que libera metano'], ['Atores', 'produtor, varejo, consumidor, Estado'], ['Exemplos', 'o tomate amassado na caixa de baixo'], ['Áreas', 'Geografia da logística']] },
      { kind: 'cut', items: [['a fome no mundo', 'outro recorte'], ['o consumidor deveria ter consciência', 'conselho'], ['preço mais alto', 'cabe no ramo 1'], ['logística: caminhão sem frio', null], ['padrão estético: alimento “feio”', null]] },
    ],
  },
  'text-project': {
    ...R2_TEXT,
    topic: 'Projeto de Texto em Favor da Progressão Textual', question: 'Cada parágrafo responde ao “e daí?” do anterior?', relation: 'função por parágrafo + elo causal novo + ordem com critério',
    states: [
      { label: 'Projeto', section: 'O que é projeto de texto', anchor: 'o trabalhador da periferia gasta horas no trajeto', observation: 'Quatro frases, quatro funções encadeadas.', conclusion: 'Nenhuma frase troca de lugar sem perder sentido.' },
      { label: 'Avanço', section: 'Progressão e repetição', anchor: 'o trânsito em São Paulo é caótico', observation: 'Outro exemplo repete; outra causa avança.', conclusion: 'Progressão é um elo novo na cadeia causal.' },
      { label: 'Ordem', section: 'Ordem dos argumentos', anchor: 'vai da causa estrutural à escolha política', observation: 'A ordem dos argumentos prepara a intervenção.', conclusion: 'Sequência com critério, não de inspiração.' },
    ],
    scenes: [
      { kind: 'sequence', items: [['Introdução', 'horas no trajeto da periferia'], ['D1', 'solo central caro expulsa'], ['D2', 'prioridade ao carro'], ['Conclusão', 'moradia perto e ônibus livre']] },
      { kind: 'versions', context: 'D1 mostrou: há demora no trajeto', options: [['Repete', '“Além disso, o trânsito em SP é caótico”', 'mesma ideia, outro exemplo'], ['Avança', '“Essa demora não é acaso: vias para carros”', 'causa nova: elo na cadeia']] },
      { kind: 'steps', steps: ['causa estrutural: solo caro', 'escolha política: o carro', 'intervenção: transporte coletivo'] },
    ],
  },
  'repertoire-link': {
    ...R2_TEXT,
    topic: 'Repertório: o Diferencial de Redações de Sucesso', question: 'A referência trabalha no argumento ou só aparece?', relation: 'pertinência ao mecanismo + frase de ligação + ficha pelo mecanismo',
    states: [
      { label: 'Pertinência', section: 'O que conta como repertório', anchor: 'obriga empresas com cem ou mais empregados a reservar de 2% a 5% das vagas', observation: 'A lei ilumina o mecanismo; o conceito vago pede ligação.', conclusion: 'Repertório é conhecimento que trabalha.' },
      { label: 'Ligação', section: 'Repertório produtivo x decorativo', anchor: 'Como dizia Aristóteles, o homem é um animal político', observation: 'Sem a frase de ligação, a referência é enfeite.', conclusion: 'Apague a referência: o argumento sente falta?' },
      { label: 'Ficha', section: 'Como construir', anchor: 'a lei garante a entrada e não a condição', observation: 'O mecanismo guardado serve a outros recortes.', conclusion: 'Guarde o item pelo mecanismo, não pelo assunto.' },
    ],
    scenes: [
      { kind: 'pick', case: 'inclusão de pessoas com deficiência no trabalho', options: [['Lei de Cotas', 'obrigação × contratação real'], ['Dignidade em Kant', 'de quem? ameaçada por quê?']] },
      { kind: 'versions', context: 'empresas e pessoas com deficiência', options: [['Decorativo', 'Aristóteles: “animal político”', 'trocar o autor não muda nada'], ['Produtivo', 'a cota garante a entrada, não a carreira', 'retirar a lei derruba o argumento']] },
      { kind: 'steps', steps: ['Lei 8.213/1991: cotas', 'mecanismo: entrada sem condição', 'serve à Lei 12.711/2012'] },
    ],
  },
  'axis-to-cut': {
    ...R2_TEXT,
    caption: 'Os temas do Enem citados são os enunciados oficiais; os demais exemplos são autorais.',
    topic: 'Qual Será o Tema deste Ano: Grandes Eixos Temáticos', question: 'Qual é o recorte, e onde está a tensão?', relation: 'eixo amplo → recorte com três marcas → tensão discutível',
    states: [
      { label: 'Eixos', section: 'Os eixos recorrentes', anchor: 'Democratização do acesso ao cinema no Brasil', observation: 'O tema real é um recorte estreito do eixo.', conclusion: 'Prepare o eixo; responda ao recorte.' },
      { label: 'Kit', section: 'Como preparar por eixo', anchor: 'garante gratuidade do registro civil de nascimento aos reconhecidamente pobres', observation: 'O direito escrito e a barreira de exercê-lo saem do mesmo kit.', conclusion: 'O kit se reorganiza conforme a pergunta.' },
      { label: 'Recorte', section: 'Recorte é diferente de eixo', anchor: 'a permanência de estudantes de baixa renda nas universidades públicas', observation: 'Objeto e sujeito estreitam o eixo; o assunto vizinho sai.', conclusion: 'Sem tensão, o recorte só descreve.' },
    ],
    scenes: [
      { kind: 'pick', case: 'eixo → tema do Enem', options: [['2019', 'cultura → acesso ao cinema'], ['2021', 'cidadania → registro civil'], ['2023', 'trabalho e gênero → cuidado']] },
      { kind: 'gap', law: 'certidão gratuita', practice: 'cartório distante' },
      { kind: 'restrict', words: ['permanência', 'baixa renda'], off: 'importância da educação' },
    ],
  },
  'fit-levels': {
    ...R2_TEXT,
    topic: 'Diferentes Graus de Adequação à Proposta', question: 'A tese responde ao núcleo da proposta?', relation: 'fuga, tangência ou adequação + recorte em cada parágrafo + relação entre os elementos',
    states: [
      { label: 'Níveis', section: 'Os três níveis', anchor: 'A luz das telas e as notificações noturnas atrasam o sono dos adolescentes', observation: 'Só uma tese tem objeto, sujeito e efeito.', conclusion: 'Telas, adolescentes e sono: as três marcas.' },
      { label: 'Parágrafos', section: 'O que garante adequação', anchor: 'a luz das telas reduz a produção de melatonina', observation: 'Mecanismo biológico e social, ambos no recorte.', conclusion: 'Cada parágrafo depende do tema.' },
      { label: 'Vínculo', section: 'Sinais de risco', anchor: 'o boato sobre efeitos colaterais chega antes da informação oficial', observation: 'Dois elementos presentes, relação ausente.', conclusion: 'Escreva a frase que liga os dois.' },
    ],
    scenes: [
      { kind: 'versions', context: 'tema: telas × sono de adolescentes', options: [['Fuga', '“A violência nas escolas cresce”', 'outro assunto: pode zerar'], ['Tangência', '“A tecnologia transformou a sociedade”', 'eixo amplo: nota rebaixada'], ['Adequação', '“Luz e notificações atrasam o sono”', 'objeto, sujeito e efeito']] },
      { kind: 'args', args: ['biológico: melatonina', 'social: apps que prendem'] },
      { kind: 'versions', context: 'desinformação × cobertura vacinal', options: [['Lado a lado', 'D1 boatos | D2 queda da vacinação', 'dois assuntos vizinhos'], ['Ligados', 'o boato chega antes e adia a vacina', 'núcleo da proposta atendido']] },
    ],
  },
  'theme-border': {
    ...R2_TEXT,
    topic: 'Tangenciamento e Fuga: a Fronteira do Tema', question: 'Em que frase o texto perde o núcleo?', relation: 'núcleo marcado → subida ao eixo → última frase de volta ao recorte',
    states: [
      { label: 'Fronteira', section: 'Definindo a fronteira', anchor: 'o núcleo é permanência', observation: 'Mesmo eixo, perguntas diferentes.', conclusion: 'Marque o núcleo antes de escrever a tese.' },
      { label: 'Subida', section: 'Como o tangenciamento acontece', anchor: 'Países desenvolvidos investem mais em educação.', observation: 'Cada frase generaliza um pouco mais.', conclusion: 'A primeira frase está no recorte; a última, no eixo.' },
      { label: 'Âncora', section: 'Como evitar', anchor: 'A permanência depende, portanto, de conciliar estudo e sustento.', observation: 'A última frase volta ao núcleo pedido.', conclusion: 'Leia só as últimas frases: elas respondem ao tema?' },
    ],
    scenes: [
      { kind: 'versions', context: 'núcleo: permanência no ensino médio', options: [['Qualidade', 'a qualidade da educação em geral', 'tangencia: mesmo eixo'], ['Vestibular', 'o ensino superior e o vestibular', 'perto da fuga: outra etapa'], ['Permanência', 'trabalho precoce, currículo distante', 'responde ao núcleo']] },
      { kind: 'drift', items: ['adolescentes abandonam o médio', 'educação é fundamental', 'países investem mais', 'valorizar o ensino'] },
      { kind: 'versions', context: 'última frase do parágrafo', options: [['Antes', '“o Brasil precisa valorizar o ensino”', 'termina no eixo'], ['Depois', '“conciliar estudo e sustento”', 'termina no recorte']] },
    ],
  },
  'genre-voice': {
    ...R2_TEXT,
    topic: 'Gêneros e sua Relação com a Estrutura do Texto', question: 'Quem fala, a quem e para quê?', relation: 'mesma tese + situação de produção + interlocução nos argumentos',
    states: [
      { label: 'Corpo', section: 'Gênero determina estrutura', anchor: 'Senhora secretária de Cultura', observation: 'O conteúdo fica; voz e destinatário mudam.', conclusion: 'O gênero decide quem fala, a quem e para quê.' },
      { label: 'Situação', section: 'Bancas que variam o gênero', anchor: 'vai discursar na formatura', observation: 'Quatro dados do enunciado definem as escolhas.', conclusion: 'Sem a situação de produção, o texto não cumpre a proposta.' },
      { label: 'Interlocução', section: 'Adaptação', anchor: 'a biblioteca fechada no sábado é uma biblioteca fechada sempre', observation: 'Vocativo sozinho não faz a carta.', conclusion: 'Dirija-se ao destinatário dentro do argumento.' },
    ],
    scenes: [
      { kind: 'versions', context: 'tese: biblioteca aberta aos sábados', options: [['Dissertação', '“amplia o acesso de quem trabalha”', 'leitor universal, impessoal'], ['Carta aberta', '“Senhora secretária, pedimos…”', 'vocativo, nós e apelo'], ['Artigo', '“Passei três sábados diante da porta”', 'voz de quem assina']] },
      { kind: 'sequence', items: [['Quem fala', 'estudante do ensino médio'], ['Para quem', 'colegas, professores, famílias'], ['Para quê', 'manter o grêmio estudantil'], ['Suporte', 'discurso lido em voz alta']] },
      { kind: 'versions', context: 'argumento: o horário exclui quem trabalha', options: [['Moldura', '“Senhora,” + frase impessoal', 'dissertação com vocativo'], ['Carta de fato', '“para nós, fechada sempre”', 'o destinatário entra no argumento']] },
    ],
  },
  'classic-blocks': {
    ...R2_TEXT,
    topic: 'Estrutura Clássica do Texto Dissertativo', question: 'Cada bloco cumpre sua função ligada à tese?', relation: 'introdução com tese → quatro tempos → retomada sem novidade',
    states: [
      { label: 'Introdução', section: 'Introdução', anchor: 'O problema não está na falta de pessoas aptas', observation: 'Contexto numa frase, tese com dois eixos na outra.', conclusion: 'Sem a tese, a introdução é só notícia.' },
      { label: 'Tempos', section: 'Desenvolvimento', anchor: 'o doador é mobilizado pela urgência', observation: 'Tópico, fato, explicação e retomada em frases distintas.', conclusion: 'Sem a explicação, o fato fica solto.' },
      { label: 'Conclusão', section: 'Conclusão', anchor: 'convertê-la de gesto emergencial em hábito informado', observation: 'Retomada e intervenção sobre as duas causas.', conclusion: 'Tudo o que fecha foi preparado antes.' },
    ],
    scenes: [
      { kind: 'sequence', items: [['Contexto', 'estoque cai em feriados'], ['Tese', 'doação esporádica e desinformada'], ['Eixo 1', 'regularidade'], ['Eixo 2', 'informação sobre aptidão']] },
      { kind: 'sequence', items: [['Tópico', 'depende de campanhas'], ['Fato', 'a fila cresce e some'], ['Explicação', 'urgência, não hábito'], ['Retomada', 'cada feriado, uma emergência']], drop: { index: 2, label: 'Retirar a explicação', without: 'Sem o terceiro tempo, o fato fica solto: nada diz por que ele importa.', with: 'Quatro tempos: o fato vira argumento pela explicação.' } },
      { kind: 'elements', values: ['Ministério da Saúde', 'doação agendada', 'lembretes periódicos', 'estoques estáveis', 'esclarecer a aptidão'] },
    ],
  },
  'thesis-promise': {
    ...R2_TEXT,
    topic: 'Parágrafo de Introdução: Delimitando a Opinião', question: 'A introdução promete algo verificável?', relation: 'afirmar em vez de descrever + teste da discordância + anúncio cumprido',
    states: [
      { label: 'Promessa', section: 'A função da introdução', anchor: 'preocupa especialistas, famílias e governos', observation: 'Descrever não cria promessa; afirmar cria.', conclusion: 'Uma boa introdução cria uma promessa verificável.' },
      { label: 'Formulação', section: 'Como formular a tese', anchor: 'Será que as crianças comem mal?', observation: 'Constatação e pergunta não têm o que defender.', conclusion: 'Se ninguém pode discordar, ainda não há tese.' },
      { label: 'Anúncio', section: 'Anunciar os argumentos', anchor: 'Esse quadro decorre de dois fatores', observation: 'O anúncio vira roteiro e compromisso.', conclusion: 'Desenvolva na ordem e com os termos prometidos.' },
    ],
    scenes: [
      { kind: 'versions', context: 'obesidade infantil no Brasil', options: [['Descreve', '“preocupa especialistas e famílias”', 'nada a cobrar do texto'], ['Afirma', 'ultraprocessados + cidade sem brincar', 'dois eixos a cumprir']] },
      { kind: 'versions', context: 'alguém razoável poderia discordar?', options: [['Constatação', '“a alimentação é importante”', 'não: ninguém discorda'], ['Pergunta', '“será que as crianças comem mal?”', 'a posição fica com o leitor'], ['Afirmação', 'publicidade + cantinas sem regra', 'sim: há o que provar']] },
      { kind: 'versions', context: 'anunciou: publicidade e cantinas', options: [['Cumpre', 'D1 publicidade, D2 cantinas', 'projeto mantido'], ['Desvia', 'D1 sedentarismo, D2 genética', 'projeto abandonado']] },
    ],
  },
  'context-door': {
    ...R2_TEXT,
    topic: 'Parágrafo de Introdução: como Contextualizar', question: 'O contexto leva ao recorte, e cabe na metade?', relation: 'porta mais curta + até metade do parágrafo + teste da troca de tema',
    states: [
      { label: 'Portas', section: 'Tipos de contextualização', anchor: 'a mesma rampa que serve ao cadeirante serve ao carrinho de bebê e ao idoso', observation: 'Cinco portas para o mesmo recorte.', conclusion: 'Escolha a porta que chega mais rápido ao recorte.' },
      { label: 'Proporção', section: 'Proporção', anchor: 'Desde a Antiguidade, as pessoas com deficiência foram excluídas', observation: 'Contexto demais espreme a tese.', conclusion: 'Contexto até a metade do parágrafo.' },
      { label: 'Pertinência', section: 'Pertinência', anchor: 'Vivemos em uma sociedade cada vez mais globalizada e tecnológica', observation: 'Frase que abre qualquer redação é enchimento.', conclusion: 'Quanto mais depende do recorte, mais pertinente.' },
    ],
    scenes: [
      { kind: 'pick', case: 'acessibilidade urbana', options: [['Histórica', 'LBI de 2015 × calçadas'], ['Conceitual', 'usar o espaço com autonomia'], ['Comparativa', 'a rampa serve a todos'], ['Factual', 'a calçada termina num degrau'], ['Alusiva', 'o direito à cidade (Lefebvre)']] },
      { kind: 'share', options: [['Desproporcional', 0.85, 'hoje, a acessibilidade é um desafio'], ['Proporcional', 0.4, 'calçadas e transporte: direito vira promessa']] },
      { kind: 'versions', context: 'trocado o tema, a frase ainda serve?', options: [['Genérica', '“sociedade globalizada e tecnológica”', 'serve a qualquer tema: enchimento'], ['Pertinente', '“a LBI, de 2015, garantiu acessibilidade”', 'só abre este tema']] },
    ],
  },
  'closing-synthesis': {
    ...R2_TEXT,
    topic: 'Conclusão por Síntese ou Retomada da Tese', question: 'O fecho mostra o que os argumentos, juntos, revelam?', relation: 'argumentos convergem → síntese que articula → tese transformada',
    states: [
      { label: 'Convergência', section: 'Função da conclusão', anchor: 'precisa mostrar o que as duas partes, juntas, revelam', observation: 'Salário e prestígio convergem no fecho.', conclusion: 'A conclusão diz o que a introdução ainda não podia.' },
      { label: 'Síntese', section: 'Síntese', anchor: 'os salários são baixos e o professor é desvalorizado socialmente', observation: 'Listar põe lado a lado; articular mostra o ciclo.', conclusion: 'Síntese é a última operação da argumentação.' },
      { label: 'Retomada', section: 'Retomada da tese', anchor: 'romper o ciclo que faz de um a justificativa para a falta do outro', observation: 'Promessa na introdução, resultado no fecho.', conclusion: 'O fecho soa como chegada, não como volta.' },
    ],
    scenes: [
      { kind: 'args', args: ['D1: salário afasta', 'D2: autoridade questionada'] },
      { kind: 'versions', context: 'salário baixo + desprestígio', options: [['Lista', '“salários baixos e desvalorização”', 'lado a lado: memória'], ['Articula', '“um alimenta o outro”: o ciclo', 'relação nova: compreensão']] },
      { kind: 'versions', context: 'introdução: salário e desprestígio afastam', options: [['Fraca', '“Assim,” + a mesma frase', 'volta ao ponto de partida'], ['Transformada', '“romper o ciclo”', 'chegada, com percurso']] },
    ],
  },
  'closing-effect': {
    ...R2_TEXT,
    topic: 'Conclusão: Sumarização, Focalização e Expressividade', question: 'Que final o texto precisa deixar na memória?', relation: 'três estratégias + intervenção primeiro + imagem com lastro',
    states: [
      { label: 'Estratégias', section: 'Três estratégias', anchor: 'o tomate recusado por ser torto', observation: 'O mesmo texto admite três finais com efeitos diferentes.', conclusion: 'Escolha pelo que deve ficar na memória.' },
      { label: 'Combinação', section: 'Combinando', anchor: 'Só assim o tomate torto deixará de ser lixo para virar refeição.', observation: 'A intervenção ocupa o meio; a imagem, a última frase.', conclusion: 'Garanta a proposta antes do fecho expressivo.' },
      { label: 'Lastro', section: 'Cuidados com o efeito', anchor: 'a esperança é a última que morre', observation: 'Imagem plantada no texto condensa; ditado importado enfeita.', conclusion: 'Recurso sem lastro é decoração.' },
    ],
    scenes: [
      { kind: 'versions', context: 'argumentos: logística e padrão estético', options: [['Sumarizar', 'nasce antes de chegar à mesa', 'mostra o caminho percorrido'], ['Focalizar', 'o padrão estético: descarte por escolha', 'hierarquiza as causas'], ['Expressar', 'o mesmo lixo, num país com fome', 'imagem que condensa']] },
      { kind: 'elements', values: ['Ministério da Agricultura', 'financiar câmaras frias', 'crédito a cooperativas', 'reduzir perdas', 'varejo doa o fora do padrão'] },
      { kind: 'versions', context: 'última frase do texto', options: [['Ditado', '“a esperança é a última que morre”', 'sem lastro: serve a qualquer texto'], ['Imagem', '“o tomate torto”', 'plantada no D2: condensa o argumento']] },
    ],
  },
  'model-marks': {
    ...R2_TEXT,
    topic: 'Redações Nota 1000: Trunfos a Inspirar', question: 'Que procedimento se transfere, sem copiar a frase?', relation: 'traços por competência → marcação analítica → método, não frase',
    states: [
      { label: 'Traços', section: 'O que elas têm em comum', anchor: 'permanece invisível porque não é pago nem contado', observation: 'Tese, repertório aplicado e conectivo em sequência.', conclusion: 'Regularidade nos cinco, não brilho isolado.' },
      { label: 'Marcação', section: 'Como estudá-las', anchor: 'numere os tempos de cada parágrafo de desenvolvimento', observation: 'Quatro marcações revelam o método.', conclusion: 'O procedimento não depende do tema.' },
      { label: 'Cópia', section: 'O que não copiar', anchor: 'o pacto social não explicava nada sobre caminhões sem refrigeração', observation: 'A abertura decorada vira enfeite em outro recorte.', conclusion: 'Guarde o procedimento, nunca a frase.' },
    ],
    scenes: [
      { kind: 'marks', lines: ['O cuidado sustenta a economia, mas', 'permanece invisível: não é pago nem contado.', 'Federici: o que chamam de amor é trabalho', 'não pago, como o da mulher após o expediente.', 'Esse acúmulo, por sua vez, explica a saída…'], marks: [['Tese', 1, 'contraste interno: embora sustente, é invisível'], ['Repertório', 3, 'referência aplicada a um caso concreto'], ['Conectivo', 4, '“por sua vez” anuncia a consequência']] },
      { kind: 'sequence', items: [['Sublinhar', 'a tese'], ['Numerar', 'os quatro tempos de cada parágrafo'], ['Circular', 'os conectivos'], ['Ligar', 'cada repertório ao seu argumento']] },
      { kind: 'versions', context: 'tema: desperdício de alimentos', options: [['Copiar', 'abertura decorada: Hobbes e o pacto', 'não explica o recorte'], ['Transferir', 'conceito que explique o mecanismo', 'a introdução chega ao recorte']] },
    ],
  },
} satisfies Record<string, WritingConfig>;
export type WritingOperationId = keyof typeof WRITING_OPERATIONS;

const ink = 'var(--vs-ink)', wine = 'var(--vs-burgundy)', paper = 'var(--vs-paper)';
const ELEMENTS = ['Agente', 'Ação', 'Meio', 'Finalidade', 'Detalhamento'];

function Pick({ options, children, label = 'Escolha o conceito' }: { options: string[]; children: (pick: number) => React.ReactNode; label?: string }) {
  const [pick, setPick] = useState(0);
  return <>
    <div className="lf-conditions" role="group" aria-label={label}>
      {options.map((name, i) => <button key={name} type="button" className="lf-inline-control" aria-pressed={pick === i} onClick={() => setPick(i)}>{name}</button>)}
    </div>
    {children(pick)}
  </>;
}
/** A seta aponta para a fatia do botão escolhido. A posição era fixa em três
 *  colunas e, com as cinco perguntas do brainstorm, saía do viewBox. */
const slotX = (pick: number, count: number) => 20 + (520 / count) * (pick + 0.5);

function Check({ text, items }: { text: string; items: [string, boolean, string][] }) {
  const met = items.filter(([, ok]) => ok).length;
  return <Drawing label={`${text}: ${met} de ${items.length} cumpridos`}>
    <Box x={20} y={10} w={520} strong>{text}</Box>
    {items.map(([label, ok, note], i) => <g key={label}>
      <path d={ok ? `M28 ${77 + i * 34}l7 7 13-15` : `M28 ${70 + i * 34}l16 16m0-16-16 16`} fill="none" stroke={ok ? ink : wine} strokeWidth="3"/>
      <text x="60" y={84 + i * 34} fill={ink} fontSize="15" fontWeight="700">{label}</text>
      <text x="270" y={84 + i * 34} fill={ok ? ink : wine} fontSize="15">{note}</text>
    </g>)}
    <Line x={20} y={222}>{`${met} de ${items.length} cumpridos`}</Line>
  </Drawing>;
}
/** Os níveis vão de 40 em 40 e não se compensam: a barra de uma competência
 *  só sobe quando o defeito dela é corrigido, e o total é a soma simples. */
function Score({ base, defects }: { base: number[]; defects: [string, number, number][] }) {
  const [on, setOn] = useState(defects.map(() => true));
  const values = base.map((value, c) => value - defects.reduce((loss, [, comp, amount], i) => loss + (on[i] && comp === c ? amount : 0), 0));
  const total = values.reduce((sum, value) => sum + value, 0);
  const open = defects.filter((_, i) => on[i]).map(([label]) => label);
  return <>
    <div className="lf-conditions" role="group" aria-label="Defeitos do texto">
      {defects.map(([label], i) => <button key={label} type="button" className="lf-inline-control" aria-pressed={on[i]} onClick={() => setOn(on.map((v, j) => j === i ? !v : v))}>{label}</button>)}
      <p className="lf-verdict" role="status">{open.length ? `Total ${total} de 1000. Ainda pesa: ${open.join('; ')}.` : `Total ${total} de 1000: os dois defeitos corrigidos devolveram os pontos.`}</p>
    </div>
    <Drawing label={`Notas por competência: ${values.join(', ')}; total ${total}`}>
      <path d="M30 176h500" stroke={ink} strokeWidth="1.5"/>
      {values.map((value, c) => <g key={c}>
        <rect x={50 + c * 98} y={176 - value * 0.7} width="56" height={value * 0.7} fill={paper} stroke={value < base[c] ? wine : ink} strokeWidth={value < base[c] ? 3 : 1.5}/>
        <text x={56 + c * 98} y={168 - value * 0.7} fill={ink} fontSize="15" fontWeight="700">{value}</text>
        <text x={62 + c * 98} y={196} fill={ink} fontSize="15">C{c + 1}</text>
      </g>)}
      <Line x={20} y={226}>{`total ${total}: sem compensação entre competências`}</Line>
    </Drawing>
  </>;
}
function Sequence({ items, drop }: { items: [string, string][]; drop?: { index: number; label: string; without: string; with: string } }) {
  const [dropped, setDropped] = useState(false);
  return <>
    {drop && <div className="lf-conditions" role="group" aria-label="Partes do parágrafo">
      <button type="button" className="lf-inline-control" aria-pressed={dropped} onClick={() => setDropped(!dropped)}>{drop.label}</button>
      <p className="lf-verdict" role="status">{dropped ? drop.without : drop.with}</p>
    </div>}
    <Drawing label={items.map(([role, text], i) => dropped && drop?.index === i ? `${role}: ausente` : `${role}: ${text}`).join('; ')}>
      <path d={`M140 ${36}V${36 + (items.length - 1) * 54}`} stroke={wine} strokeWidth="3"/>
      {items.map(([role, text], i) => {
        const gone = dropped && drop?.index === i;
        return <g key={role}>
          <circle cx="140" cy={36 + i * 54} r="6" fill={gone ? paper : wine} stroke={wine} strokeWidth="2"/>
          <text x="20" y={41 + i * 54} fill={ink} fontSize="15" fontWeight="700">{role}</text>
          <rect x="160" y={14 + i * 54} width="380" height="44" rx="7" fill={paper} stroke={gone ? wine : ink} strokeWidth={gone ? 2.5 : 1.5} strokeDasharray={gone ? '6 5' : undefined}/>
          <text x="172" y={42 + i * 54} fill={ink} fontSize="16">{gone ? '—' : text}</text>
        </g>;
      })}
    </Drawing>
  </>;
}
/** Cortar é a decisão que a fila pedia ver: antes, os ramos do mapa ficavam
 *  todos juntos. O motivo do corte aparece ao lado de cada item riscado. */
function Cut({ items }: { items: [string, string | null][] }) {
  const [cut, setCut] = useState(false);
  let order = 0;
  return <>
    <div className="lf-conditions" role="group" aria-label="Seleção do mapa">
      <button type="button" className="lf-inline-control" aria-pressed={cut} onClick={() => setCut(!cut)}>Aplicar o critério</button>
      <p className="lf-verdict" role="status">{cut ? `Ficam ${items.filter(([, why]) => !why).length} ramos, em ordem; os outros saem com o motivo.` : `${items.length} ideias, ainda sem critério de corte.`}</p>
    </div>
    <Drawing label={cut ? `Mapa depois do corte: ${items.filter(([, why]) => !why).map(([text]) => text).join(', ')}` : `Mapa com ${items.length} ideias`}>
      {items.map(([text, why], i) => {
        const y = 10 + i * 45;
        const out = cut && why;
        if (!out && !why) order += 1;
        return <g key={text} opacity={out ? 0.6 : 1}>
          <rect x="20" y={y} width="340" height="36" rx="6" fill={paper} stroke={cut && !why ? wine : ink} strokeWidth={cut && !why ? 3 : 1.5}/>
          <text x="32" y={y + 24} fill={ink} fontSize="15">{text}</text>
          {out && <path d={`M28 ${y + 19}h324`} stroke={wine} strokeWidth="2.5"/>}
          {cut && <text x="374" y={y + 24} fill={out ? wine : ink} fontSize="15" fontWeight={out ? 400 : 700}>{out ? `sai: ${why}` : `${order}º ramo`}</text>}
        </g>;
      })}
    </Drawing>
  </>;
}
function Drift({ items }: { items: string[] }) {
  return <Drawing label={`Do recorte ao eixo: ${items.join(' → ')}`}>
    {items.map((item, i) => <Box key={item} x={20 + i * 64} y={6 + i * 45} w={300} strong={i === 0}>{item}</Box>)}
    <Arrow d="M30 202h500m-12-8 12 8-12 8"/>
    <Line x={20} y={224}>recorte</Line>
    <Line x={490} y={224}>eixo</Line>
  </Drawing>;
}
function Share({ options }: { options: [string, number, string][] }) {
  return <Pick label="Proporção da introdução" options={options.map(([name]) => name)}>
    {pick => {
      const [name, context, thesis] = options[pick];
      const split = 20 + 520 * context;
      return <Drawing label={`${name}: contexto ocupa ${Math.round(context * 100)}% do parágrafo`}>
        <rect x="20" y="40" width={split - 20} height="48" fill={paper} stroke={ink} strokeWidth="1.5"/>
        <rect x={split} y="40" width={540 - split} height="48" fill={paper} stroke={wine} strokeWidth="3"/>
        <text x="32" y="70" fill={ink} fontSize="15">contexto</text>
        {540 - split >= 50 && <text x={split + 10} y="70" fill={ink} fontSize="15" fontWeight="700">tese</text>}
        <path d="M280 26v76" stroke={wine} strokeWidth="2" strokeDasharray="5 5"/>
        <text x="252" y="20" fill={ink} fontSize="14">metade</text>
        <Line x={20} y={140}>{`tese: “${thesis}”`}</Line>
        <Line x={20} y={180}>{context > 0.5 ? 'o contexto passa da metade e espreme a tese' : 'contexto até a metade: a tese tem espaço'}</Line>
        <Line x={20} y={222}>{name.toLowerCase()}</Line>
      </Drawing>;
    }}
  </Pick>;
}
function Marks({ lines, marks }: { lines: string[]; marks: [string, number, string][] }) {
  return <Pick label="Marcas da leitura analítica" options={marks.map(([label]) => label)}>
    {pick => {
      const [label, line, note] = marks[pick];
      return <Drawing label={`${label}: ${note}`}>
        {lines.map((text, i) => <text key={text} x="30" y={30 + i * 30} fill={ink} fontSize="16" fontWeight={i === line ? 700 : 400}>{text}</text>)}
        <path d={`M30 ${36 + line * 30}h460`} stroke={wine} strokeWidth="3"/>
        <Line x={20} y={194}>{`${label}: ${note}`}</Line>
        <Line x={20} y={224}>procedimento, não frase</Line>
      </Drawing>;
    }}
  </Pick>;
}
/** Os cinco elementos da competência 5 como condições. A nota sobe por
 *  elemento válido, e por isso o desenho mostra a vaga vazia de cada um. */
function Elements({ values }: { values: string[] }) {
  const [on, setOn] = useState(ELEMENTS.map(() => true));
  const count = on.filter(Boolean).length;
  const missing = ELEMENTS.filter((_, i) => !on[i]).map(name => name.toLowerCase());
  return <>
    <div className="lf-conditions" role="group" aria-label="Elementos da intervenção">
      {ELEMENTS.map((name, i) => <button key={name} type="button" className="lf-inline-control" aria-pressed={on[i]} onClick={() => setOn(on.map((v, j) => j === i ? !v : v))}>{name}</button>)}
      <p className="lf-verdict" role="status">{count === 5 ? 'Cinco elementos válidos: proposta completa.' : `${count} de 5: falta ${missing.join(', ')}. Cada elemento ausente deixa de pontuar.`}</p>
    </div>
    <Drawing label={`Intervenção com ${count} de 5 elementos`}>
      {ELEMENTS.map((name, i) => <g key={name} opacity={on[i] ? 1 : 0.45}>
        <text x="20" y={30 + i * 36} fill={ink} fontSize="15" fontWeight="700">{name}</text>
        <rect x="150" y={10 + i * 36} width="390" height="28" rx="6" fill={paper} stroke={on[i] ? ink : wine} strokeWidth={on[i] ? 1.5 : 2.5} strokeDasharray={on[i] ? undefined : '6 5'}/>
        <text x="162" y={30 + i * 36} fill={ink} fontSize="15">{on[i] ? values[i] : '—'}</text>
      </g>)}
      <Arrow d={`M20 196h${(count / 5) * 520}`} active={count > 0}/>
      <Line x={20} y={222}>{count === 5 ? 'proposta completa' : `${count} de 5 elementos`}</Line>
    </Drawing>
  </>;
}
function WritingScene({ scene, label }: { scene: Scene; label: string }) {
  switch (scene.kind) {
    case 'pick': return <Pick options={scene.options.map(([name]) => name)}>
      {pick => <Drawing label={`${label}: ${scene.options[pick][0]}`}><Box x={20} y={30} w={520}>{scene.case}</Box><Arrow key={pick} d={`M${slotX(pick, scene.options.length)} 80v40`}/><Box x={20} y={128} w={520} strong>{scene.options[pick][1]}</Box><Line x={20} y={222}>{scene.options[pick][0].toLowerCase()}</Line></Drawing>}
    </Pick>;
    case 'gap': return <Drawing label={label}><Box x={20} y={50} w={230}>{scene.law}</Box><Box x={310} y={50} w={230} strong>{scene.practice}</Box><path d="M255 72h50" stroke={wine} strokeWidth="3" strokeDasharray="6 6"/><Line x={20} y={140}>o escrito</Line><Line x={310} y={140}>o que acontece</Line><Arrow d="M135 160q140 40 270 0"/><Line x={20} y={222}>a distância é o argumento</Line></Drawing>;
    case 'steps': return <Drawing label={label}>{scene.steps.map((step, i) => <Box key={step} x={20} y={20 + i * 62} w={340 + i * 60} strong={i === scene.steps.length - 1}>{step}</Box>)}<Arrow d="M40 66v12m0 50v12"/><Line x={20} y={222}>um passo de cada vez</Line></Drawing>;
    case 'restrict': return <Drawing label={label}><rect x="20" y="20" width="520" height="70" rx="8" fill={paper} stroke={ink} strokeWidth="2"/>{scene.words.map((word, i) => <g key={word}><rect x={40 + i * 250} y="38" width="220" height="34" rx="6" fill="none" stroke={wine} strokeWidth="3"/><text x={52 + i * 250} y="61" fill={ink} fontSize="16" fontWeight="700">{word}</text></g>)}<Box x={20} y={120} w={300}>{scene.off}</Box><path d="M20 142h300" stroke={wine} strokeWidth="3"/><Arrow d="M330 142h60"/><Line x={400} y={148}>tangencia</Line><Line x={20} y={222}>as palavras restringem o tema</Line></Drawing>;
    case 'args': return <Drawing label={label}><Box x={20} y={30} w={250}>{scene.args[0]}</Box><Box x={290} y={30} w={250}>{scene.args[1]}</Box><Arrow d="M145 80q60 60 120 70M415 80q-60 60 -120 70"/><Box x={190} y={150} w={180} strong>tese</Box><Line x={20} y={222}>duas dimensões, não uma repetida</Line></Drawing>;
    case 'elements': return <Elements values={scene.values}/>;
    case 'versions': return <Pick label="Escolha a versão" options={scene.options.map(([name]) => name)}>
      {pick => {
        const [name, text, verdict] = scene.options[pick];
        return <Drawing label={`${label}: ${name}, ${verdict}`}><Box x={20} y={20} w={520}>{scene.context}</Box><Arrow key={pick} d={`M${slotX(pick, scene.options.length)} 70v34`}/><Box x={20} y={110} w={520} strong>{text}</Box><Line x={20} y={190}>{`→ ${verdict}`}</Line><Line x={20} y={226}>{name.toLowerCase()}</Line></Drawing>;
      }}
    </Pick>;
    case 'check': return <Check text={scene.text} items={scene.items}/>;
    case 'score': return <Score base={scene.base} defects={scene.defects}/>;
    case 'sequence': return <Sequence items={scene.items} drop={scene.drop}/>;
    case 'cut': return <Cut items={scene.items}/>;
    case 'drift': return <Drift items={scene.items}/>;
    case 'share': return <Share options={scene.options}/>;
    case 'marks': return <Marks lines={scene.lines} marks={scene.marks}/>;
  }
}

export function WritingOperation({ id }: { id: WritingOperationId }) {
  const config = WRITING_OPERATIONS[id];
  // Componente estável por capítulo: recriá-lo a cada render remontaria a cena
  // e apagaria a escolha feita nos botões de conceito e de elementos.
  const Scene = React.useMemo(() => function WritingStateScene({ state }: { state: number }) {
    // A chave por estado zera a escolha interna: dois estados seguidos com
    // versões reaproveitariam o índice escolhido no anterior, e um índice 2
    // num estado de duas versões não existe.
    return <WritingScene key={state} scene={config.scenes[state]} label={config.states[state].observation}/>;
  }, [config]);
  const extra: Partial<WritingConfig> = config;
  return <OperationWorkshop id={id} config={config} Scene={Scene}
    manuscript={extra.manuscript ?? 'Repertório e recorte se provam no texto, não no nome citado.'}
    caption={extra.caption ?? 'Casos e propostas autorais, escritos para o exercício. Não são redações reais nem gabaritos oficiais.'}/>;
}
export function writingOperationInstrument(id: WritingOperationId) {
  const config = WRITING_OPERATIONS[id];
  const extra: Partial<WritingConfig> = config;
  return function WritingOperationBoard(props: BoardProps) {
    const pair = boardPair(props);
    const first = props.map.nodes[1] ?? props.map.nodes[0];
    const second = props.map.nodes[2] ?? props.map.nodes.at(-1);
    return <BoardShell title={config.topic} kicker="Oficina de redação" subtitle={config.question}
      condition={{ label: 'Operação', value: 'Caso autoral' }} sceneFirst
      ariaLabel={`Oficina de redação: ${props.map.title}`} emphasis={pair.emphasis}
      scene={<WritingOperation id={id}/>}
      left={{ label: STAGE_LABEL[first?.stage ?? 'conceito'], headline: first?.label ?? config.topic, detail: first?.excerpt ?? config.question, formula: config.relation }}
      right={{ label: STAGE_LABEL[second?.stage ?? 'aplicacao'], headline: second?.label ?? config.topic, detail: second?.excerpt ?? config.question, formula: extra.formula ?? 'recorte → argumento → proposta' }}
      leftState={pair.leftState} rightState={pair.rightState} leftSelected={pair.leftSelected} rightSelected={pair.rightSelected} onSelectLeft={pair.selectLeft} onSelectRight={pair.selectRight}
      closing={extra.closing ?? 'Na redação, o repertório vale pelo que explica do recorte.'}/>;
  };
}

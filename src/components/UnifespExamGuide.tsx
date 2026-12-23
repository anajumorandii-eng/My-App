import { examsForBoard, lastPastExam } from '../data/examCalendar';
import { formatLocalDate } from '../features/availability/time';
import { studyBoardProfiles } from '../data/studyProtocols';

const stages = [
  {
    title: 'ENEM 2026',
    rules: 'A UNIFESP converte a pontuação bruta da parte objetiva do ENEM para uma escala de 0 a 100, sem aplicar a TRI. Esse componente vale um terço da nota final.',
    practice: 'Ao corrigir um simulado, anote os acertos por área e separe os erros de conteúdo, interpretação e tempo. Refaça as questões erradas sem consultar a solução e registre qual pista do enunciado deveria ter orientado a resposta.',
  },
  {
    title: '17 de dezembro · Português, Inglês e Redação',
    rules: 'Das 13h às 17h. São 15 questões de Português, 10 de Inglês e uma redação em português. As objetivas somam até 25 pontos e a redação vale até 50. A soma é multiplicada por 100/75.',
    practice: 'Experimente 100 minutos para as objetivas, 110 para a redação e 30 para revisão e transcrição. Nas objetivas, localize o trecho que sustenta a alternativa e marque para revisão as dúvidas que dependem de releitura. Na redação, formule a tese antes do rascunho, vincule cada argumento a ela e confira se o texto responde ao recorte da proposta.',
  },
  {
    title: '18 de dezembro · Conhecimentos Específicos',
    rules: 'Das 13h às 17h. São 20 questões analítico-expositivas, cinco por disciplina. Cada questão vale de 0 a 4 pontos. O total é multiplicado por 100/80.',
    practice: 'Experimente 20 minutos para ler os comandos e definir a ordem, 200 para resolver e 20 para revisar. Responda cada subitem separadamente e confira se a conclusão responde ao verbo do comando.',
  },
];

export function UnifespExamGuide() {
  const source = studyBoardProfiles.find((profile) => profile.board === 'Unifesp')!.source;
  const past = examsForBoard('Unifesp').length === 0 ? lastPastExam('Unifesp') : undefined;

  return (
    <details className="border-y border-[var(--line)] py-3">
      <summary className="cursor-pointer text-sm font-semibold">Guia aprofundado · Medicina UNIFESP 2027</summary>
      <div className="mt-4 space-y-4 text-sm leading-relaxed">
        {past && <p className="font-semibold">As datas deste ciclo já passaram (última prevista: {formatLocalDate(past.date)}). Use as regras como referência de treino e confira o próximo edital, porque elas podem mudar.</p>}
        {stages.map((stage) => (
          <section key={stage.title} className="space-y-2">
            <h4 className="font-semibold">{stage.title}</h4>
            <p>{stage.rules}</p>
            <p>{stage.practice}</p>
          </section>
        ))}
        <section className="space-y-2">
          <h4 className="font-semibold">Como escrever as respostas discursivas</h4>
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Biologia.</strong> Use o dado do gráfico ou experimento, explique o mecanismo e mostre como ele produz o resultado observado.</li>
            <li><strong>Química.</strong> Escreva a equação ou relação que justifica o cálculo. Mostre as conversões e interprete o resultado nas condições do enunciado.</li>
            <li><strong>Física.</strong> Declare o princípio usado, defina o sentido das grandezas e confira unidades e sinais antes de interpretar o resultado.</li>
            <li><strong>Matemática.</strong> Defina as incógnitas e restrições, registre as etapas decisivas e verifique quais soluções satisfazem o problema.</li>
          </ul>
          <p>Na correção do simulado, marque em cada subitem se faltou responder ao comando, usar um dado, justificar uma etapa ou fechar a conclusão. Reescreva a resposta inteira após identificar a lacuna.</p>
        </section>
        <section className="space-y-2">
          <h4 className="font-semibold">Pontuação, habilitação e desempate</h4>
          <p>A nota final é a média simples das três notas na escala de 0 a 100. Com 80 no ENEM, 20 acertos e 40 pontos na redação, o primeiro dia fica em 80. Com 56 pontos brutos nas específicas, o segundo dia fica em 70. A média fica em 76,667.</p>
          <p>O edital exige presença em todas as provas, nota maior que zero em cada prova, inclusive na redação própria, e média mínima de 50 para habilitação. A classificação segue a ordem das notas. Em caso de empate, a ordem é específicas, redação, objetiva do ENEM, questões de Biologia e maior idade.</p>
        </section>
        <section className="space-y-2">
          <h4 className="font-semibold">Como usar as provas de 2022 a 2026</h4>
          <p>Na classificação das cinco edições, compreensão de texto apareceu em 52 de 52 questões classificadas em Inglês. Em Português, entendimento de texto foi o assunto principal de 37 de 63 questões. Comece a revisão de linguagens pelos textos completos e confira quais erros também envolvem gramática, vocabulário ou inferência.</p>
          <p>Use uma edição para diagnosticar tempo e lacunas, treine os subitens que errou em edições anteriores e guarde uma prova completa para simular os dois dias. As contagens descrevem as edições analisadas.</p>
          <a className="underline" href="/analises/incidencia/unifesp/relatorio.md" download>Baixar a análise histórica e conferir os cadernos</a>
        </section>
        <a className="underline" href={source} target="_blank" rel="noreferrer">Consultar o edital oficial · itens 5 e 6</a>
      </div>
    </details>
  );
}

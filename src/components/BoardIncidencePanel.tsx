import {useEffect,useMemo,useState} from 'react';
import {boardIncidenceRows,boardInterdisciplinaryPairs,boardPool,loadBoardCorpus,type BoardCorpus,type ResearchBoard} from '../lib/boardIncidence';
import {normalizeIncidenceSubject} from '../lib/fuvestIncidence';
import { UnifespExamGuide } from './UnifespExamGuide';
import { UnifespSubjectGuide } from './UnifespSubjectGuide';
const percent=(value:number)=>(100*value).toLocaleString('pt-BR',{maximumFractionDigits:1})+'%';
export function BoardIncidencePanel({board,subject}:{board:ResearchBoard;subject:string}){
 const [corpus,setCorpus]=useState<BoardCorpus|null>(null),[error,setError]=useState(false),[attempt,setAttempt]=useState(0);
 const [startYear,setStartYear]=useState(2022),[endYear,setEndYear]=useState(2026),[group,setGroup]=useState('');
 const [areas,setAreas]=useState<string[]>([]),[highOnly,setHighOnly]=useState(false),[mode,setMode]=useState<'topic'|'subtopic'>('topic');
 const [query,setQuery]=useState(''),[selected,setSelected]=useState<string[]|null>(null),[visible,setVisible]=useState(12),[visibleQuestions,setVisibleQuestions]=useState(6);
 useEffect(()=>{
  let cancelled=false;setCorpus(null);setError(false);setSelected(null);
  loadBoardCorpus(board).then(data=>{if(cancelled)return;setStartYear(data.years[0]);setEndYear(data.years.at(-1)!);// Abria no primeiro caderno com qualquer item da matéria: em ENEM/Biologia
   // isso era Linguagens, por causa de uma única questão de Biologia ali, e a
   // tela mostrava uma linha só. O grupo padrão é o que mais cobra a matéria.
   const wanted=normalizeIncidenceSubject(subject),counts=new Map<string,number>();
   for(const question of data.questions)if(question.subject===wanted){const paper=data.papers.find(item=>item.id===question.paperId);if(paper)counts.set(paper.group,(counts.get(paper.group)??0)+1);}
   const best=[...counts].sort((a,b)=>b[1]-a[1])[0]?.[0]??data.papers[0].group;
   setGroup(best);setAreas(counts.size?[wanted]:[]);setCorpus(data);}).catch(()=>{if(!cancelled)setError(true);});
  return()=>{cancelled=true;};
 },[board,attempt]);
 const filter={startYear,endYear,group,subjects:areas,highConfidenceOnly:highOnly};
 const view=useMemo(()=>{
  if(!corpus)return null;
  const pool=boardPool(corpus,filter),scheduled=boardPool(corpus,filter,true);
  const normal=(text:string)=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const matches=(text:string)=>normal(text).includes(normal(query));
  const rows=boardIncidenceRows(corpus,filter,mode).filter(row=>!query||matches(`${row.label} ${row.subject}`));
  const byId=new Set(selected??rows.flatMap(row=>row.questionIds));
  const questions=pool.filter(question=>byId.has(question.id)&&(!highOnly||question.confidence==='high')).sort((a,b)=>b.year-a.year||a.number.localeCompare(b.number));
  const papers=corpus.papers.filter(paper=>paper.group===group&&paper.year>=startYear&&paper.year<=endYear);
  return {pool,scheduled,rows,questions,papers,pairs:boardInterdisciplinaryPairs(corpus,filter),uncertain:pool.filter(question=>question.confidence!=='high').length};
 },[corpus,startYear,endYear,group,areas,highOnly,mode,query,selected]);
 const reset=()=>{setSelected(null);setVisible(12);setVisibleQuestions(6);};
 const slug=board.toLowerCase();
 const groupSubjects=(value:string)=>{const counts=new Map<string,number>();if(corpus)for(const question of corpus.questions){const paper=corpus.papers.find(item=>item.id===question.paperId);if(paper?.group===value&&!question.excluded)counts.set(question.subject,(counts.get(question.subject)??0)+1);}return [...counts].sort((a,b)=>b[1]-a[1]);};
 const analysisYears=corpus?.plannedYears??corpus?.years??[];
 const unclassifiedYears=analysisYears.filter(year=>!corpus?.years.includes(year));
 return <section className="ni-panel p-5 space-y-4" aria-labelledby="board-incidence-title">
  <header><p className="text-xs font-mono text-[var(--dim)]">LEITURA DAS PROVAS · {board}</p><h2 id="board-incidence-title" className="font-display text-xl mt-1">Incidência por questão, assunto e formato</h2><p className="text-sm mt-2 text-[var(--dim)]">Cada percentual pertence a esta banca, matéria e grupo de provas. As classificações são editoriais e não estimam a chance de cair nem a dificuldade.</p></header>
  {!corpus&&!error&&<p role="status">Carregando as provas de {board}…</p>}
  {board === 'UNIFESP' && <><UnifespSubjectGuide /><UnifespExamGuide /></>}
  {error&&<div role="alert"><p>Não foi possível carregar esta análise. Nenhum percentual foi estimado.</p><button className="ni-button" onClick={()=>setAttempt(value=>value+1)}>Tentar novamente</button></div>}
  {corpus&&view&&<>
   <div className="grid sm:grid-cols-3 gap-3 text-sm"><p><b>{corpus.questions.length}</b> registros na banca<br/>Questões e propostas de redação</p><p>{view.papers.length?<><b>{view.pool.length}/{view.scheduled.length}</b> válidos neste filtro<br/>Anuladas excluídas da frequência</>:<><b>Sem cobertura neste filtro</b><br/>Sem denominador disponível</>}</p><p><b>{view.papers.length?view.uncertain:'Não avaliado'}</b> {view.papers.length?'classificações com ressalva':'neste filtro'}<br/>Confiança editorial média ou baixa</p></div>
   <p className="text-sm">Cobertura: {corpus.years[0]}–{corpus.years.at(-1)} · {corpus.papers.length} cadernos. {board==='ENEM'?'Aplicação regular impressa, opção Inglês. Cores equivalentes, Espanhol, PPL e reaplicações não são itens adicionais. Contagem de itens não equivale ao peso na TRI.':board==='UNIFESP'?'Sistema Misto: os cadernos próprios são analisados aqui. A participação do ENEM no ingresso não duplica questões como se fossem outra prova da UNIFESP.':'A proposta de redação é uma unidade; os subitens de uma discursiva não são questões extras.'}</p>
   {!!unclassifiedYears.length&&<p className="text-sm" role="note">Anos ainda não classificados: {unclassifiedYears.join(', ')}. Eles não entram nos percentuais nem na recorrência. Rascunhos ficam fora desta análise.</p>}
   <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
    <label>Do vestibular<select className="field block w-full" value={startYear} onChange={event=>{const year=Number(event.target.value);setStartYear(year);if(year>endYear)setEndYear(year);reset();}}>{analysisYears.map(year=><option key={year}>{year}</option>)}</select></label>
    <label>Até o vestibular<select className="field block w-full" value={endYear} onChange={event=>{const year=Number(event.target.value);setEndYear(year);if(year<startYear)setStartYear(year);reset();}}>{analysisYears.map(year=><option key={year}>{year}</option>)}</select></label>
    <label>Grupo da prova<select className="field block w-full" value={group} onChange={event=>{const next=event.target.value;setGroup(next);{const available=new Set(groupSubjects(next).map(([name])=>name));setAreas(current=>current.filter(name=>available.has(name)));}reset();}}>{[...new Set(corpus.papers.map(paper=>paper.group))].map(value=><option key={value} value={value}>{corpus.papers.find(paper=>paper.group===value)!.phase} · {corpus.papers.find(paper=>paper.group===value)!.format==='multiple-choice'?'objetivas':'respostas abertas'}</option>)}</select></label>

    <label>Detalhamento<select className="field block w-full" value={mode} onChange={event=>{setMode(event.target.value as 'topic'|'subtopic');reset();}}><option value="topic">Assunto principal</option><option value="subtopic">Presença de subassuntos</option></select></label>
    <label>Buscar assunto<input type="search" className="field block w-full" value={query} onChange={event=>{setQuery(event.target.value);reset();}}/></label>
   </div>
   {/* Várias matérias ao mesmo tempo: cada linha mantém o denominador da
       própria matéria, então juntar matérias não mistura percentuais. */}
   <fieldset className="text-sm"><legend className="mb-2">Matérias <span className="text-[var(--dim)]">({areas.length?`${areas.length} selecionada${areas.length>1?'s':''}`:'todas'})</span></legend><div className="flex flex-wrap gap-2">
    <button type="button" className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm ${!areas.length?'border-[var(--action-primary)] font-semibold':'border-[var(--line)]'}`} aria-pressed={!areas.length} onClick={()=>{setAreas([]);reset();}}>Todas as matérias</button>
    {groupSubjects(group).map(([name,count])=><label key={name} className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm cursor-pointer ${areas.includes(name)?'border-[var(--action-primary)] font-semibold':'border-[var(--line)]'}`}><input type="checkbox" checked={areas.includes(name)} onChange={event=>{setAreas(current=>event.target.checked?[...current,name]:current.filter(item=>item!==name));reset();}}/>{name} · {count}</label>)}
   </div></fieldset>
   <div className="flex flex-wrap gap-4 text-sm"><label><input type="checkbox" checked={highOnly} onChange={event=>{setHighOnly(event.target.checked);reset();}}/> Somente classificações de alta confiança</label></div>
   <p className="text-xs text-[var(--dim)]">Uma matéria e um assunto principal por item. Subassuntos podem coexistir, portanto seus percentuais não somam 100%. Alta confiança restringe as ocorrências e conserva o denominador. “Não classificado” não significa zero de cobrança. Redação usa denominador próprio.</p>
   <div className="overflow-x-auto max-w-full" tabIndex={0} role="region" aria-label={`Tabela de incidência ${board}`}><table className="w-full text-xs text-left"><caption className="text-left pb-2 font-semibold">{areas.length?areas.join(', '):'Todas as matérias'} · {corpus.papers.find(paper=>paper.group===group)?.phase} · {startYear}–{endYear} · {view.pool.length} questões</caption><thead><tr><th className="p-2">Assunto / matéria</th><th className="p-2">n/N da matéria</th><th className="p-2">%</th><th className="p-2">Edições</th>{analysisYears.filter(year=>year>=startYear&&year<=endYear).map(year=><th className="p-2" key={year}>{year}</th>)}</tr></thead><tbody>
    {view.rows.slice(0,visible).map(row=><tr key={row.id} className="border-b border-[var(--line)] align-top"><th className="p-2 font-normal"><button className="underline text-left" onClick={()=>{setSelected(row.questionIds);setVisibleQuestions(6);}}>{row.label}</button><span className="block text-[var(--dim)]">{row.subject}{row.uncertain?` · ${row.uncertain} com ressalva`:''}</span></th><td className="p-2 font-mono">{row.count}/{row.total}</td><td className="p-2 font-mono">{percent(row.rate)}</td><td className="p-2 font-mono">{row.editions}/{row.observedEditions}</td>{row.annual.map(annual=><td key={annual.year} className="p-2 whitespace-nowrap">{annual.total?`${annual.count}/${annual.total}`:annual.covered?'—':'Não classificado'}</td>)}</tr>)}
   </tbody></table></div>
   {!view.rows.length&&<p>{view.papers.length?'Sem ocorrências classificadas para esta matéria e filtro; isso não a retira do programa.':'Este formato não está classificado no período selecionado. Não há denominador.'}</p>}
   {view.rows.length>visible&&<button className="ni-button" onClick={()=>setVisible(value=>value+20)}>Mostrar mais assuntos</button>}
   {!!view.pairs.length&&<details><summary className="cursor-pointer font-semibold text-sm">Conexões interdisciplinares exigidas</summary><p className="text-xs my-2">Conhecimentos necessários na mesma questão, não simples tema do texto. Pares podem coexistir e não devem ser somados.</p><div className="flex flex-wrap gap-2">{view.pairs.slice(0,16).map(pair=><button className="ni-button text-xs" key={pair.label} onClick={()=>{setSelected(pair.questionIds);setVisibleQuestions(6);}}>{pair.label} · {pair.count}</button>)}</div></details>}
   <div className="space-y-3 border-t border-[var(--line)] pt-4"><h3 className="font-semibold">Questões e estratégia de resolução</h3><p role="status" className="text-xs">{view.questions.length} questões encontradas. {selected&&<button className="underline" onClick={reset}>Limpar seleção</button>}</p>
    {view.questions.slice(0,visibleQuestions).map(question=>{const paper=corpus.papers.find(paper=>paper.id===question.paperId)!;return <details key={question.id} className="border border-[var(--line)] rounded-lg p-3 text-sm"><summary className="cursor-pointer font-semibold">{question.year} · {question.phase} · questão {question.number}<span className="block font-normal mt-1">{question.summary}</span></summary><div className="mt-3 space-y-3"><p><b>Assunto principal:</b> {question.subject} · {question.topic}</p><p><b>Subassuntos:</b> {question.subtopics.join(' · ')}</p><p><b>Justificativa:</b> {question.rationale}</p><p><b>Habilidades:</b> {question.skills.map(skill=>skill.replaceAll('_',' ')).join(' · ')}</p>{!!question.relatedSubjects.length&&<p><b>Integração exigida:</b> {[question.subject,...question.relatedSubjects].join(' ↔ ')}</p>}<div><b>Caminho de resolução:</b><ol className="list-decimal pl-5 mt-2 space-y-1">{question.strategy.map((step,index)=><li key={index}>{step}</li>)}</ol></div><p><b>Erro a evitar:</b> {question.trap}</p><p className="text-xs text-[var(--dim)]">Confiança editorial {question.confidence==='high'?'alta':question.confidence==='medium'?'média':'baixa'}. {question.reviewNote} Estratégia autoral, sem pretensão de reproduzir a rubrica oficial.</p><div className="flex flex-wrap gap-3"><a className="underline" href={`${paper.sourceUrl}#page=${question.page}`} target="_blank" rel="noreferrer">Enunciado da prova · página {question.page}</a>{question.answerKeyUrl&&<a className="underline" href={question.answerKeyUrl} target="_blank" rel="noreferrer">Gabarito / respostas esperadas</a>}</div></div></details>;})}
    {view.questions.length>visibleQuestions&&<button className="ni-button" onClick={()=>setVisibleQuestions(value=>value+12)}>Mostrar mais questões</button>}
   </div>
   <details><summary className="cursor-pointer font-semibold text-sm">Cobertura, fontes e arquivos</summary><div className="mt-3 space-y-3 text-sm"><p>{corpus.reviewType}</p><p className="whitespace-pre-line">{corpus.coverageNote}</p><ul className="space-y-2">{corpus.papers.map(paper=><li key={paper.id}>{paper.year} · {paper.phase} · {paper.classifiedQuestions}/{paper.expectedQuestions} registros · <a className="underline" href={paper.sourceUrl} target="_blank" rel="noreferrer">PDF da prova</a>{!paper.answerKeyUrl?' · Sem espelho público identificado':''}</li>)}</ul><p>As classificações não são oficiais. A quantidade de questões não mede pontos, dificuldade, taxa de acerto ou retorno por minuto. Formatos antigos diferentes continuam separados.</p><div className="flex flex-wrap gap-3">{[['questoes.csv','Baixar questões e estratégias'],['incidencia-assuntos.csv','Baixar incidência por assunto'],['incidencia-subassuntos.csv','Baixar incidência por subassunto'],['corpus.json','Baixar corpus e fontes'],['relatorio.md','Baixar relatório']].map(([file,label])=><a key={file} className="underline" href={`/analises/incidencia/${slug}/${file}`} download>{label}</a>)}</div></div></details>
  </>}
 </section>;
}

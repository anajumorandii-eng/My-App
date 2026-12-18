import type { ExamCycle } from './examCycle';

// Em que ciclo cada baralho de obra é cobrado. Os títulos são os do baralho
// (public/flashcards/obras.json), que nem sempre batem com o catálogo:
// "Caminho das Pedras" no baralho é "Caminho de pedras" na lista da Fuvest.
// Mapear aqui evita reescrever o campo `work`, que é a chave de agrupamento
// e de nenhum progresso salvo, mas aparece para a estudante como está.
// Fonte das listas: server/literary/seedCatalog.ts.
export const OBRA_DECK_CYCLES: Record<string, readonly ExamCycle[]> = {
  // Fuvest
  'Opúsculo Humanitário': ['2027'],
  'Caminho das Pedras': ['2027'],
  'Nebulosas': ['2027', '2028', '2029'],
  'Memórias de Martha': ['2027', '2028'],
  'A Paixão Segundo G.H.': ['2027', '2028'],
  'Geografia': ['2027', '2028', '2029'],
  'Balada de amor ao vento': ['2027', '2028'],
  'Canção para ninar menino grande': ['2027', '2028', '2029'],
  'A visão das plantas': ['2027', '2028', '2029'],
  'Dom Casmurro': ['2029'],
  'Incidente em Antares': ['2029'],
  'Nós Matamos o Cão Tinhoso!': ['2029'],
  'Conselhos à Minha Filha': ['2028', '2029'],
  'João Miguel': ['2028', '2029'],
  // Unicamp/Comvest
  'Memórias Póstumas de Brás Cubas': ['2027', '2028', '2029'],
  'O Quinze': ['2028', '2029'],
  'O Direito à Literatura': ['2028', '2029'],
  'Os Funerais da Mamãe Grande': ['2027', '2028', '2029'],
  'No Seu Pescoço': ['2027', '2028'],
  'Broquéis': ['2029'],
  'Canções Escolhidas (14 letras)': ['2027', '2028', '2029'],
  'Prosas Seguidas de Odes Mínimas': ['2027', '2028'],
  'Vida e Morte de M.J. Gonzaga de Sá': ['2027', '2028'],
  'Quarenta Dias': ['2028', '2029'],
  'Lésbia': ['2029'],
  'Chá do Príncipe': ['2029'],
  'A Vida Não É Útil': ['2027'],
  'Morangos Mofados': ['2027'],
  "Olhos d'Água": ['2027'],
};

/** Obras do baralho cobradas no ciclo; as de listas antigas ficam de fora. */
export function deckWorksForCycle(works: string[], cycle: ExamCycle): string[] {
  return works.filter((work) => OBRA_DECK_CYCLES[work]?.includes(cycle));
}

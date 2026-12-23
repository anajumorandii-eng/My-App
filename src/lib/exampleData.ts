import { mockBacklog, mockErrorLogs, mockMastery } from '../data/mockData';
import type { BacklogItem, ErrorLog, TopicMastery } from '../types';

/**
 * Sem conta, os hooks abrem com estes conjuntos. A comparação é pela referência:
 * o registro que a pessoa altera ou cria durante a demonstração é um objeto novo,
 * então deixa de ser exemplo sozinho. Dado de conta nunca é um destes objetos.
 */
export const isExampleMastery = (item: TopicMastery): boolean => mockMastery.includes(item);
export const isExampleBacklogItem = (item: BacklogItem): boolean => mockBacklog.some((example) => example.id === item.id && example.dateAdded === item.dateAdded);
export const isExampleErrorLog = (log: ErrorLog): boolean => mockErrorLogs.some((example) => example.id === log.id && example.notes === log.notes);

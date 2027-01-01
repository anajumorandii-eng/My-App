import { describe, expect, it } from 'vitest';
import { lerPreferenciasCena, PREFERENCIAS_CENA_PADRAO } from './usePreferenciasCena';

describe('preferências da cena', () => {
  it('volta ao padrão diante de valor desconhecido ou armazenamento corrompido', () => {
    expect(lerPreferenciasCena('{"cor":"neon","rotulos":"sim"}')).toEqual(PREFERENCIAS_CENA_PADRAO);
    expect(lerPreferenciasCena('{nao é json')).toEqual(PREFERENCIAS_CENA_PADRAO);
  });
});

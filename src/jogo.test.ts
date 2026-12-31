import { describe, expect, it } from 'vitest';
import { avaliar, jogar, TABULEIRO_VAZIO, vezDe } from './jogo';

const partida = (...posicoes: number[]) => posicoes.reduce(jogar, TABULEIRO_VAZIO);

describe('jogo da velha', () => {
  it('alterna a vez, começando pelo X', () => {
    expect(vezDe(TABULEIRO_VAZIO)).toBe('X');
    expect(vezDe(partida(0))).toBe('O');
    expect(partida(0, 4).slice(0, 5)).toEqual(['X', null, null, null, 'O']);
  });

  it.each([
    ['linha', [0, 3, 1, 4, 2], 'X'],
    ['coluna', [0, 1, 2, 4, 3, 7], 'O'],
    ['diagonal', [0, 1, 4, 2, 8], 'X'],
  ] as const)('reconhece a vitória em %s', (_, jogadas, vencedor) => {
    expect(avaliar(partida(...jogadas))).toEqual({ fim: true, vencedor });
  });

  it('reconhece o empate', () => {
    expect(avaliar(partida(0, 1, 2, 4, 3, 5, 7, 6, 8))).toEqual({ fim: true, vencedor: null });
  });

  it('dá a vitória a quem fecha a linha na última casa', () => {
    expect(avaliar(partida(0, 1, 2, 3, 4, 5, 7, 6, 8))).toEqual({ fim: true, vencedor: 'X' });
  });

  it('ignora a casa ocupada e recomeça depois do fim', () => {
    const tabuleiro = partida(0);
    expect(jogar(tabuleiro, 0)).toBe(tabuleiro);
    expect(jogar(partida(0, 3, 1, 4, 2), 8)).toBe(TABULEIRO_VAZIO);
  });
});

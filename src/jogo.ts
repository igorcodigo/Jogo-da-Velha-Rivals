export type Jogador = 'X' | 'O';
export type Casa = Jogador | null;
export type Tabuleiro = readonly Casa[];

export type Resultado = { fim: false } | { fim: true; vencedor: Jogador | null };

export const TABULEIRO_VAZIO: Tabuleiro = Array<Casa>(9).fill(null);

const LINHAS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

/** O X começa; depois, a vez alterna. */
export function vezDe(tabuleiro: Tabuleiro): Jogador {
  return tabuleiro.filter(Boolean).length % 2 === 0 ? 'X' : 'O';
}

export function avaliar(tabuleiro: Tabuleiro): Resultado {
  for (const [a, b, c] of LINHAS) {
    const dono = tabuleiro[a];
    if (dono && dono === tabuleiro[b] && dono === tabuleiro[c]) return { fim: true, vencedor: dono };
  }
  return tabuleiro.every(Boolean) ? { fim: true, vencedor: null } : { fim: false };
}

/** Marca a casa. Com a partida encerrada, o toque recomeça; em casa ocupada, nada muda. */
export function jogar(tabuleiro: Tabuleiro, posicao: number): Tabuleiro {
  if (avaliar(tabuleiro).fim) return TABULEIRO_VAZIO;
  if (tabuleiro[posicao]) return tabuleiro;
  return tabuleiro.map((casa, i) => (i === posicao ? vezDe(tabuleiro) : casa));
}

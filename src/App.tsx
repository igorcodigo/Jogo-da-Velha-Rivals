import { useEffect, useState } from 'react';
import { EscolherImagem } from './EscolherImagem';
import { avaliar, jogar, TABULEIRO_VAZIO, type Jogador } from './jogo';

const MENSAGENS: Record<Jogador | 'empate', string> = {
  X: 'X izão ganhou 🗿 ',
  O: 'O Bolinha venceu 🍷',
  empate: 'Deu empate cornos',
};

const TEMPO_ATE_O_AVISO = 800;

export function App() {
  const [tabuleiro, setTabuleiro] = useState(TABULEIRO_VAZIO);
  const [imagens, setImagens] = useState<Partial<Record<Jogador, string>>>({});

  useEffect(() => {
    const resultado = avaliar(tabuleiro);
    if (!resultado.fim) return;
    const espera = setTimeout(() => alert(MENSAGENS[resultado.vencedor ?? 'empate']), TEMPO_ATE_O_AVISO);
    return () => clearTimeout(espera);
  }, [tabuleiro]);

  const trocarImagem = (jogador: Jogador) => (imagem: string) =>
    setImagens((atuais) => ({ ...atuais, [jogador]: imagem }));

  function casa(posicao: number) {
    const jogador = tabuleiro[posicao];
    const imagem = jogador && imagens[jogador];
    return (
      <td key={posicao} onClick={() => setTabuleiro((atual) => jogar(atual, posicao))}>
        {imagem ? <img src={imagem} alt={jogador} /> : jogador}
      </td>
    );
  }

  return (
    <>
      <h1>Jogo da velha</h1>
      <table>
        <tbody>
          {[0, 3, 6].map((inicio) => (
            <tr key={inicio}>{[inicio, inicio + 1, inicio + 2].map(casa)}</tr>
          ))}
        </tbody>
      </table>
      <button className="reset-button" onClick={() => setTabuleiro(TABULEIRO_VAZIO)}>
        Reiniciar partida
      </button>

      <EscolherImagem jogador="X" imagem={imagens.X} onEscolher={trocarImagem('X')} />
      <EscolherImagem jogador="O" imagem={imagens.O} onEscolher={trocarImagem('O')} />
    </>
  );
}

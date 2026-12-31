import type { ChangeEvent } from 'react';
import type { Jogador } from './jogo';

interface Props {
  jogador: Jogador;
  imagem: string | undefined;
  onEscolher: (imagem: string) => void;
}

export function EscolherImagem({ jogador, imagem, onEscolher }: Props) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const arquivo = event.target.files?.[0];
    if (!arquivo) return;
    if (imagem) URL.revokeObjectURL(imagem);
    onEscolher(URL.createObjectURL(arquivo));
  }

  return (
    <div className="file-input-container">
      <label className="file-input-label">
        <span className="file-input-icon">📁</span> Escolher imagem para o {jogador}
        <input type="file" accept="image/*" className="file-input" onChange={handleChange} />
      </label>
      {imagem && <img src={imagem} className="preview-image" alt={`Imagem do ${jogador}`} />}
    </div>
  );
}

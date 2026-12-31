# Jogo da Velha

<!-- repos-pai:inicio -->
> **Repositório pai:** [`Projetos_Em_Inatividade__Arquivos_Inativos_Por_Ano__2024`](https://github.com/igorcodigo/Projetos_Em_Inatividade__Arquivos_Inativos_Por_Ano__2024) — pasta `Projetos_Em_Inatividade/Arquivos_Inativos_Por_Ano/2024`
<!-- repos-pai:fim -->

Jogo da velha para duas pessoas no mesmo aparelho, em que cada uma escolhe a imagem da sua peça. Sem imagem escolhida, valem as letras X e O.

**No ar:** https://igorcodigo.github.io/Jogo-da-Velha-Rivals/

## Como funciona

- **Regras sem estado escondido:** o tabuleiro é a única informação guardada; a vez, a vitória e o empate saem dele (`src/jogo.ts`, com testes).
- **As imagens não saem do aparelho:** são lidas direto no navegador.
- **Tecnologias:** React, TypeScript, Vite e Vitest.

## Rodar no seu computador

```sh
npm install
npm run dev
```

`npm test` roda os testes das regras. Cada push no `main` testa, compila e publica no GitHub Pages.

## Licença / License

Este projeto está licenciado sob a Licença MIT.

"Permission is hereby granted, free of charge, to any person obtaining a copy",
"of this software and associated documentation files (the 'Software'), to deal",
"in the Software without restriction, including without limitation the rights",
"to use, copy, modify, merge, publish, distribute, sublicense, and/or sell",
"copies of the Software, and to permit persons to whom the Software is",
"furnished to do so, subject to the following conditions:",
"",
"The above copyright notice and this permission notice shall be included in all",
"copies or substantial portions of the Software.",
"",
"THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND, EXPRESS OR",
"IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,",
"FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE",
"AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER",
"LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,",
"OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE",
"SOFTWARE."

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Caminho relativo: funciona no GitHub Pages (/Jogo-da-Velha-Rivals/) e em qualquer outra pasta.
  base: './',
  plugins: [react()],
});

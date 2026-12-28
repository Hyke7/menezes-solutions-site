import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { empresa } from './src/data/site';

// O endereço do site fica em src/data/site.ts.
const { origin, pathname } = new URL(empresa.endereco);

export default defineConfig({
  site: origin,
  // No GitHub Pages, o site fica dentro de uma pasta com o nome do repositório.
  base: pathname,
  build: {
    // A página é única, então o CSS vai junto com o HTML e ela aparece mais rápido.
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

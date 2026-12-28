import type { APIRoute } from 'astro';
import { empresa } from '../data/site';

// O sitemap diz ao Google quais páginas existem. Ao criar outra página, inclua aqui.
// O texto vazio é a página inicial.
const paginas = [''];

export const GET: APIRoute = () => {
  const urls = paginas
    .map((pagina) => `  <url><loc>${new URL(pagina, empresa.endereco).href}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};

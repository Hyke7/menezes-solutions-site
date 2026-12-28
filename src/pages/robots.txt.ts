import type { APIRoute } from 'astro';
import { empresa } from '../data/site';

// Autoriza os buscadores a ler o site e indica onde está o sitemap.
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', empresa.endereco).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });

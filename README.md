# Site da Menezes Solutions

Landing page de uma empresa que desenvolve sistemas, sites, landing pages e automações. É um projeto de portfólio, e os contatos exibidos são fictícios.

**Ver o site:** https://hyke7.github.io/menezes-solutions-site/

## Sobre o projeto

- Feito com [Astro](https://astro.build), TypeScript e Tailwind CSS.
- Página estática, com JavaScript só para fechar o menu no celular.
- Imagens em WebP, com vários tamanhos, e fontes hospedadas no próprio projeto. As telas mostradas nas imagens são ilustrativas.
- Textos separados dos componentes, para permitir outros idiomas.
- Navegação por teclado, contraste conferido e respeito a quem desativa animações.
- Desenvolvido com a ajuda do Claude, da Anthropic.

## Rodar no seu computador

Você precisa do [Node.js](https://nodejs.org) 22.23.4 ou mais novo. No terminal, dentro da pasta do projeto:

```sh
npm install      # baixa as ferramentas (só na primeira vez)
npm run dev      # abre o site no endereço que aparecer no terminal
```

Com o `npm run dev` ligado, a página se atualiza sozinha quando você salva um arquivo. Para desligar, use `Ctrl + C`.

## Mudar o conteúdo

| O que mudar | Arquivo |
| --- | --- |
| Telefone, e-mail, redes sociais, endereço do site | `src/data/site.ts` |
| Serviços | `src/data/site.ts` |
| Todos os outros textos | `src/textos/pt-BR.ts` |
| Cores e fontes | `src/styles/global.css` |

### Incluir um serviço

Em `src/data/site.ts`, copie um serviço da lista, cole no final e troque os textos. Use um `id` novo, `formato: 'simples'` e apague a linha `imagem`. Ele aparece depois dos outros serviços.

### Incluir uma rede social

Em `src/data/site.ts`, preencha a lista `redes`:

```ts
redes: [{ nome: 'Instagram', url: 'https://instagram.com/seu-perfil' }],
```

### Incluir a versão em inglês

1. Copie `src/textos/pt-BR.ts` para `src/textos/en.ts` e traduza.
2. Inclua o idioma `en` em `src/textos/index.ts`.
3. Inclua os textos em inglês de cada serviço em `src/data/site.ts`. O verificador aponta os que faltarem.
4. Crie `src/pages/en/index.astro` igual a `src/pages/index.astro`, com `idioma="en"`.
5. Inclua `'en/'` na lista de `src/pages/sitemap.xml.ts`.

## Publicar

A cada `git push` na branch `main`, o GitHub gera o site e publica no GitHub Pages. O passo a passo fica em `.github/workflows/publicar.yml`.

Para usar um domínio próprio, troque `endereco` em `src/data/site.ts` e configure o domínio em **Settings > Pages**.

O WhatsApp e o e-mail do site são fictícios. Para receber contatos de verdade, troque os dois em `src/data/site.ts`.

O ano no rodapé é o da última publicação.

A imagem da prévia do link é `public/og.png`. Se mudar o título da abertura, atualize essa imagem também.

// Lista de idiomas da página. Para incluir o inglês, crie en.ts ao lado de
// pt-BR.ts, com os mesmos campos, e acrescente o idioma aqui.

import { ptBR } from './pt-BR';

export type Textos = typeof ptBR;
export type Idioma = 'pt-BR';

export const textos: Record<Idioma, Textos> = {
  'pt-BR': ptBR,
};

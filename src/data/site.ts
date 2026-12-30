// Dados da empresa e lista de serviços.
// Para trocar um telefone ou incluir um serviço, mexa só neste arquivo.

import type { Idioma } from '../textos';

export const empresa = {
  nome: 'Menezes Solutions',
  // Endereço completo do site, com a barra no final. Ao usar um domínio próprio, troque só aqui.
  endereco: 'https://hyke7.github.io/menezes-solutions-site/',
  whatsapp: {
    // Vazio de propósito: o botão abre o WhatsApp sem destinatário.
    // Para usar um número real, escreva só os números, começando pelo código do país.
    numero: '',
    // Fictício.
    exibicao: '+55 (00) 00000-0000',
  },
  // Fictício.
  email: 'contato@menezes-solutions.example',
  // Exemplo: { nome: 'Instagram', url: 'https://instagram.com/perfil' }
  // Enquanto a lista estiver vazia, a página não mostra redes sociais.
  redes: [] as { nome: string; url: string }[],
};

export interface TextosServico {
  nome: string;
  titulo: string;
  descricao: string;
  paraQuem: string;
  botao: string;
  /** Mensagem que já aparece escrita quando o cliente abre o WhatsApp. */
  mensagem: string;
}

/** Imagens dos serviços, guardadas em src/assets/imagens. */
export type NomeImagem = 'sistemas' | 'landing-pages' | 'sites' | 'automacoes';

export interface Servico {
  id: string;
  /**
   * Como o serviço aparece na página:
   * - destaque: faixa verde de ponta a ponta, com a imagem à direita
   * - comparacao: lado a lado com outro serviço
   * - alternado: fundo claro, com a imagem à esquerda
   * - simples: só texto. Use este ao incluir um serviço novo.
   */
  formato: 'destaque' | 'comparacao' | 'alternado' | 'simples';
  imagem?: NomeImagem;
  textos: Record<Idioma, TextosServico>;
}

export const servicos: Servico[] = [
  {
    id: 'sistemas',
    formato: 'destaque',
    imagem: 'sistemas',
    textos: {
      'pt-BR': {
        nome: 'Sistemas',
        titulo: 'Um sistema que segue o jeito como você trabalha',
        descricao:
          'Cadastros, controles, painéis e relatórios em um só lugar, montados para a rotina da sua empresa. Pode ser um CRM para acompanhar clientes ou um controle interno que hoje vive em planilhas.',
        paraQuem: 'quem depende de planilhas ou usa um sistema que não atende bem.',
        botao: 'Pedir orçamento de sistema',
        mensagem: 'Olá! Vi o site da Menezes Solutions e quero um orçamento de sistema.',
      },
    },
  },
  {
    id: 'landing-pages',
    formato: 'comparacao',
    imagem: 'landing-pages',
    textos: {
      'pt-BR': {
        nome: 'Landing pages',
        titulo: 'Uma página, uma oferta, um botão',
        descricao:
          'Página única que apresenta um produto ou serviço e leva o visitante a entrar em contato.',
        paraQuem: 'quem vai anunciar, lançar ou divulgar uma oferta.',
        botao: 'Pedir orçamento de landing page',
        mensagem: 'Olá! Vi o site da Menezes Solutions e quero um orçamento de landing page.',
      },
    },
  },
  {
    id: 'sites',
    formato: 'comparacao',
    imagem: 'sites',
    textos: {
      'pt-BR': {
        nome: 'Sites',
        titulo: 'Sua empresa inteira, bem apresentada',
        descricao:
          'Site com várias páginas para mostrar quem é a empresa, o que ela oferece e como falar com ela.',
        paraQuem: 'quem precisa de presença profissional na internet.',
        botao: 'Pedir orçamento de site',
        mensagem: 'Olá! Vi o site da Menezes Solutions e quero um orçamento de site.',
      },
    },
  },
  {
    id: 'automacoes',
    formato: 'alternado',
    imagem: 'automacoes',
    textos: {
      'pt-BR': {
        nome: 'Automações',
        titulo: 'Menos copiar e colar no seu dia',
        descricao:
          'Tarefas repetitivas passam a ser feitas automaticamente, e as ferramentas que você usa trocam informações entre si.',
        paraQuem:
          'quem perde tempo copiando dados, enviando mensagens ou montando relatórios à mão.',
        botao: 'Pedir orçamento de automação',
        mensagem: 'Olá! Vi o site da Menezes Solutions e quero um orçamento de automação.',
      },
    },
  },
];

/** Monta o caminho de um arquivo da pasta public, como 'logo.svg'. */
export function arquivo(nome: string): string {
  return new URL(nome, empresa.endereco).pathname;
}

/** Monta o link do WhatsApp com a mensagem já escrita. */
export function linkWhatsApp(mensagem: string): string {
  return `https://wa.me/${empresa.whatsapp.numero}?text=${encodeURIComponent(mensagem)}`;
}

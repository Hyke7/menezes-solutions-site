// Textos da página em português.
// Os textos de cada serviço ficam em src/data/site.ts.

export const ptBR = {
  seo: {
    titulo: 'Menezes Solutions: sistemas, sites e automações',
    descricao:
      'Sistemas sob medida, landing pages, sites e automações para empresas de todos os portes, no Brasil e no exterior. Peça um orçamento pelo WhatsApp.',
    imagem: 'Logo da Menezes Solutions sobre fundo verde-petróleo',
  },

  cabecalho: {
    pularParaConteudo: 'Ir para o conteúdo',
    inicio: 'Menezes Solutions, início da página',
    navegacao: 'Seções da página',
    menu: 'Menu',
    links: [
      { texto: 'Serviços', destino: '#servicos' },
      { texto: 'Como funciona', destino: '#como-funciona' },
      { texto: 'Diferenciais', destino: '#diferenciais' },
      { texto: 'Perguntas', destino: '#perguntas' },
    ],
    botao: 'Pedir orçamento',
  },

  // Mensagem usada nos botões que não são de um serviço específico.
  mensagemGeral: 'Olá! Vi o site da Menezes Solutions e quero pedir um orçamento.',

  abertura: {
    titulo: 'Sistemas, sites e automações feitos para a rotina da sua empresa',
    apoio:
      'Desenvolvemos sistemas sob medida, landing pages, sites e automações para empresas de todos os portes, no Brasil e no exterior.',
    botao: 'Pedir orçamento no WhatsApp',
    prazo: 'Resposta em até 12 horas em dias úteis.',
  },

  servicos: {
    titulo: 'O que podemos fazer pela sua empresa',
    paraQuem: 'Para quem é:',
    comparacao: {
      titulo: 'Landing page ou site?',
      texto:
        'Vai divulgar uma oferta específica? Escolha a landing page. Quer apresentar a empresa e todos os serviços? Escolha o site. Se ficar em dúvida, conte seu objetivo e indicamos o caminho.',
    },
  },

  ilustracoes: {
    legenda: 'Ilustração com dados fictícios.',
    abertura: 'Uma planilha desorganizada se transforma em um painel de pedidos organizado.',
    sistema: 'Tela de um sistema fictício com menu, resumo e lista de pedidos.',
    landing: 'Uma página longa e única, com um botão de contato no final.',
    site: 'Uma página inicial ligada a três outras páginas.',
    automacao: 'Um pedido recebido, com os dados registrados e o aviso enviado em sequência.',
    planilha: ['cliente??', 'ver depois', 'pago?', 'copiar aqui', 'versão final 2', '#REF!'],
    painel: {
      titulo: 'Pedidos',
      menu: ['Clientes', 'Pedidos', 'Tarefas', 'Relatórios'],
      resumo: 'Pedidos por semana',
      linhas: [
        { cliente: 'Cliente Exemplo A', pedido: 'Pedido 001', situacao: 'Entregue', pronto: true },
        { cliente: 'Cliente Exemplo B', pedido: 'Pedido 002', situacao: 'Em andamento', pronto: false },
        { cliente: 'Cliente Exemplo C', pedido: 'Pedido 003', situacao: 'Entregue', pronto: true },
      ],
    },
    fluxo: ['Pedido recebido', 'Dados registrados', 'Aviso enviado'],
  },

  comoFunciona: {
    titulo: 'Do primeiro contato ao projeto no ar',
    etapas: [
      {
        titulo: 'Você entra em contato',
        texto:
          'Mande uma mensagem pelo WhatsApp ou por e-mail. Respondemos em até 12 horas em dias úteis.',
      },
      {
        titulo: 'Entendemos o projeto',
        texto: 'Conversamos sobre o que você precisa resolver e como sua empresa trabalha hoje.',
      },
      {
        titulo: 'Você recebe a proposta',
        texto:
          'Ela descreve o que será entregue e as condições. O projeto só avança com a sua aprovação.',
      },
      {
        titulo: 'Contrato e pagamento',
        texto: 'Assinamos o contrato e o pagamento é feito como combinado na proposta.',
      },
      {
        titulo: 'Construímos e colocamos no ar',
        texto:
          'O projeto é testado antes da entrega e ajustado até chegar ao modelo aprovado na proposta.',
      },
    ],
  },

  diferenciais: {
    titulo: 'O que você pode esperar de nós',
    // O primeiro item aparece maior na página.
    itens: [
      {
        titulo: '30 dias de suporte após a entrega',
        texto:
          'Dúvidas e ajustes sem custo por até 30 dias. Depois desse prazo, o suporte pode ser contratado à parte.',
      },
      {
        titulo: 'Resposta em até 12 horas',
        texto: 'Em dias úteis, sua mensagem não fica esperando mais do que isso.',
      },
      {
        titulo: 'Testado antes de ir ao ar',
        texto:
          'Fazemos ajustes até chegar ao modelo aprovado na proposta. O que for pedido além dela recebe um novo orçamento.',
      },
    ],
  },

  perguntas: {
    titulo: 'Perguntas frequentes',
    itens: [
      {
        pergunta: 'Qual é a diferença entre landing page e site?',
        resposta:
          'A landing page é uma página única, focada em uma oferta e em gerar contatos. O site tem várias páginas e apresenta a empresa e todos os seus serviços.',
      },
      {
        pergunta: 'Quanto custa um projeto?',
        resposta:
          'Depende do que você precisa. O valor e a forma de pagamento vão na proposta, e nada começa sem a sua aprovação.',
      },
      {
        pergunta: 'Preciso saber exatamente o que quero antes de entrar em contato?',
        resposta:
          'Não. Conte qual tarefa ou problema quer resolver. A partir da conversa, montamos a proposta.',
      },
      {
        pergunta: 'E se eu quiser mudar algo durante o projeto?',
        resposta:
          'Ajustes para chegar ao modelo aprovado na proposta fazem parte do projeto. O que for além dela recebe um novo orçamento.',
      },
      {
        pergunta: 'O que acontece depois da entrega?',
        resposta:
          'Você tem até 30 dias de suporte para dúvidas e ajustes, sem custo. Depois desse prazo, o suporte pode ser contratado à parte.',
      },
      {
        pergunta: 'Vocês atendem fora do Brasil?',
        resposta: 'Sim. Atendemos empresas no Brasil e no exterior, por WhatsApp e e-mail.',
      },
    ],
  },

  contato: {
    titulo: 'Conte o que sua empresa precisa',
    texto:
      'Mande uma mensagem com o que você quer resolver. Respondemos em até 12 horas em dias úteis.',
    botao: 'Chamar no WhatsApp',
    email: 'Prefere e-mail? Escreva para',
    assuntoEmail: 'Pedido de orçamento',
  },

  rodape: {
    texto: 'Sistemas, landing pages, sites e automações para empresas no Brasil e no exterior.',
    whatsapp: 'WhatsApp',
    email: 'E-mail',
    redes: 'Redes sociais',
    aviso: 'Projeto de portfólio, com contatos fictícios.',
  },
};

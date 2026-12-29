import { empresa } from './empresa'

/** Página de privacidade, belier.com.br/{slug}/. Os termos do Google Analytics exigem que ela exista e diga como a contagem é feita. */
export const privacidade = {
  slug: 'privacidade',
  link: 'Privacidade',
  titulo: `Privacidade | ${empresa.nome}`,
  resumo: 'O que o site da Bélier conta sobre as visitas, quem faz a contagem, por quanto tempo os dados ficam guardados e como não participar.',
  chamada: 'Privacidade',
  destaque: 'no site da Bélier.',
  abertura: 'Contamos as visitas para saber o que funciona e o que melhorar. Aqui está o que é contado e como não participar.',
  partes: [
    {
      nome: 'O que é contado',
      textos: [
        'As páginas abertas, os botões clicados, o tipo de aparelho, a cidade aproximada e de onde a visita veio, como uma busca no Google ou o Instagram.',
        'Usamos isso só para melhorar o site. Não serve para anúncio e não montamos perfil de ninguém.',
      ],
    },
    {
      nome: 'O que o site não pede',
      textos: [
        'Nome, CPF, telefone ou documento. O site não tem cadastro nem formulário.',
        'Os botões de atendimento abrem o WhatsApp. O que você escreve lá não passa pelo site.',
      ],
    },
    {
      nome: 'Quem faz a contagem',
      textos: [
        'O Google Analytics, um serviço do Google. Ele usa cookies, que são pequenos registros no navegador, para saber se a visita é nova ou um retorno. Os cookies duram até 2 anos, e os dados de cada visita, até 14 meses. O Google pode guardar esses dados fora do Brasil.',
        'Para abrir as páginas, o GitHub, que hospeda o site, e o Google, que fornece as letras, recebem o endereço de internet do seu aparelho.',
      ],
      link: { href: 'https://policies.google.com/technologies/partner-sites?hl=pt-BR', texto: 'Como o Google usa esses dados' },
    },
  ],
  escolha: {
    nome: 'Você decide',
    contando: 'Suas visitas neste navegador entram na contagem.',
    recusada: 'Suas visitas neste navegador não entram na contagem.',
    recusar: 'Não contar minhas visitas',
    voltar: 'Voltar a contar',
  },
  atualizadaEm: '29 de dezembro de 2026',
}

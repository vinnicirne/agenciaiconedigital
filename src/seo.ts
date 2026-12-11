export const siteUrl = 'https://agenciaiconedigital.vercel.app';

export const publicPages = {
  '/': {
    title: 'Criação de Sites, Aplicativos e Sistemas Web | Ícone Digital',
    description: 'A Agência Ícone Digital desenvolve sites, landing pages, aplicativos e sistemas web para empresas. Conheça nossos serviços e solicite um orçamento.',
  },
  '/servicos': {
    title: 'Serviços de Criação de Sites, Apps e Automações | Ícone Digital',
    description: 'Conheça os serviços da Ícone Digital em criação de sites e landing pages, desenvolvimento de aplicativos e sistemas web, tráfego pago e automação com IA.',
  },
  '/criacao-de-sites': {
    title: 'Criação de Sites para Empresas | Agência Ícone Digital',
    description: 'Solicite um orçamento para criar um site institucional ou landing page. Design responsivo, SEO técnico e captação de contatos por formulário ou WhatsApp.',
  },
  '/portfolio': {
    title: 'Portfólio de Aplicativos e Sistemas Web | Ícone Digital',
    description: 'Veja projetos da Agência Ícone Digital, incluindo o aplicativo FéConecta, a plataforma AppiFarma e o Cardápio SaaS.',
  },
  '/sobre': {
    title: 'Sobre a Agência Ícone Digital',
    description: 'Conheça a Agência Ícone Digital, sua equipe e sua abordagem de estratégia, design e desenvolvimento de produtos digitais.',
  },
  '/contato': {
    title: 'Contato e Orçamento para Projetos Digitais | Ícone Digital',
    description: 'Fale com a Agência Ícone Digital para solicitar um orçamento e conversar sobre seu projeto de site, aplicativo, sistema web ou automação.',
  },
};

function isPublicPage(pathname: string): pathname is keyof typeof publicPages {
  return Object.hasOwn(publicPages, pathname);
}

interface PageMetadata {
  title: string;
  robots: string;
  description?: string;
  canonical?: string;
}

export function getPageMetadata(pathname: string): PageMetadata {
  const path = pathname.replace(/\/+$/, '').toLowerCase() || '/';

  if (isPublicPage(path)) {
    return { ...publicPages[path], canonical: `${siteUrl}${path}`, robots: 'index, follow' };
  }

  if (path === '/briefing') {
    return { title: 'Briefing de Projeto | Ícone Digital', robots: 'noindex, follow' };
  }

  return { title: 'Página não encontrada | Ícone Digital', robots: 'noindex, follow' };
}

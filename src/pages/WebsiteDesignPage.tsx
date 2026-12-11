import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const siteOptions = [
  {
    title: 'Site institucional',
    description: 'Apresente a empresa, organize seus serviços em páginas próprias e mostre projetos que ajudem o cliente a decidir. Indicado quando você precisa explicar mais de um serviço ou atender públicos diferentes.',
  },
  {
    title: 'Landing page',
    description: 'Concentre uma oferta em uma página com um objetivo, como receber pedidos de orçamento ou agendar uma conversa. Funciona bem para campanhas e para divulgar um serviço específico.',
  },
];

const questions = [
  {
    title: 'Quanto custa criar um site para minha empresa?',
    answer: 'O orçamento depende do número de páginas, de quem vai preparar o conteúdo e das integrações necessárias. Informe seu serviço principal e como deseja receber os contatos para que a proposta reflita o escopo do projeto.',
  },
  {
    title: 'Posso aproveitar o domínio ou o site que já tenho?',
    answer: 'Sim. Com acesso ao domínio, podemos planejar a publicação no mesmo endereço. Se o site já recebe visitas pelo Google, vale mapear as páginas existentes para manter os links importantes ou redirecioná-los ao novo conteúdo.',
  },
];

export default function WebsiteDesignPage({ onOpenBudget }: { onOpenBudget: () => void }) {
  return (
    <div className="mx-auto max-w-5xl space-y-14 px-6 pb-20 pt-16 sm:pt-24">
      <section aria-labelledby="website-title" className="max-w-3xl space-y-5">
        <Link to="/servicos" className="text-sm font-semibold text-[#00E0FF] hover:underline">
          Todos os serviços
        </Link>
        <h1 id="website-title" className="font-display text-4xl font-black tracking-tight text-white sm:text-6xl">
          Criação de sites para empresas
        </h1>
        <p className="text-base leading-relaxed text-gray-300 sm:text-lg">
          A Ícone Digital desenvolve sites institucionais e landing pages sob medida para apresentar seus serviços e facilitar pedidos de orçamento por formulário ou WhatsApp.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <button type="button" onClick={onOpenBudget} className="inline-flex items-center gap-2 rounded-full bg-[#00E0FF] px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-cyan-300">
            Solicitar orçamento <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
          <Link to="/portfolio" className="text-sm font-semibold text-white underline underline-offset-4">Ver projetos da agência</Link>
        </div>
      </section>

      <section aria-labelledby="website-options" className="space-y-4">
        <h2 id="website-options" className="font-display text-2xl font-bold text-white">Que tipo de site você precisa?</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {siteOptions.map(({ title, description }) => (
            <div key={title} className="space-y-2 rounded-2xl border border-white/10 bg-[#0b0b0b] p-6">
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="text-sm leading-relaxed text-gray-300">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="website-scope" className="max-w-3xl space-y-4">
        <h2 id="website-scope" className="font-display text-2xl font-bold text-white">O que entra no projeto</h2>
        <ul className="list-disc space-y-2 pl-5 text-gray-300">
          <li>Planejamento das páginas e da jornada até o pedido de orçamento.</li>
          <li>Design adaptado para celular e computador.</li>
          <li>Títulos, descrições e estrutura de navegação para facilitar a leitura pelo Google.</li>
          <li>Formulário ou WhatsApp, com testes do fluxo de contato antes da publicação.</li>
        </ul>
      </section>

      <section aria-labelledby="website-questions" className="max-w-3xl space-y-5">
        <h2 id="website-questions" className="font-display text-2xl font-bold text-white">Dúvidas sobre a criação do site</h2>
        {questions.map(({ title, answer }) => (
          <div key={title} className="space-y-2">
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="leading-relaxed text-gray-300">{answer}</p>
          </div>
        ))}
        <Link to="/contato" className="inline-block text-sm font-semibold text-[#00E0FF] hover:underline">Fale com a Ícone Digital sobre seu site</Link>
      </section>
    </div>
  );
}

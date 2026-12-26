import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Proteção Wellcome',
  description: 'Benefícios e controles para inscrições e pagamentos feitos dentro da Wellcome.',
};

const benefits = [
  'Vaga reservada após a confirmação do pagamento, enquanto o anfitrião analisa a inscrição.',
  'Devolução integral se o anfitrião recusar a inscrição.',
  'Registro verificável de pagamento, cancelamento e eventual reembolso.',
  'Saldo do anfitrião retido até 24 horas depois do evento.',
  'Expiração automática de vagas não pagas e promoção por ordem da lista de espera.',
  'Suporte baseado no histórico da transação e das decisões feitas no aplicativo.',
];

export default function WellcomeProtectionPage() {
  return (
    <main className="legal-page">
      <header className="legal-header shell">
        <a className="wordmark footer-wordmark" href="/" aria-label="Voltar para a Wellcome">wellcome<span>.</span></a>
        <a className="legal-back-link" href="/">Voltar ao site</a>
      </header>
      <section className="legal-hero shell" aria-labelledby="protection-title">
        <p className="eyebrow">PROTEÇÃO WELLCOME</p>
        <h1 id="protection-title">Mais segurança quando tudo acontece no app.</h1>
        <p>Controles financeiros e operacionais para participantes e anfitriões.</p>
      </section>
      <article className="legal-content shell">
        <div className="legal-notice">
          <strong>Importante:</strong> a Proteção Wellcome vale para inscrições e pagamentos realizados dentro da plataforma.
        </div>
        <section className="legal-section">
          <h2>O que está incluído</h2>
          {benefits.map((benefit) => <p key={benefit}>• {benefit}</p>)}
        </section>
        <section className="legal-section">
          <h2>Para anfitriões</h2>
          <p>A plataforma organiza inscritos pendentes, aprovados e pagos, protege a capacidade do evento e mostra saldo disponível, retido e o mínimo necessário para saque.</p>
          <p>Depois da primeira venda, condições essenciais do evento ficam protegidas contra alterações, preservando o acordo feito com os participantes.</p>
        </section>
        <section className="legal-section">
          <h2>Pagamentos por fora</h2>
          <p>Transferências, dinheiro ou cobranças combinadas fora da Wellcome não possuem registro financeiro na plataforma. Não conseguimos confirmar esses pagamentos, executar reembolso, analisar disputa ou aplicar a retenção de saldo.</p>
          <p>Se alguém solicitar pagamento por fora, não pague e entre em contato pelo e-mail wellcomeappdesenvolvedor@gmail.com.</p>
        </section>
      </article>
    </main>
  );
}

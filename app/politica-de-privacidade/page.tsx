import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade | Wellcome',
  description: 'Como a Wellcome coleta, usa, compartilha e protege dados pessoais.',
};

const sections = [
  {
    title: '1. Dados que tratamos',
    paragraphs: [
      'Podemos tratar dados de conta e contato, perfil, eventos, inscrições, localização informada, mensagens operacionais, registros de acesso, dados de cobrança e informações necessárias para verificação de identidade.',
      'A verificação pode incluir fotos de documento e selfie. Dados completos de cartão são processados pelo provedor de pagamento e não devem ser armazenados pela Wellcome.',
    ],
  },
  {
    title: '2. Por que usamos esses dados',
    paragraphs: [
      'Usamos dados para executar os serviços solicitados, organizar eventos e inscrições, processar pagamentos e saques, prestar suporte, prevenir fraude, proteger a comunidade, cumprir obrigações legais e exercer direitos.',
      'Quando a lei exigir, solicitaremos consentimento específico. Você pode revogá-lo, sem afetar tratamentos anteriores ou outras bases legais aplicáveis.',
    ],
  },
  {
    title: '3. Compartilhamento',
    paragraphs: [
      'Podemos compartilhar apenas os dados necessários com fornecedores de infraestrutura, autenticação, armazenamento, verificação de identidade, comunicação e pagamentos, incluindo Supabase, AWS e Asaas, além de autoridades quando houver obrigação legal.',
      'Não vendemos dados pessoais. Fornecedores devem tratar os dados conforme suas finalidades contratadas e requisitos de segurança aplicáveis.',
    ],
  },
  {
    title: '4. Retenção e segurança',
    paragraphs: [
      'Mantemos os dados pelo período necessário às finalidades informadas e aos prazos legais, regulatórios, antifraude, de auditoria ou defesa de direitos. Depois disso, eles são excluídos ou anonimizados quando aplicável.',
      'Adotamos controles de acesso, autenticação e registros operacionais. Nenhum sistema é totalmente imune a riscos, e incidentes relevantes serão tratados conforme a legislação.',
    ],
  },
  {
    title: '5. Seus direitos',
    paragraphs: [
      'Você pode solicitar confirmação do tratamento, acesso, correção, informações sobre compartilhamento, revisão, portabilidade quando aplicável, revogação de consentimento e exclusão, respeitadas as hipóteses legais de conservação.',
      'Use a opção de excluir conta no aplicativo ou envie sua solicitação para wellcomeappdesenvolvedor@gmail.com.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="legal-page">
      <header className="legal-header shell">
        <a className="wordmark footer-wordmark" href="/" aria-label="Voltar para a Wellcome">wellcome<span>.</span></a>
        <a className="legal-back-link" href="/">Voltar ao site</a>
      </header>
      <section className="legal-hero shell" aria-labelledby="privacy-title">
        <p className="eyebrow">POLÍTICA DE PRIVACIDADE</p>
        <h1 id="privacy-title">Transparência sobre seus dados.</h1>
        <p>Última atualização: 23 de agosto de 2026. Esta política explica como a Wellcome trata dados pessoais.</p>
      </section>
      <article className="legal-content shell">
        <div className="legal-notice">
          <strong>Resumo:</strong> tratamos os dados necessários para operar a plataforma, proteger a comunidade, processar pagamentos e cumprir obrigações legais.
        </div>
        {sections.map((section) => (
          <section key={section.title} className="legal-section">
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
      </article>
    </main>
  );
}

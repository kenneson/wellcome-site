import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade | Wellcome',
  description: 'Como a Wellcome coleta, usa, compartilha e protege dados pessoais.',
};

const sections = [
  {
    title: '1. Dados que tratamos',
    paragraphs: [
      'Conta e perfil: nome, nome de usuário, e-mail, ocupação, cidade e bairro são obrigatórios para usar sua conta. Telefone, foto, idiomas, restrições alimentares, biografia e outras informações do perfil são opcionais.',
      'Uso da plataforma: eventos, fotos de eventos, inscrições, respostas ao anfitrião, avaliações, denúncias, mensagens do chat, identificador do aparelho usado para enviar notificações e registros de acesso, como o endereço IP.',
      'Localização: a cidade ou o endereço que você informa e, se você autorizar, a localização do aparelho, aproximada ou precisa. Ela serve para mostrar eventos perto de você e, quando você pede, preencher o endereço de um evento que está criando. O app só usa a localização enquanto está aberto, e você pode negar ou retirar a permissão e escolher a cidade manualmente.',
      'Pagamentos e saques: pedimos estes dados só a quem paga, recebe ou saca pelo app. São nome, CPF ou CNPJ, telefone e endereço de cobrança, histórico de pagamentos, chave Pix, saldo e movimentações da carteira e pedidos de saque. Os dados completos do cartão são enviados ao provedor de pagamento, e a Wellcome guarda apenas o nome do titular, a bandeira, a validade, os quatro últimos dígitos e um código do provedor.',
      'Verificação de identidade: fotos do documento e selfie, com comparação do rosto entre as duas imagens. É exigida para receber por eventos e sacar.',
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
      'Podemos compartilhar apenas os dados necessários com fornecedores de infraestrutura, autenticação, armazenamento, verificação de identidade, comunicação e pagamentos, incluindo Supabase (conta, banco de dados e arquivos), AWS (comparação facial), Asaas (pagamentos), Geoapify (busca de endereços), Google (mapas, login e notificações), Apple (login) e Expo (notificações), além de autoridades quando houver obrigação legal.',
      'Outros usuários veem seu perfil público e o que você publica. O anfitrião vê sua inscrição e suas respostas. O endereço exato de um evento só aparece para quem foi autorizado a participar.',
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
        <p>Última atualização: 26 de dezembro de 2026. Esta política explica como a Wellcome trata dados pessoais.</p>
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

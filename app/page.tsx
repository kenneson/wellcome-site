import Image from 'next/image';
import { HostSimulator } from './components/host-simulator';
import { Places } from './components/places';
import { Phone } from './components/phone';
import { Steps } from './components/steps';
import { StoreLinks } from './components/store-links';
import { WaitlistForm } from './components/waitlist-form';
import { appStoreUrl, isLaunched, playStoreUrl, supportEmail } from './lib/site';

const hostFeatures = [
  ['Seu cardápio, seu preço', 'Monte os pratos, escolha a data e diga quantas pessoas cabem. O app guarda o rascunho enquanto você decide.'],
  ['Você escolhe quem entra', 'Aceite inscrições na hora ou aprove uma por uma, com perguntas e restrições alimentares à vista.'],
  ['Check-in pela câmera', 'Leia o QR Code de cada convidado na chegada. Nada de lista no papel.'],
];

const questions = [
  ['o anfitrião não aceitar minha inscrição?', 'O valor pago volta inteiro, pelo mesmo meio de pagamento.'],
  ['eu precisar cancelar?', 'Com 7 dias ou mais de antecedência, a devolução é integral. Com menos de 7 dias, é de metade do valor. Se o anfitrião ainda não aprovou, é sempre integral.'],
  ['eu não quiser abrir a minha casa?', 'Não precisa. Use o salão do condomínio, um espaço alugado ou um lugar público que autorize o encontro.'],
  ['o anfitrião cancelar?', 'Todo mundo que pagou recebe a devolução integral.'],
  ['a mesa já estiver cheia?', 'Você entra na lista de espera, sem pagar nada. Quando abre uma vaga, a fila anda por ordem de chegada.'],
  ['eu não puder comer alguma coisa?', 'Anote no perfil e o anfitrião vê junto com a sua inscrição. Cada evento informa quais adaptações aceita.'],
  ['alguém passar do limite?', 'Denuncie o evento, a conversa ou a avaliação e bloqueie a pessoa. Quem cobra pela mesa passa por verificação de identidade.'],
];

export default function Home() {
  return (
    <main id="inicio">
      <section className="hero" aria-labelledby="hero-title">
        <header className="site-header shell">
          <a className="wordmark" href="#inicio" aria-label="Wellcome, início">
            <Image src="/images/logo-mark.svg" alt="" width={34} height={34} unoptimized />
            wellcome
          </a>
          <nav className="site-nav" aria-label="Navegação principal">
            <a href="#como-funciona">Como funciona</a>
            <a href="#lugares">Onde acontece</a>
            <a href="#anfitrioes">Para anfitriões</a>
            <a href="#duvidas">E se…?</a>
            <a className="nav-cta" href={playStoreUrl || appStoreUrl || '#lista'}>{isLaunched ? 'Baixar o app' : 'Avise-me'}</a>
          </nav>
        </header>

        <div className="hero-grid shell">
          <div className="hero-copy">
            <h1 id="hero-title">Tem lugar na&nbsp;mesa.</h1>
            <p>Almoços, jantares e piqueniques perto de você, no salão do condomínio, em um espaço parceiro ou ao ar livre. Escolha uma mesa, reserve sua vaga e chegue com fome.</p>
            <StoreLinks />
          </div>
          <div className="hero-visual">
            <div className="hero-photo">
              <Image src="/images/hero-table.png" alt="Seis pessoas rindo e dividindo pratos em uma mesa ao ar livre" fill priority sizes="(max-width: 760px) 100vw, 60vw" />
            </div>
            <Phone screen="explorar" alt="App Wellcome mostrando mesas perto de Florianópolis" className="hero-phone" priority />
          </div>
        </div>
      </section>

      <section className="sheet steps-section" id="como-funciona" aria-labelledby="steps-title">
        <div className="shell">
          <h2 id="steps-title">Da vontade de sair até a cadeira puxada</h2>
          <Steps />
          <p className="demo-note">Telas do app com eventos de exemplo.</p>
        </div>
      </section>

      <section className="places-section" id="lugares" aria-labelledby="places-title">
        <div className="shell">
          <div className="places-intro">
            <h2 id="places-title">A mesa não precisa ser na sua casa</h2>
            <p>Prefira lugares feitos para juntar gente. Você cadastra o endereço do evento, e só quem tem a participação confirmada vê o local exato.</p>
          </div>
          <Places />
        </div>
      </section>

      <section className="host-section" id="anfitrioes" aria-labelledby="host-title">
        <div className="shell">
          <div className="host-grid">
            <div className="host-copy">
              <h2 id="host-title">Junte a turma sem virar cobrador</h2>
              <p className="lead">Você escolhe o lugar e cozinha. O app junta as inscrições, cobra cada convidado e cuida da lista de espera.</p>
              <dl>
                {hostFeatures.map(([title, text]) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="host-phones">
              <Phone screen="criar" alt="Primeira etapa da criação de um evento no app, com foto, título e descrição" />
              <Phone screen="inscricoes" alt="Painel do anfitrião com receita, ocupação e uma inscrição paga aguardando aprovação" />
            </div>
          </div>

          <div className="earnings" aria-labelledby="earnings-title">
            <div className="earnings-copy">
              <h3 id="earnings-title">Quanto rende a sua mesa?</h3>
              <HostSimulator />
              <p className="earnings-note">O dinheiro é liberado 24 horas depois do evento e você saca por Pix, a partir de R$ 50. Mesas gratuitas não pagam taxa.</p>
            </div>
            <Phone screen="carteira" alt="Carteira do anfitrião no app, com saldo disponível, saldo retido e chave Pix" className="earnings-phone" />
          </div>
        </div>
      </section>

      <section className="questions-section" id="duvidas" aria-labelledby="questions-title">
        <div className="shell questions-grid">
          <div className="questions-intro">
            <h2 id="questions-title">E se…</h2>
            <p>Sentar à mesa com gente nova pede regras claras. Estas valem para inscrições e pagamentos feitos dentro do app.</p>
            <a className="text-link" href="/protecao-wellcome">Conheça a Proteção Wellcome</a>
          </div>
          <dl className="questions-list">
            {questions.map(([question, answer]) => (
              <div key={question}>
                <dt>{question}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="closing" id="lista" aria-labelledby="closing-title">
        <div className="shell closing-grid">
          <div>
            <h2 id="closing-title">{isLaunched ? 'Quer receber as novidades?' : 'Guardamos um lugar para você'}</h2>
            <p>{isLaunched
              ? 'Deixe seu e-mail e conte como quer usar o Wellcome.'
              : 'Deixe seu e-mail e avisamos assim que o app estiver nas lojas. Conte também se você quer sentar, receber ou os dois.'}</p>
          </div>
          <WaitlistForm />
        </div>
        <footer className="site-footer shell">
          <span className="wordmark">wellcome</span>
          <nav aria-label="Links institucionais">
            <a href="/termos-de-uso">Termos de uso</a>
            <a href="/politica-de-privacidade">Privacidade</a>
            <a href="/protecao-wellcome">Proteção Wellcome</a>
            <a href="/exclusao-de-conta">Excluir conta</a>
            <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
          </nav>
        </footer>
      </section>
    </main>
  );
}

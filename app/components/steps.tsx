'use client';

import { useEffect, useRef, useState } from 'react';
import { Phone } from './phone';

const steps = [
  {
    screen: 'explorar',
    title: 'Ache uma mesa perto de você',
    text: 'Filtre por data, distância, preço e tipo de cozinha. Cada mesa já mostra quem recebe, quanto custa e quantas vagas restam.',
    alt: 'Tela Explorar do app, com mesas perto de Florianópolis, preço e vagas livres',
  },
  {
    screen: 'cardapio',
    title: 'Leia o cardápio antes de decidir',
    text: 'Entrada, prato e sobremesa, com as opções veganas e as adaptações que o anfitrião aceita. Dá para conhecer quem vai cozinhar também.',
    alt: 'Tela de um evento no app, com o cardápio completo e as opções alimentares',
  },
  {
    screen: 'pix',
    title: 'Pague por Pix ou cartão',
    text: 'O pagamento acontece dentro do app e fica registrado. Se o anfitrião não aceitar sua inscrição, o valor volta inteiro.',
    alt: 'Tela de pagamento do app, com QR Code Pix e botão para copiar o código',
  },
  {
    screen: 'chat',
    title: 'Combine os detalhes no chat',
    text: 'Avise de uma alergia, pergunte onde estacionar ou ofereça a sobremesa. A conversa fica ligada ao evento.',
    alt: 'Conversa no app entre um convidado e a anfitriã sobre o almoço',
  },
  {
    screen: 'ingresso',
    title: 'Mostre o QR Code e sente',
    text: 'Seu ingresso fica guardado no app. O anfitrião lê o código na chegada e a sua cadeira está garantida.',
    alt: 'Ingresso no app, com data, local e QR Code de entrada',
  },
] as const;

export function Steps() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // A etapa ativa é a que cruza a faixa central da janela.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(items.current.indexOf(entry.target as HTMLLIElement));
      }
    }, { rootMargin: '-50% 0px -50% 0px' });

    items.current.forEach((item) => item && observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="steps">
      <ol className="steps-list">
        {steps.map((step, index) => (
          <li key={step.screen} ref={(node) => { items.current[index] = node; }} data-active={index === active}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <Phone screen={step.screen} alt={step.alt} className="steps-inline-phone" />
          </li>
        ))}
      </ol>
      <div className="steps-stage" aria-hidden="true">
        <div className="steps-stack">
          {steps.map((step, index) => (
            <div key={step.screen} className="steps-frame" data-active={index === active}>
              <Phone screen={step.screen} alt="" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

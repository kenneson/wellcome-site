'use client';

import { useState } from 'react';
import { PLATFORM_FEE_PERCENTAGE } from '../lib/site';

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const currencyWithCents = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const format = (value: number) => (Number.isInteger(value) ? currency : currencyWithCents).format(value);

export function HostSimulator() {
  const [price, setPrice] = useState(95);
  const [guests, setGuests] = useState(8);

  const gross = price * guests;
  const fee = (gross * PLATFORM_FEE_PERCENTAGE) / 100;

  return (
    <div className="simulator">
      <div className="simulator-controls">
        <label htmlFor="sim-price">
          <span>Preço por pessoa</span>
          <strong>{format(price)}</strong>
        </label>
        <input id="sim-price" type="range" min={5} max={300} step={5} value={price} aria-valuetext={format(price)} onChange={(event) => setPrice(Number(event.target.value))} />

        <label htmlFor="sim-guests">
          <span>Lugares na mesa</span>
          <strong>{guests}</strong>
        </label>
        <input id="sim-guests" type="range" min={2} max={20} value={guests} aria-valuetext={`${guests} lugares`} onChange={(event) => setGuests(Number(event.target.value))} />
      </div>

      <output className="simulator-result" htmlFor="sim-price sim-guests">
        <span>Com a mesa cheia, você recebe</span>
        <strong>{format(gross - fee)}</strong>
        <small>{format(gross)} pagos pelos convidados, menos {format(fee)} da taxa Wellcome de {PLATFORM_FEE_PERCENTAGE}%.</small>
      </output>
    </div>
  );
}

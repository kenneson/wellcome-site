'use client';

import { FormEvent, useState } from 'react';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function WaitlistForm() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // currentTarget fica nulo depois do primeiro await.
    const formElement = event.currentTarget;
    setStatus('submitting');
    setMessage('');

    const form = new FormData(formElement);
    const payload = {
      email: String(form.get('email') || '').trim(),
      intent: String(form.get('intent') || 'DISCOVER'),
      website: String(form.get('website') || ''),
    };

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Não foi possível registrar seu e-mail agora.');
      }

      formElement.reset();
      setStatus('success');
      setMessage('Pronto! Avisamos você por e-mail assim que houver novidade.');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Não foi possível registrar seu e-mail agora.');
    }
  }

  return (
    <form className="waitlist-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="waitlist-email">Seu e-mail</label>
        <input id="waitlist-email" name="email" type="email" autoComplete="email" placeholder="voce@exemplo.com" required disabled={status === 'submitting'} />
      </div>
      <div className="field">
        <label htmlFor="waitlist-intent">O que você quer fazer?</label>
        <select id="waitlist-intent" name="intent" defaultValue="DISCOVER" disabled={status === 'submitting'}>
          <option value="DISCOVER">Sentar à mesa</option>
          <option value="HOST">Organizar uma mesa</option>
          <option value="BOTH">Os dois</option>
        </select>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="button" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Enviando…' : 'Avise-me'}
      </button>
      <p className={`form-message ${status}`} aria-live="polite">{message}</p>
      <p className="form-privacy">Usamos seu e-mail só para falar do Wellcome. Veja a <a href="/politica-de-privacidade">Política de Privacidade</a>.</p>
    </form>
  );
}

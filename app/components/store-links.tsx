import { appStoreUrl, isLaunched, playStoreUrl } from '../lib/site';

/** Botões das lojas quando há link publicado; senão, convite para a lista. */
export function StoreLinks() {
  if (!isLaunched) {
    return (
      <div className="actions">
        <a className="button" href="#lista">Avise-me no lançamento</a>
        <p className="stores-soon">Em breve no Google Play e na App Store</p>
      </div>
    );
  }

  return (
    <div className="actions">
      {playStoreUrl && <a className="button" href={playStoreUrl}>Baixar no Google Play</a>}
      {appStoreUrl && <a className="button" href={appStoreUrl}>Baixar na App Store</a>}
      {!appStoreUrl && <p className="stores-soon">Em breve na App Store</p>}
      {!playStoreUrl && <p className="stores-soon">Em breve no Google Play</p>}
    </div>
  );
}

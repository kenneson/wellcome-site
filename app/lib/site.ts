/**
 * Links das lojas. Enquanto uma variável estiver vazia, o site mostra a loja
 * como "em breve" e mantém o cadastro por e-mail como ação principal.
 */
export const playStoreUrl = process.env.NEXT_PUBLIC_PLAY_STORE_URL?.trim() || '';
export const appStoreUrl = process.env.NEXT_PUBLIC_APP_STORE_URL?.trim() || '';
export const isLaunched = Boolean(playStoreUrl || appStoreUrl);

/** Mesma taxa padrão do backend (APP_FEE_PERCENTAGE). Atualize os dois juntos. */
export const PLATFORM_FEE_PERCENTAGE = 10;

export const supportEmail = 'wellcomeappdesenvolvedor@gmail.com';

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (productionHost ? `https://${productionHost}` : 'http://localhost:3000');

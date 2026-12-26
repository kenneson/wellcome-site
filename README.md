# Wellcome Landing

Landing page do Wellcome, isolada do aplicativo mobile e pronta para deploy na Vercel.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3001` se a porta 3000 estiver ocupada pelo backend do aplicativo.

## Links das lojas

Enquanto as variáveis abaixo estiverem vazias, o site mostra "Em breve" e convida para a lista por e-mail. Ao preencher uma delas na Vercel e refazer o deploy, os botões passam a apontar para a loja.

| Variável | Exemplo |
| --- | --- |
| `NEXT_PUBLIC_PLAY_STORE_URL` | `https://play.google.com/store/apps/details?id=br.com.wellcomeapp` |
| `NEXT_PUBLIC_APP_STORE_URL` | link do app na App Store |
| `NEXT_PUBLIC_SITE_URL` | domínio do site, usado na imagem de compartilhamento |

A taxa do simulador de anfitrião fica em `app/lib/site.ts` e deve acompanhar `APP_FEE_PERCENTAGE` do backend.

## Telas do app

As imagens em `public/images/app` são capturas do app real (`wellcome_app` rodando com `expo start --web`, 390 x 844 em 2x) com eventos e pessoas fictícios. Refaça as capturas quando a interface mudar.

## Lista de espera

1. Execute [supabase/waitlist.sql](./supabase/waitlist.sql) no SQL Editor do Supabase.
2. Na Vercel, configure `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`.
3. Nunca exponha a `SUPABASE_SERVICE_ROLE_KEY` como uma variavel `NEXT_PUBLIC_*`.

O endpoint `POST /api/waitlist` valida e-mails, ignora o campo anti-spam e registra `email`, `intent` e `source` usando a chave de servico apenas no servidor.

## Deploy na Vercel

Importe a pasta `wellcome-landing` como um novo projeto ou execute `vercel` a partir dela. A Vercel detecta Next.js sem configuracao adicional.

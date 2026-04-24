# Portfólio — Cauã Rodrigues

[English below ⬇️](#english)

Portfólio pessoal bilíngue (PT/EN) de **Cauã Rodrigues de Barros**, Desenvolvedor Front-End Júnior baseado em Recife, PE. Disponível para oportunidades remotas.

🌐 **Online:** _em breve_
📫 **Contato:** cauardbs@gmail.com · [LinkedIn](https://www.linkedin.com/in/cauã-rodrigues-b350bb263/) · [GitHub](https://github.com/Cauardbs)

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind 4** + **shadcn/ui** (Base UI)
- **next-themes** para dark/light com default dark
- i18n nativo do Next (PT/EN) com dicionários estáticos
- **Resend** para o formulário de contato (3k emails/mês grátis)
- **Framer Motion** para reveal on scroll (respeitando `prefers-reduced-motion`)
- **react-hook-form + zod** para validação de formulário
- Gerador de **OG image** dinâmica via `next/og`
- Deploy na **Vercel**

## Rodando localmente

Requisitos: Node 20+, npm.

```bash
# 1. Instalar dependências
npm install

# 2. Copiar variáveis de ambiente
cp .env.local.example .env.local
# Preencha RESEND_API_KEY em .env.local para testar o formulário

# 3. Dev server
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). O proxy redireciona automaticamente para o locale preferido (`/pt` ou `/en`).

## Scripts

| Comando | Ação |
|---|---|
| `npm run dev` | Dev server com hot reload |
| `npm run build` | Build de produção |
| `npm run start` | Serve o build de produção |
| `npm run lint` | Lint com ESLint |

## Deploy na Vercel

1. Push do repo para o GitHub.
2. Importar o projeto em [vercel.com/new](https://vercel.com/new).
3. Adicionar variáveis de ambiente no painel da Vercel:
   - `RESEND_API_KEY` — sua API key do [Resend](https://resend.com)
   - `CONTACT_TO_EMAIL` — email que vai receber as mensagens
   - `NEXT_PUBLIC_SITE_URL` — URL pública final (ex: `https://cauardbs.vercel.app`)
   - `CONTACT_FROM_EMAIL` (opcional) — sender verificado no Resend
4. Deploy automático do `main`.

## Estrutura

```
app/
  [locale]/
    dictionaries/        # pt.json e en.json
    layout.tsx           # root layout com providers
    page.tsx             # landing single-page
    not-found.tsx        # 404 bilíngue
    opengraph-image.tsx  # OG image dinâmica por locale
  api/contact/route.ts   # Resend
  robots.ts · sitemap.ts
components/
  sections/              # hero, about, skills, projects, experience, education, contact
  ui/                    # shadcn
  brand-icons.tsx        # GitHub, LinkedIn, WhatsApp SVGs
  navbar.tsx · footer.tsx · theme-toggle.tsx · locale-toggle.tsx
content/
  projects.ts · skills.ts
lib/
  i18n.ts · rate-limit.ts · utils.ts
  validations/contact.ts
proxy.ts                 # roteamento de locale (antigo middleware.ts)
docs/superpowers/
  specs/                 # design spec
  plans/                 # implementation plan
```

---

## English

Personal bilingual portfolio (PT/EN) for **Cauã Rodrigues de Barros**, Junior Front-End Developer based in Recife, Brazil. Open to remote opportunities.

🌐 **Live:** _coming soon_
📫 **Contact:** cauardbs@gmail.com · [LinkedIn](https://www.linkedin.com/in/cauã-rodrigues-b350bb263/) · [GitHub](https://github.com/Cauardbs)

### Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind 4** + **shadcn/ui** (Base UI)
- **next-themes** for dark/light (dark by default)
- Native Next.js i18n (PT/EN) with static dictionaries
- **Resend** for contact form (3k emails/month free)
- **Framer Motion** for scroll reveals (respects `prefers-reduced-motion`)
- **react-hook-form + zod** for form validation
- Dynamic **OG image** generation via `next/og`
- **Vercel** deployment

### Running locally

Requires Node 20+ and npm.

```bash
npm install
cp .env.local.example .env.local  # fill RESEND_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The proxy redirects to your preferred locale (`/pt` or `/en`).

### Deploying to Vercel

Push to GitHub, import on [vercel.com/new](https://vercel.com/new), set env vars (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL`), and you're live.

---

Built with Next.js, Tailwind and shadcn/ui.

# Plano de Implementação — Portfólio Cauã Rodrigues

**Data:** 2026-04-23
**Spec de referência:** `docs/superpowers/specs/2026-04-23-portfolio-design.md`
**Status:** Pronto para execução

---

## Visão geral

10 fases sequenciais. Cada fase tem objetivos claros, comandos exatos, arquivos a criar/editar e critérios de aceite. Ao fim de cada fase, o código deve estar funcional e verificável — nada de "meia implementação".

**Tempo estimado total:** 12–18h de trabalho focado, divisível em sessões.

---

## Fase 0 — Setup inicial do projeto

**Objetivo:** Preparar o diretório como repositório git e garantir ambiente.

**Passos:**
1. No diretório `C:\Users\Cauã\Desktop\portfolio`, rodar `git init`.
2. Criar `.gitignore` mínimo para Node/Next (será sobrescrito no scaffold).
3. Primeiro commit: `chore: initial commit with design spec`.
4. Criar repositório remoto no GitHub (`cauardbs/portfolio`) e `git push -u origin main`.
5. Verificar versões: `node --version` (≥ 20.x), `npm --version` (ou `pnpm --version` se preferir pnpm).

**Critério de aceite:** Repo local com commit inicial e push remoto funcionando.

---

## Fase 1 — Scaffold do Next.js

**Objetivo:** Inicializar Next.js 14 com TypeScript e Tailwind prontos.

**Passos:**
1. `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias "@/*"` (executar dentro do diretório existente — confirmar overwrite do git init).
2. Remover arquivos de exemplo: conteúdo de `app/page.tsx`, `app/globals.css` (manter diretivas Tailwind), `public/*.svg` que não vamos usar.
3. Instalar dependências principais:
   ```bash
   npm install next-intl next-themes framer-motion lucide-react resend react-hook-form @hookform/resolvers zod sonner
   npm install -D @types/node
   ```
4. Instalar shadcn/ui:
   ```bash
   npx shadcn@latest init
   ```
   Opções: Default style, Neutral base color, CSS variables.
5. Adicionar componentes shadcn base:
   ```bash
   npx shadcn@latest add button card input textarea label badge toast
   ```
6. Commit: `chore: scaffold next.js 14 with tailwind and shadcn`.

**Critério de aceite:** `npm run dev` abre uma página em `localhost:3000` sem erros. Tailwind e shadcn/ui disponíveis.

---

## Fase 2 — Configuração i18n + tema + layout base

**Objetivo:** Providers globais (i18n, tema), navbar, footer, toggles funcionando.

**Arquivos a criar:**
- `i18n.ts` — config next-intl.
- `middleware.ts` — roteamento de locale.
- `messages/pt.json` — chaves de copy PT (hero, about, skills, projects, experience, education, contact, nav).
- `messages/en.json` — espelho em EN.
- `app/[locale]/layout.tsx` — layout raiz com providers, fontes (Inter + JetBrains Mono via `next/font`), metadata base.
- `app/[locale]/page.tsx` — compõe as seções (esqueleto por enquanto).
- `components/providers.tsx` — `NextIntlClientProvider` + `ThemeProvider`.
- `components/navbar.tsx` — navbar sticky com anchors, logo-nome, toggles.
- `components/footer.tsx` — copyright, links.
- `components/theme-toggle.tsx` — botão dark/light (next-themes).
- `components/locale-toggle.tsx` — switch PT/EN.
- `tailwind.config.ts` — cores customizadas (se necessário), extend de fontes.

**Configurar:**
- `next.config.mjs` com plugin `createNextIntlPlugin`.
- Variáveis CSS globais em `app/globals.css`: tokens de cor, ring de foco `lime-300`.

**Passos de validação:**
- Navegar `/pt` e `/en` e ver copy trocando.
- Toggle de tema persistindo (localStorage).
- Skip-to-content funcionando via Tab.

**Commit:** `feat: i18n, theme, base layout with navbar and footer`.

**Critério de aceite:** dois locales navegáveis, toggle de tema persistente, navbar com todos os anchors (mesmo que as seções ainda estejam vazias).

---

## Fase 3 — Hero + Sobre + Skills

**Objetivo:** Três primeiras seções construídas com copy bilíngue real.

**Arquivos a criar:**
- `components/sections/hero.tsx` — headline tipográfica, pitch em mono, 2 CTAs (scroll-to-anchor).
- `components/sections/about.tsx` — card com borda `zinc-800`, 2 parágrafos, sem avatar (conforme spec).
- `components/sections/skills.tsx` — 3 grupos (Front/Back/Ferramentas) em grid.
- `components/skill-badge.tsx` — badge reutilizável com ícone + nome.
- `content/skills.ts` — dados tipados das skills agrupadas (ver spec §6.3).

**Copy a escrever (em PT e EN, em `messages/*.json`):**
- Hero headline, pitch, CTAs.
- About parágrafos (escrever PT primeiro, traduzir EN depois).
- Nome dos grupos de skills.

**Animação:**
- Reveal on scroll `fade-in-up` via Framer Motion nas seções (componente `<Reveal>` reutilizável) — respeitando `prefers-reduced-motion`.

**Commit:** `feat: hero, about and skills sections with bilingual copy`.

**Critério de aceite:** três seções renderizando PT/EN, CTAs do hero rolando para as âncoras corretas, responsivo de 360px a 1920px sem overflow.

---

## Fase 4 — Seção de projetos

**Objetivo:** Cards de Lumi e Saúde Emocional com screenshots e CTAs.

**Arquivos a criar:**
- `content/projects.ts` — array tipado com os 2 projetos (ver spec §8 para shape).
- `components/sections/projects.tsx` — grid que mapeia projetos em cards.
- `components/project-card.tsx` — card reutilizável com screenshot (`next/image`), título, categoria, descrição, badges de stack, bullets, CTAs.
- `public/projects/lumi.png` — screenshot 1600×1000 do Lumi em produção.
- `public/projects/saude-emocional.png` — screenshot do projeto FIAP (se não houver disponível, criar mockup/placeholder decente).

**Conteúdo (do spec §6.4):**
- Lumi: Next.js + Supabase (RLS) + WhatsApp + Pacotes + Pix/Asaas.
- Saúde Emocional: React + Spring Boot + JWT + JPA + Scrum.

**Detalhe de UX:**
- Card com hover sutil (`ring-lime-300/20`, scale-[1.01]).
- Stack badges abaixo do título.
- "Ver ao vivo" → URL prod (Lumi tem, Saúde Emocional pode não ter).
- "Código" → GitHub URL ou texto "Sob solicitação" com mailto.

**Commit:** `feat: projects section with Lumi and Saúde Emocional cards`.

**Critério de aceite:** 2 cards renderizando com imagens otimizadas, CTAs funcionais, responsivo em mobile (cards empilhados).

---

## Fase 5 — Experiência + Educação

**Objetivo:** Timeline simples de experiência freelance + card de educação FIAP.

**Arquivos a criar:**
- `components/sections/experience.tsx` — timeline com um bloco (freelance Jan/2024 – Presente).
- `components/sections/education.tsx` — card único FIAP.
- Adicionar copy em `messages/pt.json` e `messages/en.json`.

**Conteúdo (do CV):**
- **Experiência — Freelance:** 4 bullets (React responsivo, componentes reutilizáveis, APIs REST, levantamento de requisitos).
- **Educação:** FIAP, Tecnólogo ADS, EAD, concluído em Fev/2026.

**Commit:** `feat: experience timeline and education card`.

**Critério de aceite:** seções renderizam corretamente, timeline visualmente distinta de card simples, bilíngue OK.

---

## Fase 6 — Formulário de contato + Resend

**Objetivo:** Form funcional enviando email real para `cauardbs@gmail.com`.

**Arquivos a criar:**
- `components/sections/contact.tsx` — seção com links diretos (email, WhatsApp, GitHub, LinkedIn) + formulário.
- `components/contact-form.tsx` — react-hook-form + zod, campos (nome, email, mensagem), loading state, toast de sucesso/erro (sonner).
- `lib/resend.ts` — helper de envio.
- `app/api/contact/route.ts` — POST handler, valida payload com zod, chama Resend, retorna 200/400/500.
- `lib/validations/contact.ts` — schema zod compartilhado cliente/servidor.

**Configuração:**
- Criar conta no resend.com, gerar API key.
- Adicionar em `.env.local`:
  ```
  RESEND_API_KEY=re_...
  CONTACT_TO_EMAIL=cauardbs@gmail.com
  ```
- Adicionar `.env.local.example` versionado (com valores placeholder).

**Detalhe:**
- Fallback visível: "Se o formulário falhar, envie diretamente para cauardbs@gmail.com" com `mailto:` sempre acessível.
- Rate limit simples no route handler (ex: 3 envios / IP / hora via Map em memória — pragmático para portfólio).

**Commit:** `feat: contact form with resend integration`.

**Critério de aceite:** submeter o form localmente envia email real para o inbox. Erros aparecem como toast. `mailto:` funciona como backup.

---

## Fase 7 — SEO + metadata + OG image

**Objetivo:** Descoberta e preview rico em LinkedIn/Twitter/Google.

**Arquivos a criar/editar:**
- `app/[locale]/layout.tsx` — `generateMetadata` com title, description, openGraph, twitter, por locale.
- `app/opengraph-image.tsx` — geração dinâmica com `@vercel/og` (nome + título + acento lime).
- `app/sitemap.ts` — exporta rotas `/pt` e `/en`.
- `app/robots.ts` — permite tudo, aponta para sitemap.
- Adicionar JSON-LD Schema.org `Person` no layout (script inline).

**Conteúdo metadata:**
- Title: "Cauã Rodrigues — Desenvolvedor Front-End Júnior" (PT) / "Cauã Rodrigues — Junior Front-End Developer" (EN).
- Description: 1 frase, ≤ 160 caracteres, com palavras-chave (React, Next.js, junior, remoto/remote).

**Commit:** `feat: SEO metadata, sitemap, robots and dynamic OG image`.

**Critério de aceite:** `curl -s localhost:3000/pt | grep og:` mostra tags corretas. OG image acessível em `/opengraph-image`. Validar em opengraph.xyz após deploy.

---

## Fase 8 — Polish: responsivo, acessibilidade, Lighthouse

**Objetivo:** Qualidade final não-negociável.

**Passos:**
1. **Responsivo:**
   - Testar em Chrome DevTools: iPhone SE (375), iPhone 14 Pro (390), iPad (768), Desktop (1440, 1920).
   - Corrigir quebras, overflows, fontes pequenas demais.
2. **Acessibilidade:**
   - Rodar axe DevTools na página — zerar erros.
   - Checar contraste manual (WCAG AA) em dark e light.
   - Testar navegação 100% por teclado (Tab/Shift+Tab/Enter).
   - Validar `prefers-reduced-motion` em DevTools → Rendering.
   - Verificar ARIA labels em todos os toggles e botões sem texto.
3. **Performance / Lighthouse:**
   - `npm run build && npm start`.
   - Rodar Lighthouse mobile no preview local.
   - Alvo: 95+ em Performance, Accessibility, Best Practices, SEO.
   - Correções típicas: imagens grandes → otimizar; JS > 150KB → revisar imports.
4. **Limpeza:**
   - Remover `console.log`, imports não usados, comentários obsoletos.
   - Rodar `npm run lint` e `npm run build` sem warnings.

**Commit:** `polish: accessibility, responsive fixes and lighthouse 95+`.

**Critério de aceite:** Lighthouse mobile ≥ 95 em todas as categorias. Zero erros em axe. Navegação por teclado 100% funcional.

---

## Fase 9 — Deploy Vercel + README

**Objetivo:** Portfólio online, acessível publicamente, README profissional no GitHub.

**Passos:**
1. Criar projeto na Vercel importando o repo `cauardbs/portfolio`.
2. Adicionar variáveis de ambiente na Vercel:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
   - `NEXT_PUBLIC_SITE_URL` (= URL final do Vercel)
3. Primeiro deploy automático do `main`.
4. Verificar domínio `cauardbs.vercel.app` funcionando.
5. **(Opcional)** Registrar domínio próprio no Registro.br (~R$ 40/ano) — ex: `cauadev.com.br` ou `cauabarros.dev`. Configurar DNS na Vercel.
6. Testar form de contato em produção (enviar de si mesmo pra si mesmo).
7. Rodar Lighthouse na URL pública.
8. Escrever `README.md` bilíngue com:
   - Screenshot do portfólio.
   - Stack.
   - Como rodar local (clone, install, .env, dev).
   - Link para o portfólio live.
9. Commit: `docs: add bilingual README with screenshots`.

**Critério de aceite:** URL pública online, form funcionando em prod, Lighthouse ainda 95+, README legível.

---

## Fase 10 — Finalização e distribuição

**Objetivo:** Preparar para uso real na busca de vaga.

**Passos:**
1. Atualizar link do portfólio no LinkedIn (campo "Site" do perfil).
2. Atualizar CV (.pdf / Google Docs) com link para o portfólio.
3. Pedir revisão: 1 dev sênior conhecido + 1 pessoa não-técnica (amigo/familiar).
4. Ajustar com base no feedback.
5. Postar no LinkedIn uma mensagem curta compartilhando o portfólio (gera engajamento inicial e ranqueia no Google).
6. Inscrever-se em 3-5 vagas júnior no mesmo dia para validar conversão.

**Critério de aceite:** Portfólio compartilhado, pelo menos 1 aplicação enviada com link.

---

## Checklist de qualidade final (antes de considerar "pronto")

- [ ] Lighthouse mobile ≥ 95 em todas as categorias
- [ ] Responsivo de 360px a 1920px sem quebras
- [ ] PT e EN funcionando com toggle
- [ ] Dark/light funcionando com toggle e persistindo
- [ ] Form de contato envia email real
- [ ] Links: Email, WhatsApp, GitHub, LinkedIn — todos válidos e testados
- [ ] Screenshots dos 2 projetos com qualidade
- [ ] OG image aparece corretamente ao compartilhar no LinkedIn/WhatsApp
- [ ] Zero erros no axe DevTools
- [ ] README publicado no GitHub
- [ ] Deploy em Vercel estável
- [ ] (Opcional) Domínio próprio configurado

---

## Pedido de confirmação antes de começar

Ao retomar a execução, confirmar:
1. O repositório remoto no GitHub (`cauardbs/portfolio`) foi criado?
2. Conta Resend criada e API key gerada?
3. Decisão sobre domínio próprio (registrar agora ou deixar para depois)?

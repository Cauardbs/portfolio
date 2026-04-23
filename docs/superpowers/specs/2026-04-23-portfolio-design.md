# Portfólio Profissional — Cauã Rodrigues de Barros

**Data:** 2026-04-23
**Autor:** Cauã Rodrigues de Barros
**Status:** Aprovado — pronto para plano de implementação

---

## 1. Objetivo

Construir um portfólio pessoal bilíngue (PT/EN) que converta visita de recrutador/tech lead em chamada para entrevista de **vaga Desenvolvedor Front-End Júnior** em até 30 segundos de leitura.

Todas as decisões de escopo, design e implementação devem servir este objetivo. Conteúdo decorativo ou seções sem utilidade direta para o recrutador estão fora.

## 2. Público-alvo

- **Primário:** recrutadores técnicos e tech leads avaliando candidatos júnior de front-end no mercado brasileiro.
- **Secundário:** recrutadores internacionais (vagas remotas em inglês). Daí a necessidade bilíngue.

Perfil típico gasta 30 segundos a 2 minutos na primeira passada. Precisa entender em segundos: quem é, o que faz, quais projetos sustentam a candidatura.

## 3. Critérios de sucesso

1. Lighthouse ≥ 95 em Performance, Accessibility, Best Practices e SEO (mobile).
2. Primeiro projeto real visível acima da dobra em desktop e ≤ 1 scroll em mobile.
3. Formulário de contato funcional (email chega no inbox do Cauã) + fallback `mailto:`.
4. Responsivo funcionando de 360px até 1920px sem quebras.
5. Toggle de idioma e tema funcionando com persistência entre visitas.
6. Portfólio deployado em Vercel com domínio próprio (ou subdomínio `vercel.app` como fallback inicial).
7. Código público no GitHub, README limpo em PT e EN.

## 4. Stack técnica

| Camada | Escolha | Justificativa |
|---|---|---|
| Framework | **Next.js 14 (App Router)** | SSR/SEO nativo, mesma stack do projeto Lumi (demonstra domínio já em produção) |
| Linguagem | **TypeScript** | Expectativa de mercado para júnior moderno |
| Estilo | **Tailwind CSS** | Padrão atual, combina com shadcn |
| Componentes | **shadcn/ui** | Componentes acessíveis prontos, customizáveis |
| i18n | **next-intl** | Integração limpa com App Router |
| Tema | **next-themes** | Dark/light toggle com persistência |
| Formulário | **react-hook-form + zod** | Validação tipada |
| Email | **Resend** | 3.000 emails/mês free tier, API simples |
| Animação | **Framer Motion** (uso mínimo) | Reveal on scroll sutil apenas |
| Analytics | **Vercel Analytics** | Free tier integrado |
| Fontes | **Inter + JetBrains Mono** via `next/font` | Sem layout shift |
| Deploy | **Vercel** | Auto-deploy do `main`, zero-config para Next.js |

## 5. Direção visual

- **Dark-first** com fundo `zinc-950` (principal) e `zinc-900` (superfícies elevadas), texto `zinc-100` / `zinc-400`.
- **Light mode** como alternativa via toggle: fundo `white` / `zinc-50`, texto `zinc-900` / `zinc-600`.
- **Cor de acento única:** `lime-300` / `lime-400` (verde limão) — usada em CTAs, links hover, foco de teclado e destaques técnicos.
- **Tipografia:** Inter para corpo, JetBrains Mono para destaques de código/título técnico (ex: frase de pitch no hero, stack de projetos).
- **Whitespace generoso** — `max-w-4xl` para leitura, seções com `py-24 md:py-32`.
- **Animações:** apenas `fade-in-up` em reveal on scroll, sem parallax, sem carrosséis.

## 6. Seções (single-page com anchors)

### 6.1 Hero
- Navbar sticky (nome-logo, anchors, toggles de idioma e tema).
- Headline: nome em tamanho grande + "Desenvolvedor Front-End Júnior" em mono abaixo.
- Sub-headline: 1 frase de pitch (ex: "Construo interfaces web com React, Next.js e foco em detalhes que convertem.").
- CTAs: "Ver projetos" (rola para #projetos) e "Falar comigo" (rola para #contato).

### 6.2 Sobre
- 2 parágrafos curtos (máx. 4 linhas cada).
- Conteúdo: quem é, o que faz hoje, formação FIAP concluída em Fev/2026, o que busca.
- Sem avatar (decisão): layout tipográfico puro em card sutil com borda `zinc-800`, deixando o texto protagonista.

### 6.3 Skills
- 3 grupos lado a lado (em desktop) ou empilhados (em mobile):
  - **Front-End:** React, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind, Design Responsivo.
  - **Back-End:** Java 17, Spring Boot, Spring Security, Spring Data JPA, APIs REST, SQL.
  - **Ferramentas:** Git, GitHub, VS Code, Scrum, Kanban, Vercel, Supabase.
- Cada item como badge com ícone (lucide-react ou simple-icons).

### 6.4 Projetos
Dois cards grandes, cada um com:
- Screenshot principal (next/image com blur placeholder).
- Título + categoria (ex: "SaaS em produção" / "Projeto acadêmico").
- Descrição (2-3 linhas).
- Stack em badges.
- 3-4 bullets técnicos destacando decisões/aprendizados.
- CTAs: "Ver ao vivo" (quando aplicável) e "Código" (link GitHub ou "Sob solicitação" se privado).

**Projetos:**

1. **Lumi — lumiestetica.com.br** (destaque principal)
   - Categoria: SaaS multi-tenant em produção.
   - Stack: Next.js 14, TypeScript, Supabase (Postgres + RLS), Tailwind, shadcn/ui, Vercel, WhatsApp API (Evolution/Z-API).
   - Bullets:
     - Arquitetura multi-tenant com Row-Level Security por `clinic_id`.
     - Integração com WhatsApp para lembretes automáticos 24h antes do agendamento.
     - Sistema de pacotes de sessões com auto-consume ao criar agendamento.
     - Cobrança recorrente via Pix (Asaas) com webhook.

2. **Plataforma de Saúde Emocional — FIAP**
   - Categoria: Projeto acadêmico full-stack com parceiro de mercado.
   - Stack: React, JavaScript, Java 17, Spring Boot, Spring Security, Spring Data JPA, MySQL/PostgreSQL.
   - Bullets:
     - Dashboard administrativo em React consumindo API REST em tempo real.
     - Autenticação com Spring Security e persistência com JPA.
     - Modelagem relacional com integridade referencial para fluxos complexos.
     - Entregas incrementais via Scrum (Sprints).

### 6.5 Experiência
- Timeline com um único bloco: "Desenvolvedor Front-End — Freelance | Jan/2024 – Presente | Recife / Remoto".
- 3-4 bullets espelhando os do currículo (responsivo, componentes reutilizáveis, APIs REST, levantamento de requisitos).

### 6.6 Educação
- Card único: "Tecnólogo em Análise e Desenvolvimento de Sistemas — FIAP (EAD) — Concluído em Fev/2026".

### 6.7 Contato
- Form funcional (nome, email, mensagem) com validação zod + feedback via toast (sonner).
- Submit → POST `/api/contact` → Resend → email do Cauã.
- Links diretos em grid: Email (`cauardbs@gmail.com`), WhatsApp (`(81) 99277-5693`), GitHub (`https://github.com/Cauardbs`), LinkedIn (`https://www.linkedin.com/in/cauã-rodrigues-b350bb263/`).
- Fallback: se o form falhar por qualquer razão, link `mailto:` sempre disponível.

## 7. O que NÃO vai ter (decisões explícitas de escopo)

- ❌ Blog (vazio prejudica credibilidade).
- ❌ Depoimentos (sem material real gera desconfiança).
- ❌ Widget de GitHub stats (volume baixo de commits é contra-produtivo para júnior).
- ❌ Carrossel/slider de projetos (péssimo para conversão e clichê).
- ❌ Seção "hobbies", "fun facts" ou "quote pessoal" (distrai o recrutador).
- ❌ Animações pesadas, parallax, efeito 3D, cursor customizado.
- ❌ Loader/splash screen.

## 8. Dados e conteúdo

- **Projetos** tipados em `content/projects.ts`:
  ```ts
  type Project = {
    slug: string;
    titleKey: string;         // chave i18n
    category: { pt: string; en: string };
    description: { pt: string; en: string };
    stack: string[];
    bullets: { pt: string[]; en: string[] };
    image: string;            // caminho em /public/projects
    liveUrl?: string;
    repoUrl?: string;
    repoStatus?: 'public' | 'private' | 'on-request';
  };
  ```
- **Copy bilíngue** em `messages/pt.json` e `messages/en.json` (estrutura reflete as seções).
- **Skills** em estrutura simples com categoria + nome + ícone.

## 9. Tratamento de erros

| Situação | Comportamento |
|---|---|
| Form de contato falha (rede, Resend) | Toast vermelho com mensagem + fallback `mailto:` destacado |
| Imagem de projeto 404 | next/image com placeholder blur + fallback para bloco cinza com ícone |
| Rota inexistente | Página 404 customizada bilíngue com CTA de volta para home |
| Locale inválido na URL | Redirect para `/pt` (default) |

## 10. Performance

- Todas as imagens via `next/image` com `priority` no hero e `loading="lazy"` nas demais.
- Fontes via `next/font` (self-hosted, sem FOIT).
- Nenhuma lib pesada: evitar swiper, lottie, three.js.
- Bundle JS alvo: < 150KB gzipped na primeira rota.
- Lazy-load de Framer Motion (só nas seções que usam).

## 11. Acessibilidade

- HTML semântico: `header`, `main`, `section`, `nav`, `footer`.
- Contraste WCAG AA mínimo em ambos os temas.
- Foco visível (`ring-2 ring-lime-300 ring-offset-2 ring-offset-zinc-950`).
- Skip-to-content link no topo.
- ARIA labels em toggles de tema e idioma.
- `prefers-reduced-motion` respeitado (desabilita Framer Motion).
- Form com labels associados, erros anunciados via `aria-live`.

## 12. SEO

- Metadata por locale: `title`, `description`, `openGraph`, `twitter`.
- OG image gerada dinamicamente com `@vercel/og` (nome + título + acento verde).
- `sitemap.xml` e `robots.txt` via route handlers.
- Schema.org `Person` com JSON-LD no layout.
- URLs limpas: `/pt` (default) e `/en`.

## 13. Estrutura de arquivos

```
app/
  [locale]/
    layout.tsx                  # providers, fontes, metadata
    page.tsx                    # landing single-page (compõe seções)
    not-found.tsx               # 404 bilíngue
  api/
    contact/route.ts            # POST → Resend
  sitemap.ts
  robots.ts
  opengraph-image.tsx           # OG dinâmica
components/
  sections/
    hero.tsx
    about.tsx
    skills.tsx
    projects.tsx
    experience.tsx
    education.tsx
    contact.tsx
  ui/                           # shadcn components
  navbar.tsx
  footer.tsx
  theme-toggle.tsx
  locale-toggle.tsx
  project-card.tsx
  skill-badge.tsx
  contact-form.tsx
content/
  projects.ts
  skills.ts
messages/
  pt.json
  en.json
lib/
  resend.ts
  utils.ts
public/
  projects/
    lumi.png
    saude-emocional.png
i18n.ts                         # config next-intl
middleware.ts                   # locale routing
next.config.mjs
tailwind.config.ts
tsconfig.json
package.json
.env.local.example
README.md
```

## 14. Variáveis de ambiente

```
RESEND_API_KEY=<gerar no resend.com>
CONTACT_TO_EMAIL=cauardbs@gmail.com
NEXT_PUBLIC_SITE_URL=https://<domínio>
```

## 15. Domínio

**Recomendação:** registrar `cauadev.com.br` ou `cauabarros.dev` no Registro.br (~R$ 40/ano). Domínio próprio sinaliza profissionalismo para recrutador.

**Fallback inicial:** começar em `cauardbs.vercel.app` e migrar após o deploy funcionar.

## 16. Plano de execução (alto nível)

Detalhamento virá no plano de implementação. Fases:

1. Scaffold: Next.js + TS + Tailwind + shadcn + i18n + theme.
2. Layout base: navbar, footer, toggles, providers.
3. Seções 1-3: hero, sobre, skills.
4. Seção de projetos com conteúdo real (Lumi + Saúde Emocional).
5. Experiência + Educação.
6. Contato + integração Resend.
7. SEO: metadata, sitemap, robots, OG image, schema.org.
8. Polish: responsivo, acessibilidade, Lighthouse 95+.
9. Deploy Vercel + (opcional) domínio próprio.
10. README bilíngue + push GitHub.

## 17. Riscos e mitigações

| Risco | Mitigação |
|---|---|
| Screenshots dos projetos ficam ruins | Capturar em resolução 2x, usar preview real do Lumi em produção, frame sutil no card |
| Copy bilíngue inconsistente | Revisar EN com ChatGPT antes do deploy + uma leitura por pessoa fluente se possível |
| Resend free tier esgota | 3k/mês é muito — se passar disso, trocar por Formspree free |
| Projeto Lumi é privado | Card mostra "Código sob solicitação" com link para email, sem esconder o fato |
| Lighthouse < 95 | Budget rígido de JS/CSS, `next/image` em tudo, sem libs supérfluas |

---

**Status final:** aprovado pelo usuário em 2026-04-23. Próximo passo: gerar plano de implementação detalhado (via skill `writing-plans`).

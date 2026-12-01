# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Portal da Transparencia
**Generated:** 2026-11-12 20:04:34
**Category:** Non-profit/Charity
**Design Dials:** Variance 3/10 (Centered / Minimal) | Motion 2/10 (Subtle) | Density 3/10 (Spacious)

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#0891B2` | `--color-primary` |
| On Primary | `#000000` | `--color-on-primary` |
| Secondary | `#22D3EE` | `--color-secondary` |
| On Secondary | `#0F172A` | `--color-on-secondary` |
| Accent/CTA | `#EA580C` | `--color-accent` |
| On Accent/CTA | `#000000` | `--color-on-accent` |
| Background | `#ECFEFF` | `--color-background` |
| Foreground | `#164E63` | `--color-foreground` |
| Card | `#FFFFFF` | `--color-card` |
| Card Foreground | `#164E63` | `--color-card-foreground` |
| Muted | `#E8F1F6` | `--color-muted` |
| Muted Foreground | `#475569` | `--color-muted-foreground` |
| Border | `#A5F3FC` | `--color-border` |
| Destructive | `#DC2626` | `--color-destructive` |
| On Destructive | `#FFFFFF` | `--color-on-destructive` |
| Ring | `#0891B2` | `--color-ring` |

**Color Notes:** Compassion blue + action orange [Accent adjusted from #F97316]

### Typography

- **Heading Font:** Lexend
- **Body Font:** Source Sans 3
- **Mood:** corporate, trustworthy, accessible, readable, professional, clean
- **Google Fonts:** [Lexend + Source Sans 3](https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&family=Source+Sans+3:wght@300;400;500;600;700&display=swap)

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&family=Source+Sans+3:wght@300;400;500;600;700&display=swap');
```

### Spacing Variables

*Density: 3/10 — Spacious*

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `24px` / `1.5rem` | Standard padding |
| `--space-lg` | `32px` / `2rem` | Section padding |
| `--space-xl` | `48px` / `3rem` | Large gaps |
| `--space-2xl` | `64px` / `4rem` | Section margins |
| `--space-3xl` | `96px` / `6rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #EA580C;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #0891B2;
  border: 2px solid #0891B2;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #ECFEFF;
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-md);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E2E8F0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #0891B2;
  outline: none;
  box-shadow: 0 0 0 3px #0891B220;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Minimalism & Swiss Style

**Keywords:** Clean, simple, spacious, functional, white space, high contrast, geometric, sans-serif, grid-based, essential

**Best For:** Enterprise apps, dashboards, documentation sites, SaaS platforms, professional tools

**Key Effects:** Subtle hover (200-250ms), smooth transitions, sharp shadows if any, clear type hierarchy, fast loading

### Page Pattern

**Pattern Name:** Trust & Authority + Conversion

- **Conversion Strategy:** Security badges. Case studies. Transparent pricing. Low-friction form. Provide pause/stop and stop the logo carousel on focus, hover, and reduced motion. Previous/next controls provide the keyboard equivalent; pause offscreen/hidden and render a static logo set under reduced motion.
- **CTA Placement:** Contact Sales / Get Quote (primary) + Nav
- **Section Order:** Hero (mission/credibility) > Proof (logos, certs, stats) > Solution overview > Clear CTA path

---

## Motion

**Scroll Reveal** (Subtle) — Trigger: scroll (viewport enter) | Duration: 300-400ms | Easing: `power1.out`

```js
gsap.from(el, { opacity: 0, y: 12, duration: 0.35, ease: 'power1.out', scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' } });
```

**Framework notes:** Requires the ScrollTrigger plugin registered once via gsap.registerPlugin(ScrollTrigger); Use matchMedia('(prefers-reduced-motion: reduce)') to skip non-essential motion and render the final state immediately

- ✅ Keep the y offset small (8-16px) so it reads as a fade, not a slide
- ❌ Don't reveal below-the-fold content needed for SEO/crawlers as invisible-by-default without a no-JS fallback
- ⚡ toggleActions 'play none none reverse' avoids re-triggering on every scroll direction change

---

## Anti-Patterns (Do NOT Use)

- ❌ No impact data
- ❌ Hidden financials

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile

---

## PROJECT OVERRIDES (decididos com o usuário — têm prioridade sobre o gerado acima)

Motivo: a busca automática retornou "Minimalism & Swiss Style" (cantos retos, sombras duras) e CTA "Contact Sales", que não servem a um portal beneficente. A busca `--domain product` para Non-profit/Charity recomenda **Accessible & Ethical + Organic Biophilic**, padrão **Storytelling + Trust**, dashboard **Donation Analytics**.

- **Estilo:** Accessible & Ethical + cantos bem arredondados (soft/organic). Sem sombras duras.
- **Raios:** `--radius-sm 12px` (inputs/chips) · `--radius-md 20px` (cards) · `--radius-lg 28px` (seções) · `--radius-full 999px` (botões/tags). Raio interno = externo − padding.
- **Tipografia:** títulos Varela Round + corpo Nunito Sans (par "Soft Rounded" do skill). Atkinson Hyperlegible foi testado e descartado: o zero com barra parece texto riscado em valores em R$. Base 17px, line-height 1.6, `tabular-nums` em valores.
- **Cores:** paleta Non-profit/Charity do skill. Texto/links sobre claro usam `--primary-strong #0E7490` (5.3:1), pois `#0891B2` sobre branco dá só ~3.7:1. CTA laranja leva texto escuro, nunca branco (branco sobre `#EA580C` ≈ 3.6:1).
- **CTA primário:** "Quero ajudar" (doação). Nunca "Contact Sales".
- **Gráficos:** barras horizontais (≤15 categorias), nunca só cor: rótulo + valor + ícone; tabela equivalente sempre disponível; `Intl.NumberFormat('pt-BR')`.
- **Movimento:** sutil (300–400ms, power1.out), respeitar `prefers-reduced-motion`.
- **Privacidade (LGPD):** nunca exibir nome, diagnóstico ou foto de paciente. Dados agregados.
- **Dados de exemplo:** enquanto forem mock, banner visível "Dados de exemplo".

---

## REDESIGN v2 (substitui paleta e estrutura dos overrides acima)

Motivo: a v1 parecia landing page genérica (cards brancos iguais, ciano-pastel com cara de app de saúde). A busca `--domain product "government public service transparency"` retornou **Government Portal / Civic Services** → padrão **Service Directory + Search**, estilo Accessible & Ethical + Inclusive, "professional blue + high contrast + service category colors". `--domain landing` (Marketplace/Directory): hero com busca > categorias com ícones > confiança > CTA. `--domain style` (Data-Dense Dashboard): linha de KPIs, tabela ordenável, exportação.

- **Paleta:** navy institucional `--deep #0F2A4A` (barra superior, hero, rodapé), azul `--primary-strong #0369A1` (links/botões, 5,9:1 com branco), fundo `#F8FAFC`, bordas `#D9E2EC`. Laranja `#EA580C` só em "Quero ajudar" e no bloco de doação.
- **Estrutura da página:** barra utilitária → cabeçalho (marca + busca + CTA) → navegação → faixa hero escura com KPIs → atalhos por assunto (6 tiles) → Receitas | Despesas lado a lado → impacto → mês a mês → lançamentos (tabela) → documentos → dados abertos (CSV) → FAQ → quem somos → doação → rodapé escuro.
- **Arredondado:** faixas escuras com `rounded-b-[40/64px]` e `rounded-t-[40/64px]`; cards `--radius-lg`; botões e busca em pílula.
- **Busca do cabeçalho:** dispara o evento `portal:search`, que filtra a tabela de lançamentos e rola até ela.

---

## v3: IDENTIDADE REAL DA APAC (substitui paleta e conteúdo da v2)

Fontes: logo `LOGO-APAC-JPG.jpg.jpeg` e `ESTATUTO APAC-1.pdf` (estatuto de 2024, averbado em 15/05/2024).

- **Nome:** APAC, Associação de Prevenção e Atenção ao Câncer, Linhares-ES. Fundada em 11/12/2006.
- **Cores extraídas da logo (amostragem de pixels):** índigo `#4C3E95` (anel externo e contorno das mãos), azul-claro `#AFDEF2` (anel interno). Sem laranja. Índigo com branco: 8,8:1. Texto sobre índigo usa `#DCD7F5`.
- **Logo:** `public/brand/apac-logo-{256,512}.png`, cantos transparentes. No fundo índigo, a logo vai dentro de círculo branco.
- **Categorias de despesa = atividades do art. 2º:** cestas básicas e alimentação, vales-transporte, exames laboratoriais, apoio psicológico, prevenção e doação de sangue, administrativo.
- **Fontes de receita = art. 29 e 31:** doações, parcerias e emendas parlamentares, mensalidades de associados, bazar, leilões/sorteios/rifas, rendimentos.
- **Prestação de contas = art. 18, 25, 27 e 32:** balancete semestral, parecer do conselho fiscal, assembleia em dezembro, divulgação por edital/e-mail/redes/site/WhatsApp, auditoria externa se necessário.
- **Valores financeiros continuam de exemplo.** Dados institucionais (nome, endereço, regras) vêm do estatuto. CNPJ lido de documento escaneado: conferir.

---

## v4: BRANCO COM AS CORES DA LOGO (substitui as v3 e a tentativa em turquesa)

Pedido do cliente: fundo branco e cores iguais às da logo. A tentativa em turquesa foi descartada: o "turquesa" pedido era o azul-claro da logo.

- Cores medidas na logo: índigo `#4C3E95`, azul-claro `#AFDEF2`. Fundo `#ffffff`, texto `#1e1b3a`.
- Áreas grandes (barra superior, faixa de números, bloco de Despesas, chamada para doar) em azul-claro com texto índigo. Índigo só em texto, botões, links e no rodapé.
- Só branco e azul: nada de verde, âmbar ou magenta. Séries de dados em `--series-1..6`, família azul do escuro ao claro (versão clara e escura). Gráfico mensal: índigo e azul-claro. O rótulo ao lado de cada barra carrega o significado.
- Não rodar `pnpm build` com o `pnpm dev` ligado: os dois usam `.next` e o dev passa a servir CSS antigo.


# OrgMind Atlas — Single-Page Site Plan

A serious, enterprise-grade, privacy-first Russian product site. All Russian copy from the spec is preserved verbatim — no rewriting, translating, or "improving".

## 1. Routing & Structure

Single page at `/` with anchor navigation (TanStack Start route `src/routes/index.tsx`). Anchors:
`#overview`, `#problem`, `#what-atlas-does`, `#privacy`, `#quality`, `#architecture`, `#how-it-works`, `#use-cases`, `#delivery`, `#why-orgmind`, `#difference`, `#contact`.

Header nav links (per spec): Обзор, Конфиденциальность, Архитектура, Контроль качества, Сценарии, Внедрение, Контакты.

`<html lang="ru">` set in `__root.tsx`.

## 2. Design System (`src/styles.css`)

"Private Intelligence Console" aesthetic. Restrained enterprise palette via oklch tokens:

- `--background`: off-white (~oklch(0.985 0.003 250))
- `--foreground`: deep navy/near-black (~oklch(0.18 0.03 260))
- `--surface-dark`: near-black navy for hero / privacy / final CTA
- `--surface-dark-foreground`: off-white
- `--card`: white, thin border
- `--border`: subtle cool gray
- `--accent` (muted cyan/blue): for links, lines, diagram highlights
- `--verified` (soft teal/green): for "protected" / verified states only
- `--muted-foreground`: cool gray

Typography: Inter (via Google Fonts link in `__root.tsx`). Large confident headings, compact card body. Generous spacing, thin 1px borders, minimal radius (~6px), no gradients/sparkles/3D.

## 3. Components (`src/components/atlas/`)

- `Header.tsx` — sticky/fixed, logo "OrgMind Atlas" left, anchor nav right, "Запросить оценку" button, mobile hamburger sheet.
- `Hero.tsx` — two-column. Right: SVG architecture diagram showing Документы → Индексация → Контроль доступа → Достоверные ответы with nodes (Локально, Частное облако, Контролируемое облако, Источники, Поиск, Контроль качества). Hand-coded SVG, no images.
- `Problem.tsx` — light, intro + 2×3 card grid + closing line.
- `WhatAtlasDoes.tsx` — intro + 6 capability cards. Includes example-questions carousel.
- `ExamplesCarousel.tsx` — embla-carousel (already in shadcn `carousel.tsx`), 2–3 cards desktop / 1 mobile, each card shows Вопрос / Ответ / Источник (source styled as non-clickable reference chip).
- `Privacy.tsx` — DARK section, 3 deployment cards + security controls checklist + thesis + closing.
- `Quality.tsx` — light, visual loop SVG (Тестовые вопросы → Поиск источников → Ответ → Проверка → Обратная связь → Улучшение) + 9 quality cards.
- `Architecture.tsx` — modular diagram + 6 architecture cards.
- `HowItWorks.tsx` — 8 numbered step cards.
- `UseCases.tsx` — 7-card grid (3 cols desktop / 1 col mobile), each with Ценность highlight.
- `Delivery.tsx` — 5-step horizontal timeline desktop, stacked mobile, each step shows Результат block + key thesis.
- `WhyOrgMind.tsx` — two big metric blocks (6+ лет / 18+ лет) + 4 trust cards.
- `Difference.tsx` — two-column comparison table (Обычный RAG-чатбот vs OrgMind Atlas).
- `FinalCTA.tsx` — DARK centered CTA.
- `Footer.tsx` — brand + 4 columns (Продукт, Развертывание, OrgMind, Доверие) + footer CTA.

All copy pasted verbatim from spec. CTA buttons are presentational (no form submission wiring requested) — they smooth-scroll to `#contact`.

## 4. SEO (`src/routes/index.tsx` `head()`)

- title: `OrgMind Atlas — приватный ИИ-агент для корпоративных знаний`
- meta description, og:title, og:description per spec
- canonical: `/` (relative — domain not deployed yet)
- og:type: website
- `__root.tsx`: set `<html lang="ru">`, viewport, charset. No og:image (none provided).

## 5. Responsive

Tailwind responsive: max-w ~1200px container, `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`, hero stacks on mobile, header collapses into Sheet, diagrams degrade to stacked cards on mobile.

## 6. Out of Scope

- No backend / form submission (CTAs scroll to contact section).
- No Lovable Cloud (no data, auth, or storage requirements stated).
- No real photography or generated imagery — diagrams are hand-coded SVG matching the spec's "no robots/brains/sparkles" rule.

## Technical Notes

- Stack: existing TanStack Start + Tailwind v4 + shadcn (button, card, carousel, sheet).
- Files to add: ~14 components under `src/components/atlas/`, update `src/routes/index.tsx`, update `src/routes/__root.tsx` (lang + Inter font), extend `src/styles.css` tokens.
- No new dependencies needed (carousel/sheet already present).

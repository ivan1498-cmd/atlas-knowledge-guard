## Goal

Make the cards in 7 sections more visually appealing and tighter on mobile. Boost the visibility of the "Примеры вопросов" carousel. No copy changes anywhere.

## Sections in scope

1. **Проблема** (`Problem.tsx`)
2. **Что делает Atlas** (`WhatAtlasDoes.tsx`)
3. **Контроль качества** (`Quality.tsx`)
4. **Примеры вопросов** (`ExamplesCarousel.tsx`) — emphasize
5. **Архитектура** (`Architecture.tsx`)
6. **Как это работает** (`HowItWorks.tsx`)
7. **Сценарии** (`UseCases.tsx`)
8. **Почему OrgMind** (`WhyOrgMind.tsx`)

## Visual approach (consistent across sections)

- **Card styling**: keep current `atlas-card` base; add small refinements — softer rounded corners (`rounded-2xl`), subtle gradient top border or accent corner badge, refined hover lift (shadow + translate-y), light gradient background wash on hover.
- **Iconography / numbering**: where cards have a clear list (Problem, HowItWorks, UseCases, WhyOrgMind feature cards), add a small accent-colored numeral chip or icon dot in the top-left so cards scan faster.
- **Color accents**: use existing `--accent` token for chips, hairlines, and the gradient border (already in styles.css). No new color tokens.
- **Mobile compactness**:
  - Reduce card padding from `p-6` → `p-4 sm:p-6` (and `p-8` → `p-5 sm:p-8`).
  - Tighten text spacing (`mt-2`/`mt-3` stays; reduce grid `gap-4` → `gap-3 sm:gap-4`).
  - Reduce section vertical padding on mobile via Section component check (only if needed; otherwise per-section).
  - Smaller heading sizes inside cards on mobile where appropriate.

## Per-section specifics

- **Проблема**: cards already have numbered chip; refine chip styling (gradient bg), tighten mobile padding, add hover lift.
- **Что делает Atlas**: 6 capability cards — add small accent dot/icon to each, soft hover, mobile padding tighten.
- **Контроль качества**: 9 cards — add accent corner accent and hover state; the "Цикл качества" pill row stays but gets slightly more bounce/contrast.
- **Примеры вопросов** (emphasize):
  - Wrap in a more prominent container: gradient background panel, label "Примеры вопросов" enlarged with accent eyebrow chip, soft shadow + ring, slightly larger min-height so it draws attention.
  - Add subtle pulse/glow on the active example or a stronger accent border.
- **Архитектура**: cards refined but kept understated (user said "not too posh") — rounded corners, hairline accent top, mobile padding tighten. No heavy gradients here.
- **Как это работает**: numbered step cards — improve number badge, hover lift, mobile compact.
- **Сценарии**: 7 use-case cards — accent dot, hover lift, keep the "Ценность" footer but give it a slightly stronger accent treatment.
- **Почему OrgMind**: the two big stat cards get a richer gradient background and shadow; the 4 feature cards get the same accent-dot treatment as the rest.

## Out of scope

- All Russian copy stays byte-identical.
- No changes to Hero, Privacy, Delivery, Difference, FinalCTA, Header, Footer.
- No new dependencies, no design tokens added.

## Files to edit

- `src/components/atlas/Problem.tsx`
- `src/components/atlas/WhatAtlasDoes.tsx`
- `src/components/atlas/Quality.tsx`
- `src/components/atlas/ExamplesCarousel.tsx`
- `src/components/atlas/Architecture.tsx`
- `src/components/atlas/HowItWorks.tsx`
- `src/components/atlas/UseCases.tsx`
- `src/components/atlas/WhyOrgMind.tsx`
- Possibly `src/styles.css` — add 1–2 small utility classes (e.g. `atlas-card-hover`, accent-chip gradient) if it reduces repetition. No token changes.

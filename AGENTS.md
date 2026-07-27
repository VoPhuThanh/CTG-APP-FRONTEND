# CTG-APP Public Frontend Instructions

## Repository purpose

Public customer-facing bilingual website for CTG-APP.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- next-intl
- Motion
- shadcn-style primitives where useful
- React Icons or appropriate icon sources for brand icons

Do not introduce Ant Design.

## Commands

Inspect `package.json` first. Expected commands include:

```text
npm run dev
npm run typecheck
npm run lint
npm run build
npm run check
```

Avoid broad formatting if it would create unrelated changes.

## Localization

- Vietnamese is the default locale.
- `/` renders Vietnamese.
- `/en` renders English.
- Static UI text uses `next-intl`.
- CMS-managed data uses backend bilingual fields and existing localization helpers.
- Preserve locale when navigating.
- Do not add nested `<html>` or `<body>` elements inside locale layouts.

## Architecture

Feature code belongs under:

```text
src/modules/<module>/
```

Shared public components belong under:

```text
src/shared/components/
```

Reuse the established:

- site header,
- site footer,
- public API client,
- localization helpers,
- carousel primitives,
- motion wrappers,
- form and UI primitives.

Use server components for public data where practical. Use client components only for interaction, animation, browser state, carousels, and forms.

## Backend contract awareness

Inspect the corresponding `ctg-app-backend` public route, DTO, mapper, enums, and service filtering before integrating data. Do not guess endpoint names or response shapes.

Public pages must not call protected CMS endpoints.

## Visual implementation

- Treat supplied screenshots and notes as the visual source of truth.
- Translate references into the repository's existing tokens and components.
- Match layout, hierarchy, spacing, imagery, interaction, and responsive behavior.
- Do not declare visual completion from compilation alone.
- Run the page and compare desktop and mobile viewports.
- Store reusable references under `docs/design-references/`.

## UI rules

- Do not make the public site look like an admin dashboard.
- Preserve established typography and responsive containers.
- Reuse shared header and footer.
- Keep animation deliberate and accessible.
- Do not add a new design system for a single page.
- Brand icons may use React Icons because Lucide does not provide the needed brand icons.

## Forms

- Frontend validation improves UX; backend validation is authoritative.
- Customer-lead fields and consent behavior must match the backend contract.
- Do not expose internal lead status or notes.
- Handle success, validation, network, and retry behavior clearly.

## Validation

Run:

```text
npm run typecheck
npm run lint
npm run build
```

Also inspect affected pages in a browser for:

- both locales,
- desktop and mobile,
- links and navigation,
- loading/failure states,
- animation and carousel behavior where relevant.

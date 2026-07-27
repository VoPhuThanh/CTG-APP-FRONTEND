# Public memberships page handoff

## Route and composition

- Vietnamese: `/memberships`
- English: `/en/memberships`
- The locale layout supplies the shared site header and footer.
- Page order is the shared membership banner, compact interactive pricing
  configurator, always-visible all-level benefit matrix, and shared club-tour
  registration form.
- Existing navigation continues to use `/memberships`; no duplicate pricing
  route was introduced.

## Public contract and request architecture

The server page requests `GET /memberships/public/levels` once and public clubs
once in parallel. The confirmed membership response is an ordered array of
published levels containing:

- bilingual level names, short descriptions, and long descriptions;
- nullable managed `imageAsset` summaries;
- nested published plans with decimal-string `totalPrice`, currency, duration,
  localized labels, feature flags, and display ordering;
- nested active benefits with stable IDs, bilingual names/descriptions, and
  display ordering.

No client membership component imports the API. Level and plan changes update a
small local selection state and never navigate or refetch. Plan and benefit
endpoints are not called. Membership and club failures remain independent, and
an empty membership catalogue still preserves registration.

## Selection and pricing

Levels, plans, and benefits are copied before deterministic sorting. Initial
selection prefers the first featured ordered level and plan, then the first
ordered item. Changing level automatically chooses a valid featured or first
plan owned by that level. Invalid or stale selections resolve safely through a
shared state utility; this logic is not duplicated in components.

The stored total is authoritative. Monthly price is total divided by duration
months, and daily price is monthly divided by 30. Decimal validation and
locale/currency formatting remain in `membership-price.ts`. Invalid prices,
zero durations, and levels without plans render localized updating states.

## Media and localized content

The shared banner keeps the repository-owned `/images/weight-lifting.jpg`
background. The configurator intentionally renders the repository-owned
decorative `/images/membership-model.png` beside the enlarged level selector,
plans, and pricing. The public `imageAsset` remains in the response type but is
not used by this composition.

Level and benefit text ignores empty localized strings and falls back to the
other locale. Level and plan descriptions are intentionally omitted from the
compact pricing panel. Benefit descriptions render below the name only when
they add distinct content.

## All-level benefit matrix

The comparison is always rendered, including for a one-level catalogue. A
single semantic table is used at desktop, tablet, and mobile; there is no
pairwise mobile data model and no expand/collapse control.

- Benefit union and inclusion use stable `benefit.id` values.
- Benefits sort by `displayOrder`, English name, and ID; levels retain backend
  order with deterministic tie-breaks.
- One header row contains the benefit heading and every membership heading.
- Every benefit row contains a green accessible check when included and an
  intentionally empty visual cell when excluded.
- Desktop centers the table over the existing gym background with a red edge
  and alternating rows.
- Narrow screens use compact wrapping type so normal catalogues keep all
  columns visible in the vertically long reference treatment.
- Catalogues above six membership columns may scroll inside the table wrapper;
  the page itself must not overflow horizontally.

## Shared registration

`ClubTourRegistrationSection` remains unchanged except for its existing
`interestedMembershipLevelId` input. The current locally selected level ID is
submitted with the lead while shared fields, validation, consent, success,
failure, and retry behavior stay intact.

## Verification status

Focused tests cover default and changed selections, automatic plan fallback,
pricing calculations, stable-ID benefit presence, localized fallbacks, managed
media omission, semantic matrix output, empty data, and one membership request
despite subsequent local selections.

Verification completed at 1920x1080, 768x1024, and 375x812 in Vietnamese and
English. The full live matrix stayed inside the viewport, level/plan changes
updated prices without navigation, registration followed the matrix, and the
browser console was clean. Scoped formatter, 21 tests, typecheck, lint, and the
network-enabled production build passed. The first sandboxed build was blocked
only by Google Fonts access. `git diff --check` is part of the final handoff
review.

The repository context command remains unavailable because
`scripts/context.mjs` is absent.

## Known content limitations

- Selection state is intentionally not synchronized into the URL because that
  could rerun the server page and violate the one-request interaction contract.
- The current live seed has three published levels and seven unique benefits.
  Its null managed membership artwork does not affect the explicit decorative
  configurator model.
- The UI-owned comparison background contains a source watermark; replacing it
  with licensed brand imagery is a separate content-asset task.

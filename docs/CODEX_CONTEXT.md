# Public Frontend Context for Codex

## Locale behavior

- Default Vietnamese route: `/`
- English route: `/en`
- `next-intl` uses locale-prefix-as-needed behavior.

## Public main-page banners

- Clubs, Services, Memberships, and News request the shared public endpoint
  `GET /banners/public?placement=<placement>` with the canonical mapping
  `clubs -> club`, `services -> service`, `memberships -> membership`, and
  `news -> news`.
- The backend is responsible for returning only published, started,
  non-expired banners in deterministic `displayOrder`, `publishedAt`, then
  `id` order. Each page selects the first item; an absent placement is `[]`.
- The shared `MainPageBanner` renders `imageAsset` on desktop and
  `mobileImageAsset` below the `sm` breakpoint when both contain safe public
  URLs. If mobile media is absent or unusable, desktop media remains active at
  every width. Asset alt text follows requested-locale then other-locale
  fallback through the shared media helper.
- An empty response, missing/invalid desktop asset, or banner API failure uses
  the page's existing repository image as an intentional last-resort fallback.
  The banner request is independent of existing page data failures.
- Banner requests use the public client's default `cache: 'no-store'`, so CMS
  changes appear on the next normal page request after backend/API caches, if
  any, are refreshed. Pages do not query the media library per asset.
- The public DTO does not expose lifecycle fields. Inactive, draft, future, and
  expired filtering is authoritative backend behavior and cannot be repeated
  from the serialized frontend response.

## Existing shared areas

The repository includes shared:

- site header and footer,
- language switcher,
- carousels, arrows, and dots,
- motion/reveal wrappers,
- informational page wrapper,
- public API client,
- localized-field helpers,
- UI primitives.

Inspect these before creating new equivalents.

## Current home-page areas

Implemented or established home-page work includes:

- hero carousel
- services
- BMI/customer-lead section
- before/after section
- posts
- shared header and footer

Club-page work is the next major public page area.

## Visual reference convention

Desktop screenshots are generally fullscreen `1920 x 1080` unless documented otherwise. Annotated screenshots need accompanying notes that explain content source, navigation, imagery, and behavior.

## Data ownership

The backend is the source of truth for public endpoint filtering and serialized data. The frontend selects localized fields and presents them responsively.

## Public services page

### Page structure

The `/services` and `/en/services` routes render, in order:

1. The global header from the locale layout
2. The shared `MainPageBanner` with the services banner configuration
3. A centered services introduction
4. A responsive service selector with a frontend-owned `All` tile
5. A responsive 1/2/3-column variant grid with six-at-a-time reveal
6. The existing `ClubTourRegistrationSection`
7. The global footer from the locale layout

### Selection and URL behavior

- `GET /services/public` supplies published services in backend order, with every published variant nested in `service.variants`.
- `All` is selected when the URL has no valid selection, so the initial list contains every eligible nested variant.
- `?service=<slug>` remains the optional public selection state; selecting `All` removes the query parameter and invalid slugs are normalized back to `All`.
- Selection uses `history.pushState`, while browser back/forward is handled through `popstate`; neither interaction causes an API request.
- Each filter change resets the visible window to six variants.
- Flattening the `All` list preserves service and nested variant order and deduplicates defensively by variant ID.

### Public API and local reveal

- The main page makes one services request: `GET /services/public`.
- The response contract is `PublicService[]`; each service contains its card fields, nested `imageAsset`, and `variants: PublicServiceVariant[]`.
- Each variant includes its parent `serviceId`, bilingual content, nested `imageAsset`, duration/calorie/skill metadata, ordering fields, and published club summaries.
- The main page does not call the separate public variant-list endpoint and does not send backend pagination parameters.
- All received variants stay in memory. `See more` increases the visible count by six, clamps to the filtered total, preserves the active filter, and disappears at exhaustion.

### Loading, empty, error, and image behavior

- The route-level loading UI mirrors the selector and six-card grid shape.
- A failed service-list request leaves the banner and registration section intact and shows a localized error state.
- No published services and a filter with zero published variants have separate localized empty states.
- Missing or malformed service/variant media assets render a branded fallback instead of reaching `next/image`.
- Variant cards link through the locale-aware detail route using the owning service slug and variant slug.

### Component and file structure

- Server composition: `src/app/[locale]/services/page.tsx`
- API and contract types: `src/modules/services/api/service.api.ts`, `src/modules/services/types/service.types.ts`
- Client composition: `src/modules/services/components/service-page-content.tsx`
- URL and local reveal controller: `src/modules/services/hooks/use-service-page-controller.ts`
- Pure filtering/window helpers and tests: `src/modules/services/utils/service-page-state.ts` and `service-page-state.test.ts`
- Presentational components: `service-selector.tsx`, `service-variant-grid.tsx`, and `service-variant-card.tsx`

### Shared reuse and extensions

- Reused: locale layout header/footer, `MainPageBanner`, public API client, localized-field helpers, `Reveal`, shared `Button`, `PublicMediaImage`, and `ClubTourRegistrationSection`.
- Service and variant editorial imagery uses nested public media assets and the shared safe-source/localized-alt path. The `All` selector alone uses the intentional repository-owned services image.
- Selectors use real buttons with `aria-pressed`, a check mark, a red border, and visible focus rings, so selection is not communicated by color alone.
- Desktop uses three selector/grid columns, intermediate widths use two variant columns, and mobile uses one variant column without a horizontal selector rail.

### Localization

The `services` namespace in both locale files contains banner copy, the services introduction, `All` selector labels, variant result counts and metadata, actions, empty/error states, and detail-page copy.

CMS-managed service and variant names/descriptions continue to use bilingual backend fields through the existing localized-field helpers. Registration copy continues to reuse `clubs.registration.*`.

### Media ownership

- CMS-controlled service and variant card images are `imageAsset` summaries with the established public media shape: `id`, `url`, bilingual alt text, dimensions, and MIME type.
- Legacy URL fields may still be serialized by the backend for migration compatibility, but this page intentionally does not use them.
- Repository-owned banner, registration background, selector `All` artwork, icons, and decorative CSS remain frontend assets.

### Verification on 2026-07-20

- Scoped Prettier, `npm run lint`, `npm run typecheck`, `npm test`, production build, and `git diff --check`: passed.
- The focused services state/API tests cover the initial all-variant state, six-item window, six-more reveal, final partial batch, exhaustion, filtering, reset, `All` restoration, deduplication, empty data, missing media, localized content, and exactly one `/services/public` request.
- The live backend response matched the nested DTO/mapper contract: four published services and seven total nested variants in the final seed snapshot.
- Browser inspection covered Vietnamese at 1440 x 900 and English at 390 x 844. Desktop visually matched the reference hierarchy; mobile geometry confirmed two selector columns, one variant column, and no document overflow.
- Service selection, `aria-pressed`, query updates, `All`, browser back navigation, localized detail links, registration/footer placement, and the absence of client variant-list requests were verified live.

### Runtime limitations

- The live seven-variant snapshot showed six cards initially; one `See more` action revealed the final card, removed the button, preserved `All`, and issued no variant-list request. The 15-variant automated fixture also covers two full reveal windows.
- Mobile bitmap capture timed out twice. Mobile verification used the live accessibility tree, DOM geometry, navigation, and interaction state instead.

## Public service-variant detail page

### Route and backend contract

- Vietnamese: `/services/:serviceSlug/:variantSlug`
- English: `/en/services/:serviceSlug/:variantSlug`
- Public source: `GET /services/public/:serviceSlug/variants/:variantSlug`
- The nested route is authoritative for the parent/child match. A missing, unpublished, deleted, or mismatched service/variant returns the shared Next.js 404 through `PublicApiError` handling.
- `PublicServiceVariant` remains the lightweight card/list type. `PublicServiceVariantDetail` adds `bannerImageAsset`, `modelImageAsset`, the parent service summary, and the exact published `clubs` subset returned by the backend.

### Page structure and shared components

The detail route renders, in order:

1. `DetailPageHeading` with Services, parent service, and current variant breadcrumbs
2. `MainPageBanner` in its compact detail size
3. `ServiceVariantIntroduction`
4. `ServiceVariantFacts`
5. `ServiceVariantBenefits`
6. the existing `ClubTourRegistrationSection`
7. the global footer from the locale layout

`DetailPageHeading` is the generic shared extraction of the former club-only heading. The club detail route now uses it too. It renders one semantic `h1`, an ordered breadcrumb list, locale-aware links, and `aria-current` on the current page.

`MainPageBanner` keeps its existing default behavior and adds opt-in detail sizing plus a non-heading title element. This lets the detail breadcrumb strip remain the single `h1` while retaining the visual banner title.

### Content and image semantics

- `shortDescriptionEn/Vi` is used only in the introduction.
- `descriptionEn/Vi` is used only in the benefits section.
- A missing long description uses localized static benefits copy and never repeats the short description.
- Banner fallback order: valid `bannerImageAsset`, valid card `imageAsset`, then the established repository-owned services banner.
- `modelImageAsset` is independent. If it is absent or unusable, the model area is omitted; banner/thumbnail media is not repurposed as a model.
- Service selector and variant cards consume only their nested `imageAsset` summaries.
- All managed service media uses the shared public-media URL validation before reaching `next/image`.
- The frontend consumes nested summaries already present in public responses and never queries the media library per image.

### Facts, availability, and lead capture

- Facts are duration, calories, exact available clubs, and skill level.
- Duration and calorie gaps use a localized neutral updating label.
- Calories support full range, minimum-only, maximum-only, and neither.
- Known skill enums are localized; an unknown runtime value safely falls back to the all-levels label.
- One or two clubs show localized names. More than two show a localized count. Zero clubs shows an availability-updating message and does not claim that every club offers the variant.
- The registration form prefers `variant.clubs`. When that exact subset is empty, it fetches all published clubs only as lead-capture options; those fallback options are not displayed as variant availability.
- The form now accepts the optional existing `interestedServiceId` contract and sends the parent service ID. No speculative variant-interest field was added.

### Service-main navigation and localization

- Variant cards are locale-aware links to `/services/:serviceSlug/:variantSlug`.
- The selected parent service slug is passed through the existing grid composition, so no second service lookup is introduced.
- Selector, pagination, load-more caching, missing-image states, and grid behavior remain unchanged.
- New static detail, fact, benefit, fallback, and accessible-link copy lives under `services` in both `src/languages/vi.json` and `src/languages/en.json`.

### Visual reference and responsive behavior

- Reusable references are stored under `docs/design-references/service-variant-detail/`.
- Desktop uses the reference's wide banner, 40/60 text/model introduction, four fact columns, and four benefit columns.
- Mobile keeps the reference's text-before-model order and shows one portrait fact or benefit at a time with localized previous/next controls. Tablet uses two columns, while desktop shows all four items in one row.
- Fact cards use the established `/public/images/card-1.jpg` through `card-4.jpg` assets in 3:4 containers with readable dark overlays.
- Variant headings use explicit line height, wrapping, and vertical padding so Vietnamese accents and long localized names are not clipped.
- The implementation uses existing CTG reds, slate neutrals, typography, motion wrappers, responsive containers, registration section, and footer rather than introducing a separate page design system.

### Verification on 2026-07-15

- Live public endpoint responses matched the finalized handoff, including separate banner/model fields and exact club subsets.
- Vietnamese and English detail routes returned HTTP 200 for the seeded `gym/weight-lifting` and `dance/zumba` variants.
- An invalid variant returned HTTP 404.
- Scoped Prettier, `npm run typecheck`, and `npm run lint` passed after implementation.
- `npm run build` passed after allowing the configured Google Fonts request.
- Browser visual inspection remained unavailable after repeated retries because the in-app browser connection failed before a tab could be opened. No standalone browser runner was substituted.

## Public memberships and pricing page

### Route, structure, and shared composition

- Canonical Vietnamese route: `/memberships`
- Canonical English route: `/en/memberships`
- The locale layout provides the site header and footer. The page uses the
  shared `MainPageBanner`, compact membership configurator, always-visible
  all-level comparison matrix, and shared `ClubTourRegistrationSection` in
  that order.
- Existing header, footer, club CTA, and floating-promotion links already use
  `/memberships`; no duplicate pricing page was created.

### Public API and local interaction

- The server page fetches `GET /memberships/public/levels` once and public clubs
  in parallel.
- The confirmed public response contains complete published levels with nested
  eligible `plans` and `benefits`; level fields include bilingual names,
  short/long descriptions, nullable managed `imageAsset`, feature state, and
  display order. Plan fields include level ID, duration, decimal-string
  `totalPrice`, currency, bilingual labels, feature state, and display order.
  Benefit fields include stable ID, bilingual names/descriptions, and display
  order.
- All level and plan interaction is client-local and makes no further
  membership request.
- Initial selection is the first featured level/plan by deterministic ordering,
  then the first ordered item. Changing level resets to that level's featured or
  first plan.
- Live URL state is omitted because App Router navigation could refetch the
  server page. This preserves the central no-refetch rule at the cost of
  shareable selection state.
- The backend currently applies nested public-eligibility predicates in `LEFT
JOIN` conditions, so published levels with empty plan or benefit arrays remain
  representable. No backend issue is outstanding.

### Pricing, images, and descriptions

- Total price is authoritative. Monthly estimate is total divided by duration
  months; daily estimate is monthly divided by 30.
- Decimal parsing and locale/currency formatting live in a focused utility.
  VND displays no fractional digits; other currencies retain their native
  minor-unit behavior. Invalid prices and zero/invalid durations produce a
  localized fallback.
- `MainPageBanner` uses the UI-owned `/images/weight-lifting.jpg` membership
  banner. The configurator intentionally uses the repository-owned decorative
  `/images/membership-model.png` beside the level and plan controls; the public
  `imageAsset` remains part of the response contract but is not rendered in
  this composition.
- Level and plan descriptions are intentionally not rendered in the compact
  configurator.

### Benefits, comparison, and registration

- Benefit union and inclusion use IDs. The union sorts by display order,
  English name, and ID.
- The semantic comparison is always visible and uses one shared all-level data
  model at every viewport. It renders every returned benefit and membership
  level, green checks for inclusion, empty visual cells for exclusion, one
  correctly structured header row, a red accent edge, and alternating rows.
- Mobile compresses the complete matrix into the narrow, vertically long
  reference treatment. More than six membership columns may scroll inside the
  table wrapper; page-wide horizontal overflow is not allowed.
- The shared registration form now accepts optional
  `interestedMembershipLevelId`, which updates with local level selection while
  preserving all existing fields, consent, validation, and submission behavior.
- Membership and club failures remain independent; empty membership data still
  preserves registration.

### Localization, visual references, and responsive decisions

- Static copy lives under `memberships.*` in both locale files. Shared
  registration copy continues to use `clubs.registration.*`; CMS names and
  descriptions use focused membership localization helpers that ignore empty
  strings before falling back across locales.
- Inspiration-only screenshots and notes are stored under
  `docs/design-references/memberships/`. The task brief, not those screenshots,
  is the final layout and interaction specification.
- Desktop uses a compact `max-w-6xl` selector/pricing/artwork grid. Narrow
  layouts wrap level options, use compact duration slots, and render the same
  full all-level matrix as desktop.

### Verification on 2026-07-20

- Scoped Prettier, `npm test` (21 tests), `npm run typecheck`, and
  `npm run lint`: passed.
- `npm run build`: the sandboxed attempt reached only the configured Google
  Fonts network restriction; the network-enabled rerun passed and included the
  memberships route in the production manifest.
- In-app browser inspection covered 1920x1080, 768x1024, and 375x812. Vietnamese
  and English both rendered the full three-level/seven-benefit live matrix with
  one correct header row and no document-level horizontal overflow.
- Browser clicks changed Staff Membership to Gói Admin, automatically selected
  its featured 24-month plan, then changed to 12 months. Prices changed to the
  correct total/month/day values without URL navigation or another membership
  request.
- Desktop and mobile screenshots confirmed compact selectors, selected red
  underlines, the red-edged gym-backed matrix, aligned green checks, readable
  wrapped first-column text, and registration directly after the matrix.
- Browser console: no warnings, runtime errors, or hydration errors. No customer
  lead was submitted.
- The live membership response currently has null `imageAsset` for all three
  levels. This no longer affects the configurator because its model artwork is
  an explicit repository-owned design asset.

## Public editorial media and post HTML (recovered 2026-07-20)

- `/news` and `/news/[slug]` remain the canonical locale-aware public routes.
  Legacy `/posts` forms permanently redirect, and global/home links use `/news`.
- Catalogue category, explicit search, and numbered pagination state is held in
  normalized URL parameters and sent to the public post API with a 12-item page
  size. Categories use a five-minute server cache.
- Catalogue presentation is three-column desktop, two-column tablet, and compact
  horizontal mobile cards. Pagination focuses `#news-results`; independent
  category, catalogue, empty, media, date, and registration states are localized.
- Public nested media assets have the exact shape `id`, `url`, `altTextEn`,
  `altTextVi`, `width`, `height`, and `mimeType`. The frontend does not model
  internal asset names, storage keys, activity flags, or other CMS metadata.
- Hero banners, service and variant media, club/facility covers and galleries,
  membership imagery, and post covers consume only their nested managed asset
  relations. Deprecated URL fields are no longer modeled or rendered. Invalid,
  missing, or null assets collapse to the existing component-specific fallback.
- Alt text uses the requested asset locale, then the other asset locale, then the
  component's accessible content fallback. Reusable selection and validation live
  in `src/shared/utils/public-media-asset.ts` and the shared fill-image renderer.
- `next/image` accepts only the configured `MEDIA_PUBLIC_BASE_URL` `/images/**`
  path. The default is local MinIO; staging and production provide their exact
  base URL through the same environment variable. Wildcard remote hosts are not
  allowed. `MEDIA_ALLOW_LOCAL_IP=true` is a local-development-only opt-in.
  Valid external URL-only managed records render through native images instead
  of widening or violating the Next image-host allowlist.
- Post list responses stay compact and do not model HTML or legacy content URLs.
  Post detail models the backend's resolved localized HTML fields plus its current
  compatibility aliases. Rendering never reads `contentUrlEn`/`contentUrlVi`,
  fetches an external article, or uses an iframe.
- Detail HTML locale order is requested locale then the other locale, with a
  localized fallback notice and a controlled no-content state. Backend-resolved
  HTML is rendered server-side inside one semantic article. A server-compatible
  defense-in-depth allowlist removes scripts, event handlers, embeds, forms, and
  unsafe schemes while retaining headings, lists, links, figures, captions,
  tables, code blocks, and responsive managed images.
- Editorial assets are backend-controlled: banners, service/variant images,
  club/facility covers and club galleries, membership level images, post covers,
  and inline post images. Repository-owned logos, icons, carousel controls,
  decorative section backgrounds, fact-card art, and registration backgrounds
  remain local UI assets and must not be migrated without a backend contract.
- Future page work should consume the nested asset already present in its public
  DTO and must not query `/media-assets` per image. Do not reintroduce deprecated
  URL fields as public-rendering fallbacks.
- Confirmed backend limitation: public nested media summaries omit `isActive`, and
  current public mappers do not convert an inactive joined asset to `null`.
  Therefore the frontend can handle absent/unavailable URLs but cannot identify
  an inactive asset from serialized data. Hiding inactive nested assignments must
  be enforced by the backend contract.
- The supplied legacy screenshots are stored under
  `docs/design-references/news/` as inspiration only; the implementation brief
  remains the layout and interaction source of truth.
- Recovery verification on 2026-07-20: `npm run check` passed (formatter, lint,
  and typecheck), all seven focused post-content tests passed, the production
  build passed, and `git diff --check` passed.
- Live backend/MinIO browser checks covered `/`, `/services`, the managed-media
  club detail, `/memberships`, and Vietnamese/English legacy post detail at
  desktop and 390-pixel mobile overrides. Managed remote media returned 200 and
  rendered through `next/image`; localized/missing alt fallbacks, null and
  malformed membership images, legacy cover fallback, no-content post state,
  one-`h1` detail semantics, no iframe, and no document overflow were verified.
- Current seed data has no post with stored detail HTML, no post cover asset, and
  no membership image asset. Resolved HTML, cross-locale fallback, long content,
  figures/tables/images, and malicious markup assumptions are therefore covered
  by focused server-renderer tests rather than a seeded end-to-end page. Browser
  bitmap capture timed out; responsive verification used the live accessibility
  tree, DOM geometry, loaded-image dimensions, and console output.
- One remaining development-only warning is caused by cloned offscreen hero
  slides: Next.js reports that a managed `sizes="100vw"` image is not rendered at
  full width even though the active slide geometry is exactly viewport width.
  The active managed hero loads successfully and the initial clone flash/LCP
  warning was removed.
- The repository root layout still declares `lang="vi"` for every locale. A
  request-time `next-intl` lookup corrected English semantics but made the whole
  application dynamic, so it was not retained as part of this scoped feature.
  Correct SSR document language requires a separate root/locale layout decision.

## Relation-only media cleanup gate (2026-07-20)

- Public frontend types and renderers no longer consume `imageUrl`,
  `mobileImageUrl`, `coverImageUrl`, `galleryImageUrls`, `bannerImageUrl`,
  `modelImageUrl`, `contentUrlEn`, or `contentUrlVi`.
- Service-detail banner fallback is managed banner asset, managed card asset,
  then the UI-owned services banner. Missing card, model, club, facility,
  membership, and post assets use their existing gradient, omission, or page
  banner state.
- All content-bearing API requests use the shared client's default
  `cache: 'no-store'`; only post category labels use a five-minute cache. A CMS
  asset reassignment is therefore visible on the next normal page request and
  does not require a frontend deployment. Browser QA temporarily assigned the
  `weight-lifting` detail banner to the existing `service-banner` asset; the
  next normal public request rendered that managed URL. The CMS assignment was
  then restored to its original null state and the public API reconfirmed null.
- Removed editorial-only repository files after confirming zero source/doc
  references and a managed assignment for the corresponding public record:
  `gym-stock.jpg`, `club-2.jpg`, and `weight.jpg`.
- Retained unresolved editorial sources: `club-1.jpg`, `dance.jpg`,
  `group-x.jpg`, `pt.jpg`, and `post-example.jpg`. They remain the only valid
  local source for one or more unassigned public records in the current backend.
- Retained dual-purpose/UI-owned files: `gym-stock-2.jpg`,
  `weight-lifting.jpg`, and `club-tour-registration-bg.jpg`. They still have
  deliberate frontend UI references even where legacy backend data also points
  at them.
- Retained UI-owned asset families: `card-1.jpg` through `card-4.jpg`,
  `services-see-more.jpg`, `post-section-bg.jpg`, `floating-promo.jpg`,
  `page-banners/clubs.jpg`, `before-after/*`, `bmi/*`, `footer/*`, and the shared
  registration background. Logos, icons, and other non-editorial public assets
  remain frontend-owned.
- The cross-repository drop/delete gate is **not ready**. Current live data and
  backend dry-runs still report unassigned media; see
  `docs/handoffs/editorial-media-final-readiness.md` for the exact evidence and
  rollback sequence.

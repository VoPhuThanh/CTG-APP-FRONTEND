# Editorial media final cleanup readiness

Audit date: 2026-07-20

## Decision

**Not ready to drop backend compatibility columns or delete all remaining
frontend editorial files.** The public frontend is relation-only, and the CMS
write paths are relation-only, but current backend data still contains published
records whose managed slots are empty. The remaining repository files are a
deliberate migration checkpoint, not active frontend rendering fallbacks.

## Evidence by gate

| Gate                                                              | Result                                                          | Evidence                                                                                                                                                                                                                                                                                                                                                                              |
| ----------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Existing legacy image data imported or explicitly resolved        | **Blocked**                                                     | Live public responses still have null managed slots for one hero banner, three services, two variants, one club cover, both membership levels, and three of four post covers. Backend dry-runs found three remaining editorial assignments plus one invalid membership URL, and seven service assignments plus one invalid variant URL.                                               |
| CMS forms no longer create legacy URL values                      | **Pass**                                                        | Named editorial create/update payloads serialize asset IDs (`imageAssetId`, `mobileImageAssetId`, `coverImageAssetId`, `bannerImageAssetId`, `modelImageAssetId`, `galleryMedia`) and post HTML. Legacy strings remain read-only diagnostics/previews only. Generic `valueType=image_url` site settings remain a separate backend-supported scalar contract.                          |
| Public frontend no longer consumes legacy media/content URLs      | **Pass**                                                        | Source types and render paths omit `imageUrl`, `mobileImageUrl`, `coverImageUrl`, `galleryImageUrls`, `bannerImageUrl`, `modelImageUrl`, `contentUrlEn`, `contentUrlVi`, and per-image media lookups.                                                                                                                                                                                 |
| Post HTML imported or recreated                                   | **Pass for the one legacy-backed article; content gaps remain** | `new-comer-stories` returns stored and resolved English/Vietnamese HTML (331 characters each). The post-content dry-run reports both legacy sources skipped because database HTML is present, with zero unresolved. Three other published test posts have no HTML and no legacy content URL, so the public unavailable state remains intentional until editorial content is authored. |
| No required editorial file exists only in the frontend repository | **Blocked**                                                     | `club-1.jpg`, `dance.jpg`, `group-x.jpg`, `pt.jpg`, and `post-example.jpg` still correspond to unassigned records. `gym-stock-2.jpg` and `weight-lifting.jpg` also remain UI-referenced, so they are not deletion candidates.                                                                                                                                                         |
| Rollback/checkpoint strategy exists                               | **Pass**                                                        | See the sequence below. Compatibility columns remain untouched.                                                                                                                                                                                                                                                                                                                       |

## Current live assignment gaps

- Banner `Gym Stock Showcase 2`: desktop and mobile assets are null; both legacy
  fields point to `/images/gym-stock-2.jpg`.
- Services `dance`, `pt`, and `group-x`: `imageAsset` is null. Service variant
  `stretching` has null card/banner/model assets. `zumba` has a null card asset
  and a malformed legacy value.
- Variant `weight-lifting`: managed card and model exist, but the dedicated
  banner asset is null. The frontend now uses its managed card asset as the
  detail-banner fallback.
- Club `ctg-testing-club-1`: cover asset is null and the legacy source is
  `/images/club-1.jpg`.
- Membership levels `admin-membership` and `staff-membership`: image assets are
  null. The first legacy value is malformed; the second has no legacy value.
- Posts: `new-comer-stories` has a managed cover; `test-post-2`,
  `testing-requirement`, and `testing-post-3` have null cover assets while their
  legacy values point to `/images/post-example.jpg`.

## Dry-run checkpoints

Run from `ctg-app-backend` against the same database and the frontend `public`
directory:

```text
npm run import:editorial-media -- --source-dir="D:\Personal Project\ctg-app-frontend\public"
npm run import:service-media -- -- --source-dir="D:\Personal Project\ctg-app-frontend\public"
npm run import:post-content -- -- --source-root="D:\Personal Project\ctg-app-frontend\public"
```

Observed summaries:

- Editorial media: 12 candidates, 8 protected skips, 3 planned assignments, 1
  invalid/unresolved membership source.
- Service media: 8 candidates, 7 planned assignments, 1 invalid/unresolved
  variant source.
- Post content: 2 legacy candidates, both skipped because stored HTML exists, 0
  unresolved.

Post cover assignments are not covered by either current media importer and
must be assigned through the CMS or an explicitly reviewed backend operation.

## Repository asset disposition

Removed after zero-reference checks and confirmed managed placement:

- `public/images/gym-stock.jpg`
- `public/images/club-2.jpg`
- `public/images/weight.jpg`

Retained migration sources:

- `public/images/club-1.jpg`
- `public/images/dance.jpg`
- `public/images/group-x.jpg`
- `public/images/pt.jpg`
- `public/images/post-example.jpg`

Retained UI-owned or dual-purpose assets include the service/page banners,
registration background, fact-card art, comparison art, home-section
backgrounds, before/after images, BMI model, floating promotion, and footer
certification. A source-wide `/images/` inventory is recorded in
`docs/CODEX_CONTEXT.md`.

## Revalidation behavior

The shared public API client applies `cache: 'no-store'` unless a caller opts
into caching. Banners, services/variants, clubs/facilities, memberships, post
lists, and post detail all use that default. Only post categories opt into a
five-minute cache, and categories contain no editorial image relationship.
Therefore a CMS reassignment is read on the next normal page request without a
frontend source change or deployment. No broader cache invalidation was added.

Authenticated write-and-revert QA confirmed the behavior: the
`weight-lifting` variant's originally null `bannerImageAsset` was temporarily
assigned to `service-banner`; a normal public detail request immediately
rendered the new managed URL and localized asset alt. The CMS field was then
cleared, saved, and verified through the public API as null again. No test
assignment remains.

Managed URLs under the configured media base `/images/` path use `next/image`.
Valid external URL-only managed records use native image rendering, so they do
not require wildcard Next hosts and cannot trigger an unconfigured-host runtime
failure.

## Rollback and final deletion sequence

1. Before any apply run, snapshot PostgreSQL and the MinIO bucket and retain the
   dry-run JSON as the checkpoint.
2. Run the appropriate importer with explicit `--apply`, or resolve malformed
   and post-cover records through the CMS. Never overwrite an existing managed
   assignment.
3. Save the apply report, rerun all dry-runs, and require zero unresolved
   assignments for every file proposed for deletion.
4. Verify public DTOs in both locales, image HTTP status, CMS preview, and the
   frontend page after a normal reload.
5. Commit the frontend state before the next deletion batch. Remove a file only
   after `rg` finds no source reference and every legacy placement using it has
   a managed assignment.
6. Keep backend compatibility columns through a release checkpoint. Roll back
   by restoring the database/MinIO snapshots and the prior frontend commit; the
   three untracked files removed in this pass can be re-exported from their
   assigned managed objects if a local checkpoint is required.
7. Propose backend column removal only after this report is regenerated with all
   gates passing in the target environment.

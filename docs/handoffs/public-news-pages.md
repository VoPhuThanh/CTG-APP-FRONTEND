# Public news catalogue and article handoff

## Routes and public API

- Vietnamese catalogue and detail: `/news`, `/news/[slug]`
- English catalogue and detail: `/en/news`, `/en/news/[slug]`
- Legacy `/posts` routes permanently redirect to `/news`.

The frontend uses `GET /posts/public`, `GET /posts/public/categories`, and
`GET /posts/public/:slug`. List responses remain compact. The detail response
adds localized render-ready HTML.

## Media contract

Post lists and details return `coverImageAsset` as either `null` or:

```ts
type PublicMediaAsset = {
  id: string;
  url: string;
  altTextEn: string | null;
  altTextVi: string | null;
  width: number | null;
  height: number | null;
  mimeType: string | null;
};
```

`coverImageAsset.url` is the only editorial cover source consumed by the public
frontend. A missing or unusable relation renders the established card/banner
fallback. The frontend never makes a follow-up media-assets request. Alt text
falls back across locales and then to the localized post title.

## Article HTML contract

The public detail DTO currently returns `resolvedContentHtmlEn` and
`resolvedContentHtmlVi` as the canonical render-ready fields. It also returns
`contentHtmlEn` and `contentHtmlVi` as compatibility aliases. Managed inline
media markers have already been resolved to current public URLs by the backend.

The frontend selects requested locale, then the other locale. It does not model,
load, fetch, or render deprecated `contentUrlEn`/`contentUrlVi`. There are no
local article fragment files and no iframe path.

The backend remains the sanitization authority. A server-only frontend pass is
defense in depth: it preserves supported editorial headings, paragraphs, lists,
links, figures, captions, images, tables, blockquotes, and code while removing
scripts, event handlers, forms, embeds, unsafe schemes, and protocol-relative
images. External links receive safe target/rel attributes. Article CSS scopes
responsive images and horizontally scrollable tables/preformatted content.

## States and related content

- Empty requested-locale HTML falls back to the other locale with a notice.
- Both locales empty render the controlled unavailable state.
- A public API 404 calls `notFound()`.
- Related news fetches the same category, removes the current post, and shows at
  most six items in the responsive sidebar/below-article component.
- Missing post covers use the established banner/card fallback.

## Backend limitation

The public nested media summary does not expose `isActive`, and the current
mapper does not null inactive joined assets. The frontend therefore cannot
distinguish inactive assignments from active ones. Backend public serialization
must enforce any requirement to hide inactive nested assets.

import sanitizeHtml from 'sanitize-html';

import type { Locale } from '@/i18n/routing';
import type { PublicPostDetail } from '@/modules/posts/types/post.types';

const ALLOWED_TAGS = [
  'h2',
  'h3',
  'h4',
  'p',
  'strong',
  'em',
  'ul',
  'ol',
  'li',
  'a',
  'figure',
  'figcaption',
  'img',
  'blockquote',
  'hr',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'code',
  'pre',
  'br',
];

export type LocalizedPostContent =
  | {
      status: 'available';
      html: string;
      contentLocale: 'en' | 'vi';
      isFallback: boolean;
    }
  | {
      status: 'unavailable';
      reason: 'no_content';
    };

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

function isSafeImageSource(source: string): boolean {
  if (source.startsWith('/') && !source.startsWith('//')) {
    return true;
  }

  try {
    const url = new URL(source);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * The backend owns canonical sanitization and managed-media resolution. This
 * server-only pass is defense in depth and intentionally preserves the public
 * HTML features supported by the article stylesheet.
 */
export function sanitizePostHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: {
      a: ['href', 'title', 'target', 'rel'],
      img: [
        'src',
        'alt',
        'width',
        'height',
        'loading',
        'decoding',
        'data-media-asset-id',
      ],
      th: ['colspan', 'rowspan', 'scope'],
      td: ['colspan', 'rowspan'],
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    allowProtocolRelative: false,
    transformTags: {
      a: (_tagName, attributes) => {
        const href = attributes.href?.trim();
        const safeAttributes = { ...attributes };

        if (!href) {
          delete safeAttributes.href;
        } else {
          safeAttributes.href = href;
        }

        if (href && isExternalHref(href)) {
          safeAttributes.target = '_blank';
          safeAttributes.rel = 'noopener noreferrer';
        } else {
          delete safeAttributes.target;
          delete safeAttributes.rel;
        }

        return { tagName: 'a', attribs: safeAttributes };
      },
      img: (_tagName, attributes) => {
        const source = attributes.src?.trim() ?? '';

        if (!isSafeImageSource(source)) {
          return { tagName: 'span', attribs: {} };
        }

        return {
          tagName: 'img',
          attribs: {
            ...attributes,
            src: source,
            loading: 'lazy',
            decoding: 'async',
          },
        };
      },
    },
  });
}

function getResolvedHtml(
  resolvedHtml: string | null,
  compatibilityHtml: string | null,
): string | null {
  return resolvedHtml?.trim() || compatibilityHtml?.trim() || null;
}

export function getLocalizedPostContent(
  post: Pick<
    PublicPostDetail,
    | 'contentHtmlEn'
    | 'contentHtmlVi'
    | 'resolvedContentHtmlEn'
    | 'resolvedContentHtmlVi'
  >,
  locale: Locale,
): LocalizedPostContent {
  const requestedLocale: 'en' | 'vi' = locale === 'en' ? 'en' : 'vi';
  const htmlByLocale = {
    en: getResolvedHtml(post.resolvedContentHtmlEn, post.contentHtmlEn),
    vi: getResolvedHtml(post.resolvedContentHtmlVi, post.contentHtmlVi),
  };
  const fallbackLocale = requestedLocale === 'en' ? 'vi' : 'en';
  const contentLocale = htmlByLocale[requestedLocale]
    ? requestedLocale
    : fallbackLocale;
  const html = htmlByLocale[contentLocale];

  if (!html) {
    return { status: 'unavailable', reason: 'no_content' };
  }

  return {
    status: 'available',
    html: sanitizePostHtml(html),
    contentLocale,
    isFallback: contentLocale !== requestedLocale,
  };
}

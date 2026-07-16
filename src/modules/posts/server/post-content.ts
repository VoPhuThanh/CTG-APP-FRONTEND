import { readFile, realpath, stat } from 'node:fs/promises';
import path from 'node:path';

import sanitizeHtml from 'sanitize-html';

const CONTENT_URL_PREFIX = '/content/posts/';
const CONTENT_DIRECTORY = path.join(
  process.cwd(),
  'public',
  'content',
  'posts',
);
const MAX_CONTENT_BYTES = 1024 * 1024;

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

export type PostContentUnavailableReason =
  | 'no_content'
  | 'invalid_path'
  | 'external_not_allowed'
  | 'missing_file'
  | 'file_too_large'
  | 'read_error';

export type LocalizedPostContent =
  | {
      status: 'available';
      html: string;
      sourceUrl: string;
      contentLocale: 'en' | 'vi';
      isFallback: boolean;
    }
  | {
      status: 'unavailable';
      reason: PostContentUnavailableReason;
    };

type LoadedPostContent =
  | {
      status: 'available';
      html: string;
      sourceUrl: string;
    }
  | {
      status: 'unavailable';
      reason: PostContentUnavailableReason;
    };

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

function isSafeImageSource(source: string): boolean {
  return (
    (source.startsWith('/') && !source.startsWith('//')) ||
    /^https:\/\//i.test(source)
  );
}

export function sanitizePostHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: {
      a: ['href', 'title', 'target', 'rel'],
      img: ['src', 'alt', 'width', 'height', 'loading', 'decoding'],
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

function classifyContentUrl(
  contentUrl: string,
):
  | { status: 'local'; pathname: string }
  | { status: 'unavailable'; reason: PostContentUnavailableReason } {
  const value = contentUrl.trim();

  if (/^https?:\/\//i.test(value)) {
    return { status: 'unavailable', reason: 'external_not_allowed' };
  }

  if (!value.startsWith('/') || value.includes('?') || value.includes('#')) {
    return { status: 'unavailable', reason: 'invalid_path' };
  }

  let pathname: string;
  try {
    pathname = decodeURIComponent(value);
  } catch {
    return { status: 'unavailable', reason: 'invalid_path' };
  }

  if (
    !pathname.startsWith(CONTENT_URL_PREFIX) ||
    pathname.includes('\\') ||
    !pathname.toLowerCase().endsWith('.html')
  ) {
    return { status: 'unavailable', reason: 'invalid_path' };
  }

  const relativePath = pathname.slice(CONTENT_URL_PREFIX.length);
  const segments = relativePath.split('/');

  if (
    !relativePath ||
    segments.some(
      (segment) =>
        !segment ||
        segment === '.' ||
        segment === '..' ||
        !/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(segment),
    )
  ) {
    return { status: 'unavailable', reason: 'invalid_path' };
  }

  return { status: 'local', pathname: relativePath };
}

async function loadPostContentUrl(
  contentUrl: string,
): Promise<LoadedPostContent> {
  const classified = classifyContentUrl(contentUrl);
  if (classified.status === 'unavailable') {
    return classified;
  }

  const candidatePath = path.resolve(CONTENT_DIRECTORY, classified.pathname);
  const directoryBoundary = `${path.resolve(CONTENT_DIRECTORY)}${path.sep}`;

  if (!candidatePath.startsWith(directoryBoundary)) {
    return { status: 'unavailable', reason: 'invalid_path' };
  }

  try {
    const [realDirectory, realCandidate, fileStats] = await Promise.all([
      realpath(CONTENT_DIRECTORY),
      realpath(candidatePath),
      stat(candidatePath),
    ]);

    if (!realCandidate.startsWith(`${realDirectory}${path.sep}`)) {
      return { status: 'unavailable', reason: 'invalid_path' };
    }

    if (!fileStats.isFile()) {
      return { status: 'unavailable', reason: 'missing_file' };
    }

    if (fileStats.size > MAX_CONTENT_BYTES) {
      return { status: 'unavailable', reason: 'file_too_large' };
    }

    const html = await readFile(realCandidate, 'utf8');
    return {
      status: 'available',
      html: sanitizePostHtml(html),
      sourceUrl: contentUrl,
    };
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    return {
      status: 'unavailable',
      reason: code === 'ENOENT' ? 'missing_file' : 'read_error',
    };
  }
}

export async function loadLocalizedPostContent({
  contentUrlEn,
  contentUrlVi,
  locale,
}: {
  contentUrlEn: string | null;
  contentUrlVi: string | null;
  locale: string;
}): Promise<LocalizedPostContent> {
  const requestedLocale: 'en' | 'vi' = locale === 'en' ? 'en' : 'vi';
  const candidates: Array<{
    locale: 'en' | 'vi';
    contentUrl: string | null;
  }> =
    requestedLocale === 'en'
      ? [
          { locale: 'en', contentUrl: contentUrlEn },
          { locale: 'vi', contentUrl: contentUrlVi },
        ]
      : [
          { locale: 'vi', contentUrl: contentUrlVi },
          { locale: 'en', contentUrl: contentUrlEn },
        ];

  const usableCandidates = candidates.filter((candidate) =>
    candidate.contentUrl?.trim(),
  );

  if (usableCandidates.length === 0) {
    return { status: 'unavailable', reason: 'no_content' };
  }

  let lastReason: PostContentUnavailableReason = 'no_content';

  for (const candidate of usableCandidates) {
    const result = await loadPostContentUrl(candidate.contentUrl!);

    if (result.status === 'available') {
      return {
        ...result,
        contentLocale: candidate.locale,
        isFallback: candidate.locale !== requestedLocale,
      };
    }

    lastReason = result.reason;
  }

  return { status: 'unavailable', reason: lastReason };
}

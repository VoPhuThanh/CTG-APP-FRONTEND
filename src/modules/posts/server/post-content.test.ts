import assert from 'node:assert/strict';
import test from 'node:test';

import { getLocalizedPostContent, sanitizePostHtml } from './post-content';

const EMPTY_CONTENT = {
  contentHtmlEn: null,
  contentHtmlVi: null,
  resolvedContentHtmlEn: null,
  resolvedContentHtmlVi: null,
};

test('selects resolved HTML for the requested locale', () => {
  const content = getLocalizedPostContent(
    {
      ...EMPTY_CONTENT,
      contentHtmlEn: '<p>Compatibility</p>',
      resolvedContentHtmlEn: '<p>Resolved English</p>',
      resolvedContentHtmlVi: '<p>Resolved Vietnamese</p>',
    },
    'en',
  );

  assert.deepEqual(content, {
    status: 'available',
    html: '<p>Resolved English</p>',
    contentLocale: 'en',
    isFallback: false,
  });
});

test('falls back to the other locale when requested HTML is empty', () => {
  const content = getLocalizedPostContent(
    {
      ...EMPTY_CONTENT,
      resolvedContentHtmlEn: '   ',
      resolvedContentHtmlVi: '<p>Nội dung tiếng Việt</p>',
    },
    'en',
  );

  assert.equal(content.status, 'available');
  if (content.status === 'available') {
    assert.equal(content.contentLocale, 'vi');
    assert.equal(content.isFallback, true);
  }
});

test('uses the detail compatibility alias when the resolved field is absent', () => {
  const content = getLocalizedPostContent(
    {
      ...EMPTY_CONTENT,
      contentHtmlVi: '<p>Nội dung tương thích</p>',
    },
    'vi',
  );

  assert.equal(content.status, 'available');
  if (content.status === 'available') {
    assert.equal(content.html, '<p>Nội dung tương thích</p>');
  }
});

test('returns unavailable when neither locale has HTML', () => {
  assert.deepEqual(getLocalizedPostContent(EMPTY_CONTENT, 'vi'), {
    status: 'unavailable',
    reason: 'no_content',
  });
});

test('removes executable markup and unsafe image sources', () => {
  const html = sanitizePostHtml(
    '<script>alert(1)</script><iframe src="https://example.com"></iframe>' +
      '<img src="javascript:alert(1)" onerror="alert(2)">' +
      '<a href="https://example.com" onclick="alert(3)">Safe link</a>',
  );

  assert.doesNotMatch(html, /script|iframe|javascript:|onerror|onclick/i);
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noopener noreferrer"/);
});

test('preserves responsive managed images and editorial structures', () => {
  const html = sanitizePostHtml(
    '<figure><img src="http://localhost:9000/ctg-media/images/post.jpg" ' +
      'data-media-asset-id="asset-1" width="1200" height="800">' +
      '<figcaption>Caption</figcaption></figure>' +
      '<table><tbody><tr><td>Value</td></tr></tbody></table>',
  );

  assert.match(html, /http:\/\/localhost:9000\/ctg-media\/images\/post.jpg/);
  assert.match(html, /data-media-asset-id="asset-1"/);
  assert.match(html, /loading="lazy"/);
  assert.match(html, /<figcaption>Caption<\/figcaption>/);
  assert.match(html, /<table>/);
});

test('does not truncate long database HTML', () => {
  const paragraph = 'A'.repeat(10_000);
  const content = getLocalizedPostContent(
    {
      ...EMPTY_CONTENT,
      resolvedContentHtmlEn: `<h2>Long article</h2><p>${paragraph}</p>`,
    },
    'en',
  );

  assert.equal(content.status, 'available');
  if (content.status === 'available') {
    assert.match(content.html, /<h2>Long article<\/h2>/);
    assert.equal(content.html.includes(paragraph), true);
  }
});

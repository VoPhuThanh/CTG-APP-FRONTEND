'use client';

import { useEffect } from 'react';

type NewsResultsFocusProps = {
  focusKey: string;
};

export function NewsResultsFocus({
  focusKey,
}: Readonly<NewsResultsFocusProps>) {
  useEffect(() => {
    if (window.location.hash !== '#news-results') {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      document.getElementById('news-results')?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [focusKey]);

  return null;
}

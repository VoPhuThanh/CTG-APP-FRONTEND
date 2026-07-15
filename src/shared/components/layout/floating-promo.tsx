'use client';

import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const PROMO_IMAGE_URL = '/images/floating-promo.jpg';
const PROMO_LINK_URL = '/memberships';
const STORAGE_KEY = 'ctg-floating-promo-closed';
const SHOW_DELAY_MS = 5000;

export function FloatingPromo() {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const isClosed = sessionStorage.getItem(STORAGE_KEY) === 'true';

    if (isClosed) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setShouldRender(true);
    }, SHOW_DELAY_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.aside
          initial={{
            opacity: 0,
            y: 18,
            scale: 0.96,
            filter: 'blur(6px)',
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
          }}
          exit={{
            opacity: 0,
            y: 12,
            scale: 0.96,
            filter: 'blur(6px)',
          }}
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed bottom-6 left-6 z-50 hidden w-72 overflow-hidden rounded-sm bg-white shadow-2xl xl:block"
        >
          <button
            type="button"
            aria-label="Close promotion"
            onClick={() => {
              sessionStorage.setItem(STORAGE_KEY, 'true');
              setShouldRender(false);
            }}
            className="absolute right-2 top-2 z-10 flex size-8 items-center justify-center rounded-full bg-red-700 text-white shadow-md transition hover:bg-red-800"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          <a href={PROMO_LINK_URL} className="block">
            <Image
              src={PROMO_IMAGE_URL}
              alt="CITIGYM promotion"
              width={360}
              height={300}
              className="h-auto w-full"
            />
          </a>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

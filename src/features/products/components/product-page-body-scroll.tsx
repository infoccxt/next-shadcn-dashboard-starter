'use client';

import { useEffect } from 'react';

export function ProductPageBodyScroll() {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'auto';

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return null;
}

'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { initTeddyInteractions } from '@/lib/teddyAnimations';

export function TeddyInteractions() {
  const pathname = usePathname();

  useEffect(() => {
    const cleanup = initTeddyInteractions();
    return cleanup;
  }, [pathname]);

  return null;
}

'use client';

import { useEffect } from 'react';

// One delegated listener (fine pointers only) that feeds cursor position to:
//  - [data-spotlight]: a soft accent glow that follows the cursor inside the card
//  - [data-magnetic]:  the element drifts slightly toward the cursor
export default function PointerEffects() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let frame = 0;
    let magnet: HTMLElement | null = null;

    const reset = () => {
      if (magnet) magnet.style.transform = '';
      magnet = null;
    };

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const card = target?.closest<HTMLElement>('[data-spotlight]');
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--sx', `${e.clientX - r.left}px`);
          card.style.setProperty('--sy', `${e.clientY - r.top}px`);
        }
        const m = target?.closest<HTMLElement>('[data-magnetic]') ?? null;
        if (m !== magnet) reset();
        if (m) {
          magnet = m;
          const r = m.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
          const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
          m.style.transform = `translate(${dx * 10}px, ${dy * 8}px)`;
        }
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', reset);
    };
  }, []);

  return null;
}

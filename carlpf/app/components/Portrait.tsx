'use client';

import NextImage from 'next/image';
import { useEffect, useRef } from 'react';

const MAX_TILT = 14;

export default function Portrait() {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const follow = (event: PointerEvent) => {
      const el = frame.current;
      if (!el || event.pointerType !== 'mouse') return;
      const box = el.getBoundingClientRect();
      const dx = (event.clientX - (box.left + box.width / 2)) / window.innerWidth;
      const dy = (event.clientY - (box.top + box.height / 2)) / window.innerHeight;
      const clamp = (value: number) => Math.max(-1, Math.min(1, value * 2)) * MAX_TILT;
      el.style.setProperty('--tilt-y', `${clamp(dx)}deg`);
      el.style.setProperty('--tilt-x', `${-clamp(dy)}deg`);
      el.style.setProperty('--lens-x', `${event.clientX - box.left}px`);
      el.style.setProperty('--lens-y', `${event.clientY - box.top}px`);
    };
    window.addEventListener('pointermove', follow);
    return () => window.removeEventListener('pointermove', follow);
  }, []);

  return (
    <figure className="float-right mt-8 mb-4 ml-5 w-28 sm:ml-8 sm:w-48">
      <div ref={frame} className="portrait relative aspect-[4/5] border border-line">
        <div className="halftone absolute inset-0">
          <NextImage
            src="/portrait.webp"
            alt="Carl Erosa in a cap and glasses, seated at a cafe table"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 640px) 112px, 192px"
          />
        </div>
        <div className="portrait-lens absolute inset-0" aria-hidden="true">
          <NextImage
            src="/portrait.webp"
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 640px) 112px, 192px"
          />
        </div>
      </div>
      <figcaption className="mt-2 font-mono text-[10px] leading-snug text-faint-foreground">
        Fig. 1 — The engineer, at large.
      </figcaption>
    </figure>
  );
}

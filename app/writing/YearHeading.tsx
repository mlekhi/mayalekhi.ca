'use client';

import { useRef } from 'react';

const ornaments = ['⁕', '⊹', '✶'];

export default function YearHeading({ year }: { year: string }) {
  const ornament = useRef<HTMLSpanElement>(null);

  function spin() {
    const element = ornament.current;
    if (!element || element.getAnimations().length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    element.animate(
      [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
      { duration: 800, easing: 'ease-in-out' },
    );
  }

  return (
    <h2
      onMouseEnter={spin}
      className="mb-5 flex w-fit items-center gap-2.5 text-4xl font-medium tracking-tight"
    >
      {year}
      <span ref={ornament} aria-hidden="true" className="text-2xl font-normal leading-none text-white/80">
        {ornaments[Number(year) % ornaments.length]}
      </span>
    </h2>
  );
}

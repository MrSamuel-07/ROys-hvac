import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { PhotoPlaceholderIcon } from './Icons';

export function ProofSection() {
  const leftReveal = useReveal();
  const rightReveal = useReveal();
  const scoreRef = useRef<HTMLSpanElement | null>(null);
  const [scoreText, setScoreText] = useState('5.0');

  useEffect(() => {
    const el = scoreRef.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      setScoreText('5.0');
      return;
    }

    let frameId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          let start: number | null = null;
          const tick = (ts: number) => {
            if (start === null) start = ts;
            const p = Math.min((ts - start) / 900, 1);
            setScoreText((5.0 * p).toFixed(1));
            if (p < 1) {
              frameId = window.requestAnimationFrame(tick);
            } else {
              setScoreText('5.0');
            }
          };
          frameId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section id="reviews" className="py-[54px] min-[901px]:py-[72px] bg-night2 border-t border-b border-line">
      <div className="max-w-[1180px] mx-auto px-5 grid grid-cols-1 min-[901px]:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
        <div ref={leftReveal.ref} className={leftReveal.className}>
          <div className="w-16 h-8 border-[3px] border-copper border-b-0 rounded-t-[64px] mb-[18px]" aria-hidden="true" />
          <h2 className="text-[clamp(2rem,5vw,3.2rem)] mb-[26px]">Rated by Phoenix</h2>
          <div className="flex items-end gap-[18px]">
            <span
              ref={scoreRef}
              className="font-display text-[clamp(5rem,12vw,8rem)] leading-[0.9] text-copper font-bold tabular-nums"
            >
              {scoreText}
            </span>
            <div>
              <span className="text-copper tracking-[2px] text-[1.4rem]" aria-hidden="true">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </span>
              <p className="text-sand80 mt-1.5 mb-0">
                <strong>83 Google reviews</strong>
                <br />
                for ROYS Air Conditioning &amp; Heating
              </p>
            </div>
          </div>
          <p className="text-sand60 text-[0.92rem] mt-[18px] max-w-[26rem]">
            That is the full count from Google &mdash; no cherry-picked quotes. Search &ldquo;ROYS Air Conditioning Phoenix&rdquo; on Google to read them.
          </p>
        </div>

        <div
          ref={rightReveal.ref}
          className={`${rightReveal.className} grid grid-cols-3 gap-2.5 sm:gap-3.5`}
          aria-label="Job photo placeholders"
        >
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="aspect-[4/5] border-[1.5px] border-dashed border-[rgba(232,220,200,0.35)] rounded-[14px] flex flex-col items-center justify-center gap-2.5 text-sand60 text-center py-2.5 px-1.5 sm:p-3.5 text-[0.72rem] sm:text-[0.82rem] font-semibold"
            >
              <PhotoPlaceholderIcon />
              <span>Job photo placeholder</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

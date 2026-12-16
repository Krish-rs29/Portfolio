import { ReactNode, useEffect, useRef } from 'react';

interface ScrollSectionProps {
  id: string;
  indexLabel: string;
  displayTitle: string;
  heading: ReactNode;
  subtitle?: string;
  rightSlot?: ReactNode;
  className?: string;
  children: ReactNode;
}

function clamp(value: number, min = 0, max = 1) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Reusable scroll-driven section wrapper.
 * Interpolates the section title size from oversized display typography down to
 * a compact section label as the user scrolls through the upper viewport,
 * while bringing section content into focus with zero empty layout gaps.
 */
export function ScrollSection({
  id,
  indexLabel,
  displayTitle,
  heading,
  subtitle,
  rightSlot,
  className = '',
  children,
}: ScrollSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyProgress = (p: number, isMobile: boolean) => {
      if (titleRef.current) {
        const startSize = isMobile ? 42 : 68;
        const endSize = isMobile ? 16 : 18;
        const currentSize = startSize - p * (startSize - endSize);
        const letterSpacing = -0.04 + p * 0.14; // -0.04em -> +0.10em

        titleRef.current.style.fontSize = `${currentSize.toFixed(2)}px`;
        titleRef.current.style.letterSpacing = `${letterSpacing.toFixed(3)}em`;
      }

      if (indexRef.current) {
        indexRef.current.style.opacity = String(0.45 + p * 0.55);
      }

      if (contentRef.current) {
        const contentOpacity = 0.55 + p * 0.45;
        const translateY = (1 - p) * (isMobile ? 8 : 14);
        contentRef.current.style.opacity = contentOpacity.toFixed(4);
        contentRef.current.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      }
    };

    if (prefersReducedMotion) {
      applyProgress(1, window.innerWidth < 768);
      return;
    }

    let rafId = 0;

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const isMobile = window.innerWidth < 768;

      // Visibly shrinks across the main viewing zone (90% -> 24% of viewport height)
      const start = vh * 0.9;
      const end = vh * 0.24;
      const p = clamp((start - rect.top) / (start - end), 0, 1);

      applyProgress(p, isMobile);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`scroll-mt-20 border-b border-white/[0.06] py-14 md:py-20 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Scroll-Driven Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span
                ref={indexRef}
                className="font-mono-tech text-xs font-medium tracking-widest text-amber-400 uppercase"
              >
                {indexLabel.split('·')[0].trim()} ·
              </span>
              <div
                ref={titleRef}
                className="bg-gradient-to-r from-zinc-100 via-amber-200 to-amber-500 bg-clip-text leading-[1.05] font-extrabold text-transparent will-change-[font-size]"
                style={{ fontSize: '68px', letterSpacing: '-0.04em' }}
              >
                {displayTitle}
              </div>
            </div>

            <div className="mt-2.5 max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                {heading}
              </h2>
              {subtitle && (
                <p className="mt-1.5 text-[15px] leading-relaxed text-zinc-400">{subtitle}</p>
              )}
            </div>
          </div>

          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>

        {/* Section Body */}
        <div ref={contentRef} className="will-change-transform">
          {children}
        </div>
      </div>
    </section>
  );
}

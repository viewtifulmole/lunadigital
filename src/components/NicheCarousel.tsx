import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface CarouselSlide {
  src: string;
  alt: string;
  niche: string;
  caption?: string;
}

interface NicheCarouselProps {
  slides: CarouselSlide[];
  title?: string;
  subtitle?: string;
  showNicheLabel?: boolean;
  className?: string;
  imageClassName?: string;
  autoPlayMs?: number;
}

export function NicheCarousel({
  slides,
  title,
  subtitle,
  showNicheLabel = true,
  className = '',
  imageClassName = 'h-full w-full object-cover',
  autoPlayMs = 5500,
}: NicheCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = slides.length;

  useEffect(() => {
    if (total <= 1 || isPaused) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, autoPlayMs);

    return () => window.clearInterval(timer);
  }, [total, isPaused, autoPlayMs]);

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const currentSlide = slides[activeIndex] ?? slides[0];
  if (!currentSlide) return null;

  return (
    <div
      className={`group/carousel relative overflow-hidden bg-[#050906] ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      aria-roledescription="carrusel"
      aria-label="Nichos de negocios que atendemos"
    >
      {/* Slides */}
      <div className="relative h-full w-full">
        {slides.map((slide, idx) => (
          <img
            key={`${slide.src}-${idx}`}
            src={slide.src}
            alt={slide.alt}
            loading={idx === 0 ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            className={`${imageClassName} transition-opacity duration-500 ease-out ${
              idx === activeIndex
                ? 'relative z-0 opacity-100'
                : 'pointer-events-none absolute inset-0 z-0 opacity-0'
            }`}
          />
        ))}
      </div>

      {/* Measured contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/30 to-black/15"
      />

      {/* Previous / Next Controls */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToPrev();
            }}
            aria-label="Imagen anterior del carrusel"
            className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-sm transition-all duration-150 hover:border-[#00e65b] hover:bg-[#00e65b] hover:text-[#031508] focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b] md:opacity-0 md:group-hover/carousel:opacity-100"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            aria-label="Siguiente imagen del carrusel"
            className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-sm transition-all duration-150 hover:border-[#00e65b] hover:bg-[#00e65b] hover:text-[#031508] focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b] md:opacity-0 md:group-hover/carousel:opacity-100"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </>
      )}

      {/* Bottom caption + clean niche text + minimal slide bars */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-2.5 p-4 md:p-5">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            {showNicheLabel && (
              <p className="text-xs font-semibold text-[#00e65b] truncate">
                {title ?? currentSlide.niche}
                <span className="mx-1.5 text-white/40" aria-hidden="true">
                  ·
                </span>
                <span className="font-normal text-[#d4e2d7]">
                  {title
                    ? `${currentSlide.niche} · ${activeIndex + 1}/${total}`
                    : `${activeIndex + 1} / ${total}`}
                </span>
              </p>
            )}
            {(subtitle || currentSlide.caption) && (
              <p className="mt-1 text-sm font-medium text-white">
                {subtitle ?? currentSlide.caption}
              </p>
            )}
          </div>

          {total > 1 && (
            <div
              className="flex shrink-0 items-center gap-1 pb-1"
              role="tablist"
              aria-label="Seleccionar ejemplo de negocio"
            >
              {slides.map((slide, idx) => (
                <button
                  key={`${slide.niche}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Ver ${slide.niche}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b] ${
                    idx === activeIndex
                      ? total > 5
                        ? 'w-5 bg-[#00e65b]'
                        : 'w-6 bg-[#00e65b]'
                      : total > 5
                        ? 'w-1.5 bg-white/40 hover:bg-white/75'
                        : 'w-2 bg-white/40 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { ArrowLeft, Image as ImageIcon, MessageCircle, Play } from 'lucide-react';
import {
  MediaItem,
  SECTIONS_DATA,
  SOCIAL_LINKS,
  SectionKey,
  getYouTubeId,
  getYouTubeThumbnail,
} from '../data/portfolioData';
import { MediaModal } from './MediaModal';

interface PortfolioViewProps {
  sectionKey: SectionKey;
  onBack: () => void;
  onRequestDiagnostic: () => void;
}

interface MediaThumbnailCardProps {
  item: MediaItem;
  onClick: () => void;
}

function MediaThumbnailCard({ item, onClick }: MediaThumbnailCardProps) {
  const [failed, setFailed] = useState(false);
  const youtubeId = item.type === 'youtube' ? getYouTubeId(item.src) : null;
  const thumbSrc =
    item.type === 'youtube' && youtubeId
      ? getYouTubeThumbnail(youtubeId)
      : item.src;

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex aspect-[16/10] w-full flex-col overflow-hidden rounded-lg border border-emerald-500/25 bg-[#0b130d] text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#00e65b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b]"
    >
      {!failed && item.type !== 'video' ? (
        <img
          src={thumbSrc}
          alt={item.caption}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0e1a11] to-[#070d08] p-4 text-center">
          <ImageIcon className="h-6 w-6 text-[#00e65b]" aria-hidden="true" />
          <span className="text-xs font-medium text-[#b4c5b8] line-clamp-2">
            {item.caption}
          </span>
        </div>
      )}

      {item.type === 'youtube' || item.type === 'video' ? (
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/80 text-white ring-1 ring-white/25 transition-transform duration-150 group-hover:scale-110 group-hover:bg-[#00e65b] group-hover:text-[#031508]"
        >
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </span>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-3 pb-2.5 pt-8">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-xs font-medium text-white">
            {item.caption}
          </span>
          <span className="shrink-0 font-mono text-[11px] text-[#00e65b]">
            {item.type === 'youtube' ? 'Video' : 'Demo'}
          </span>
        </div>
      </div>
    </button>
  );
}

export function PortfolioView({
  sectionKey,
  onBack,
  onRequestDiagnostic,
}: PortfolioViewProps) {
  const section = SECTIONS_DATA[sectionKey];
  const [modalState, setModalState] = useState<{
    items: MediaItem[];
    index: number;
  } | null>(null);

  const handleNavigateModal = (direction: -1 | 1) => {
    setModalState((prev) => {
      if (!prev) return null;
      const total = prev.items.length;
      return {
        ...prev,
        index: (prev.index + direction + total) % total,
      };
    });
  };

  return (
    <div className="relative z-10 mx-auto max-w-[1200px] px-5 pb-20 pt-8 md:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-emerald-500/35 bg-[#0b130d] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#00e65b] hover:text-[#00e65b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver al inicio</span>
        </button>

        <span className="text-xs font-medium text-[#9fb3a4]">
          Casos reales · Demos operando
        </span>
      </div>

      <header className="mb-10 grid items-stretch gap-8 rounded-xl border border-emerald-500/25 bg-[#0b130d] p-6 lg:grid-cols-12 lg:p-8">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="mb-2 text-xs font-semibold tracking-wide text-[#00e65b]">
            Resultados comprobados
          </p>
          <h1 className="font-display text-balance text-3xl font-bold tracking-tight text-white md:text-4xl">
            {section.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#b4c5b8]">
            {section.subtitle}
          </p>
        </div>

        <div className="overflow-hidden rounded-lg border border-emerald-500/20 lg:col-span-5">
          <img
            src={section.heroImage}
            alt={section.heroAlt}
            referrerPolicy="no-referrer"
            className="h-full max-h-[260px] w-full object-cover"
          />
        </div>
      </header>

      <div className="space-y-8">
        {section.points.map((point, pointIdx) => (
          <section
            key={point.id}
            className="rounded-xl border border-emerald-500/20 bg-[#0b130d] p-6 md:p-7"
          >
            <div className="mb-5 border-b border-emerald-500/15 pb-4">
              <h2 className="font-display text-xl font-semibold text-white md:text-2xl">
                <span className="mr-2.5 font-mono text-base font-semibold text-[#00e65b] tabular-nums">
                  {String(pointIdx + 1).padStart(2, '0')}.
                </span>
                {point.title}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#b4c5b8] md:text-base">
                {point.desc}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {point.media.map((item, mediaIdx) => (
                <MediaThumbnailCard
                  key={`${point.id}-${mediaIdx}`}
                  item={item}
                  onClick={() =>
                    setModalState({ items: point.media, index: mediaIdx })
                  }
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-12 rounded-xl border border-emerald-500/35 bg-[#0b130d] p-8 text-center">
        <h2 className="font-display text-balance text-2xl font-bold text-white md:text-3xl">
          ¿Te gustaría tener algo así funcionando en tu negocio?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#b4c5b8] md:text-base">
          Escríbenos y en 15 minutos te mostramos cómo implementarlo para que empieces a ahorrar horas cada semana.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href={SOCIAL_LINKS.whatsappQuote}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#00e65b] px-6 py-3 text-sm font-bold text-[#031508] transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Cotizar por WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={onRequestDiagnostic}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-emerald-500/40 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b]"
          >
            Pedir diagnóstico en el formulario
          </button>
        </div>
      </section>

      {modalState && (
        <MediaModal
          items={modalState.items}
          currentIndex={modalState.index}
          onClose={() => setModalState(null)}
          onNavigate={handleNavigateModal}
        />
      )}
    </div>
  );
}

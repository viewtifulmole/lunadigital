import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  MediaItem,
  getYouTubeEmbed,
  getYouTubeId,
} from '../data/portfolioData';

interface MediaModalProps {
  items: MediaItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}

export function MediaModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: MediaModalProps) {
  const item = items[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate(-1);
      if (e.key === 'ArrowRight') onNavigate(1);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onNavigate]);

  if (!item) return null;

  const youtubeId = item.type === 'youtube' ? getYouTubeId(item.src) : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar vista ampliada"
        className="absolute right-4 top-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-[#0b130d] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-emerald-500 hover:text-[#031508] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b]"
      >
        <X className="h-4 w-4" aria-hidden="true" />
        <span>Cerrar</span>
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => onNavigate(-1)}
            aria-label="Elemento anterior"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border border-emerald-500/40 bg-[#0b130d] text-white transition-colors hover:border-white hover:bg-emerald-500 hover:text-[#031508] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b] md:left-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate(1)}
            aria-label="Siguiente elemento"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border border-emerald-500/40 bg-[#0b130d] text-white transition-colors hover:border-white hover:bg-emerald-500 hover:text-[#031508] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b] md:right-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </>
      )}

      <div className="flex max-h-[76vh] w-full max-w-4xl items-center justify-center">
        {item.type === 'youtube' && youtubeId ? (
          <div className="aspect-video w-full overflow-hidden rounded-xl border border-emerald-500/40 bg-black">
            <iframe
              src={getYouTubeEmbed(youtubeId)}
              title={item.caption}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : item.type === 'video' ? (
          <video
            src={item.src}
            controls
            autoPlay
            className="max-h-[75vh] max-w-full rounded-xl border border-emerald-500/40 bg-black"
          />
        ) : (
          <img
            src={item.src}
            alt={item.caption}
            referrerPolicy="no-referrer"
            className="max-h-[75vh] max-w-full rounded-xl border border-emerald-500/40 object-contain bg-[#0b130d]"
          />
        )}
      </div>

      <p className="mt-4 text-center text-sm font-medium text-[#d4e2d7] tabular-nums">
        {item.caption} · {currentIndex + 1} / {items.length}
      </p>
    </div>
  );
}

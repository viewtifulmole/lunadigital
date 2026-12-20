import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  X,
} from 'lucide-react';
import { WHATSAPP_BASE } from '../data/portfolioData';

interface PromoSlide {
  id: string;
  label: string;
  title: string;
  description: string;
  priceNote: string;
  ctaLabel: string;
  serviceValue: string;
  whatsappText: string;
}

const PROMO_SLIDES: PromoSlide[] = [
  {
    id: 'luna-impulsa',
    label: 'Luna Impulsa · Paquete Marketing',
    title: 'Publica en automático solo al subir tus videos',
    description:
      'Crea tu contenido al instante sin complicaciones: programamos tus publicaciones en redes y nosotros nos encargamos de conseguir seguidores reales.',
    priceNote: 'Planes accesibles desde micro negocios · Cotiza sin compromiso',
    ctaLabel: 'Activar Luna Impulsa',
    serviceValue: 'Automatizar marketing, Reels y contenido para redes sociales',
    whatsappText:
      'Hola Luna Digital 369, me interesa el paquete de marketing Luna Impulsa para publicar en automático y conseguir seguidores.',
  },
  {
    id: 'luna-bot',
    label: 'Luna Bot · Atención 24/7',
    title: 'Responde al instante y no pierdas ni un solo cliente',
    description:
      'Atiende a tus clientes y prospectos en automático día y noche: resuelve dudas frecuentes, filtra interesados reales y canaliza cada chat con la persona indicada.',
    priceNote: 'Planes accesibles para no perder ventas · Cotiza sin compromiso',
    ctaLabel: 'Activar Luna Bot',
    serviceValue: 'Luna Bot: atención automática 24/7 y canalización de prospectos',
    whatsappText:
      'Hola Luna Digital 369, me interesa Luna Bot para contestar automáticamente a mis clientes y prospectos las 24 horas y canalizarlos correctamente.',
  },
  {
    id: 'luna-operaciones',
    label: 'Luna Operaciones · Gestión sin estrés',
    title: 'No te compliques con CRMs, ERPs o Excels',
    description:
      'Nosotros automatizamos tu documentación, facturas y reportes para que te encargues de las tareas más importantes de tu operación.',
    priceNote: 'Planes accesibles a tu medida · Pagas solo por lo que usas',
    ctaLabel: 'Activar Luna Operaciones',
    serviceValue: 'Automatizar tareas manuales / Excel / Facturación',
    whatsappText:
      'Hola Luna Digital 369, me interesa Luna Operaciones para automatizar mi documentación y dejar de complicarme con CRMs, ERPs o Excels.',
  },
  {
    id: 'luna-tienda',
    label: 'Luna Tienda · E-commerce y B2B',
    title: 'Tu tienda digital profesional lista para vender fácil',
    description:
      'Creamos tu tienda y catálogo B2B para que subas tus imágenes y productos sin complicarte la vida y vendas ahí mismo con herramientas profesionales.',
    priceNote: 'Planes accesibles sin rentas caras · Cotiza sin compromiso',
    ctaLabel: 'Crear mi Luna Tienda',
    serviceValue: 'Luna Tienda: tienda digital y catálogo B2B profesional',
    whatsappText:
      'Hola Luna Digital 369, me interesa Luna Tienda para crear mi tienda digital B2B profesional y subir mis productos fácilmente.',
  },
  {
    id: 'luna-zero',
    label: 'Luna Zero · Despegue Digital',
    title: 'Tu página y redes desde cero, listas para vender',
    description:
      'Construimos tu presencia digital completa y te posicionamos en el mercado para que tus clientes te encuentren en Google y redes antes que a tu competencia.',
    priceNote: 'Planes accesibles para empezar hoy · Sin letras chiquitas',
    ctaLabel: 'Lanzar Luna Zero',
    serviceValue: 'Luna Zero: página web, redes sociales y posicionamiento desde cero',
    whatsappText:
      'Hola Luna Digital 369, me interesa el paquete Luna Zero para crear mi página web y redes sociales desde cero y posicionarme en el mercado.',
  },
  {
    id: 'luna-seguridad',
    label: 'Luna Seguridad · Protección Total',
    title: 'Seguridad de punta, efectiva y al alcance de tu bolsillo',
    description:
      'Protege tu negocio o casa con tecnología inteligente, económica y fácil de usar: vigila, controla y recibe alertas en tiempo real desde tu celular.',
    priceNote: 'Planes accesibles y presupuesto claro · Sin sorpresas',
    ctaLabel: 'Cotizar Luna Seguridad',
    serviceValue: 'Luna Seguridad: sistemas económicos con tecnología de punta',
    whatsappText:
      'Hola Luna Digital 369, me interesa Luna Seguridad para proteger mi negocio con un sistema económico y efectivo con tecnología de punta.',
  },
];

const ROTATION_MS = 12000;

interface PromoBannerProps {
  onSelectService: (serviceValue: string) => void;
}

export function PromoBanner({ onSelectService }: PromoBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isVisible || isPaused) return;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
    }, ROTATION_MS);

    return () => window.clearInterval(timer);
  }, [isVisible, isPaused]);

  if (!isVisible) return null;

  const slide = PROMO_SLIDES[activeIndex];
  const whatsappUrl = `${WHATSAPP_BASE}?text=${encodeURIComponent(slide.whatsappText)}`;

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
  };

  return (
    <aside
      aria-label="Promociones automáticas de Luna Digital 369"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="animate-promo-enter fixed bottom-20 left-3 right-3 z-40 overflow-hidden rounded-xl border border-[#ff3ea5]/45 bg-[#1a0812]/52 shadow-[0_16px_48px_rgba(0,0,0,0.45),0_0_26px_rgba(230,0,138,0.18)] ring-1 ring-inset ring-white/15 backdrop-blur-xl backdrop-saturate-150 sm:bottom-5 sm:left-5 sm:right-auto sm:w-[410px]"
    >
      {/* Subtle frosted glass sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.12] via-transparent to-[#e6008a]/[0.10]"
      />

      {/* Top thin progress indicator */}
      <div className="relative z-10 h-0.5 w-full overflow-hidden bg-white/15" aria-hidden="true">
        <div
          key={slide.id}
          className="animate-promo-progress h-full w-full bg-[#ff4da9]"
          style={{
            animationDuration: `${ROTATION_MS}ms`,
            animationPlayState: isPaused ? 'paused' : 'running',
          }}
        />
      </div>

      <div className="relative z-10 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-semibold text-[#ff70bb] leading-snug drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            {slide.label}
            <span className="mx-1.5 text-white/45" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[11px] font-normal text-white/85 tabular-nums">
              {activeIndex + 1}/{PROMO_SLIDES.length}
            </span>
          </p>

          <button
            type="button"
            onClick={() => setIsVisible(false)}
            aria-label="Cerrar banner"
            className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4da9]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-1.5 min-h-[112px]">
          <h3 className="font-display text-base font-bold leading-snug text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] sm:text-lg">
            {slide.title}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)] sm:text-sm">
            {slide.description}
          </p>
          <p className="mt-2 text-[11px] font-semibold text-[#ff9ad0] drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)] sm:text-xs">
            {slide.priceNote}
          </p>
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onSelectService(slide.serviceValue);
                setIsVisible(false);
              }}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#d1007b]/90 px-3.5 py-2 text-xs font-bold text-white shadow-sm ring-1 ring-inset ring-white/20 backdrop-blur-sm transition-colors duration-150 hover:bg-[#ff2b9c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
            >
              <span>{slide.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/25 bg-white/[0.08] px-3 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:border-[#ff4da9] hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4da9] whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#ff70bb]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Anterior promoción"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-white/25 bg-white/[0.06] text-white/90 backdrop-blur-sm transition-colors hover:border-[#ff4da9] hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4da9]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente promoción"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-white/25 bg-white/[0.06] text-white/90 backdrop-blur-sm transition-colors hover:border-[#ff4da9] hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4da9]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

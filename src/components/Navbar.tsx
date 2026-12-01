import { MessageCircle } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';

interface NavbarProps {
  onNavigateHome: (hash?: string) => void;
}

export function Navbar({ onNavigateHome }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-emerald-500/20 bg-[#050906]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-5 py-3.5 md:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome('#inicio');
          }}
          className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b] rounded-sm"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5 shrink-0 fill-[#00e65b]"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
          </svg>
          <span>Luna Digital 369</span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#b4c5b8]"
        >
          <a
            href="#problemas"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#problemas');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b] rounded-sm"
          >
            Qué resolvemos
          </a>
          <a
            href="#especialidades"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#especialidades');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b] rounded-sm"
          >
            Resultados
          </a>
          <a
            href="#proceso"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#proceso');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b] rounded-sm"
          >
            Cómo funciona
          </a>
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#contacto');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b] rounded-sm"
          >
            Diagnóstico
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <a
            href={SOCIAL_LINKS.whatsappHero}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#00e65b] px-4 py-2 text-xs font-bold text-[#031508] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[40px]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Hablar por WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}

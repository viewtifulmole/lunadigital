import { useState } from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { DiagnosticForm } from './components/DiagnosticForm';
import { Navbar } from './components/Navbar';
import { PortfolioView } from './components/PortfolioView';
import {
  PROBLEMS,
  PROCESS_STEPS,
  SERVICE_OPTIONS,
  SOCIAL_LINKS,
  SPECIALTY_CARDS,
  SectionKey,
} from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionKey | null>(null);
  const [selectedService, setSelectedService] = useState<string>(
    SERVICE_OPTIONS[0]
  );

  const handleNavigateHome = (hash?: string) => {
    setActiveSection(null);
    if (!hash || hash === '#inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.setTimeout(() => {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 40);
  };

  const handleSelectProblem = (serviceValue: string) => {
    setSelectedService(serviceValue);
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenSpecialty = (key: SectionKey) => {
    setActiveSection(key);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="inicio" className="relative min-h-screen bg-[#050906] text-[#f2f6f3]">
      <AmbientBackdrop />
      <Navbar onNavigateHome={handleNavigateHome} />

      {activeSection ? (
        <PortfolioView
          sectionKey={activeSection}
          onBack={() => handleNavigateHome('#especialidades')}
          onRequestDiagnostic={() => handleNavigateHome('#contacto')}
        />
      ) : (
        <main className="relative z-10 mx-auto max-w-[1200px] px-5 pb-24 pt-8 md:px-8 md:pt-12">
          {/* HERO SECTION */}
          <section className="mb-20">
            <div className="grid items-stretch gap-8 lg:grid-cols-12">
              <div className="flex flex-col justify-center rounded-xl border border-emerald-500/20 bg-[#0b130d]/95 p-7 md:p-10 lg:col-span-7">
                <p className="mb-4 text-xs font-medium text-[#9fb3a4]">
                  Automatización · Marketing y Redes 24/7 · Soporte técnico en México
                </p>

                <h1 className="font-display text-balance text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-white">
                  Deja de trabajar para tus sistemas.{' '}
                  <span className="text-[#00e65b]">
                    Hacemos que trabajen para ti.
                  </span>
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#b4c5b8] md:text-lg">
                  Automatizamos tus ventas, WhatsApp, marketing, contenido para redes sociales, inventarios y facturación CFDI para que recuperes más de 10 horas a la semana. Si algo digital falla o te frena, lo resolvemos rápido y claro.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={SOCIAL_LINKS.whatsappHero}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#00e65b] px-6 py-3 text-sm font-bold text-[#031508] transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Cuéntame qué te quita tiempo</span>
                  </a>

                  <a
                    href="#contacto"
                    className="inline-flex min-h-[46px] items-center rounded-lg border border-emerald-500/35 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b]"
                  >
                    Pedir diagnóstico gratis
                  </a>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-emerald-500/25 bg-[#0b130d] lg:col-span-5">
                <img
                  src="/src/assets/images/luna_hero_operations_1796075726601.jpg"
                  alt="Centro de control operativo empresarial de Luna Digital 369"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[260px] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-6">
                  <p className="text-xs font-semibold text-[#00e65b]">
                    Operación sin fricciones
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Menos trabajo manual · Más tiempo, ventas y tranquilidad
                  </p>
                </div>
              </div>
            </div>

            {/* Trust row adjacent to hero */}
            <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-emerald-500/15 bg-[#0b130d]/80 px-6 py-4 text-sm text-[#c8d8cc] md:grid-cols-3">
              <div className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[#00e65b]" aria-hidden="true" />
                <span>Te hablamos claro, sin tecnicismos</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[#00e65b]" aria-hidden="true" />
                <span>Soluciones funcionando en días, no meses</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[#00e65b]" aria-hidden="true" />
                <span>Atención directa para empresas y negocios</span>
              </div>
            </div>
          </section>

          {/* SECTION 1: PAIN POINTS */}
          <section id="problemas" className="mb-20 scroll-mt-20">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold text-[#00e65b]">
                Recupera el control de tu día
              </p>
              <h2 className="mt-2 font-display text-balance text-2xl font-bold text-white md:text-3xl">
                ¿Alguno de estos problemas te quita paz o dinero hoy?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#b4c5b8] md:text-base">
                No tienes que saber cómo funciona por dentro; tú solo dinos qué quieres dejar de sufrir.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {PROBLEMS.map((problem) => (
                <article
                  key={problem.number}
                  className="flex flex-col justify-between rounded-xl border border-emerald-500/20 bg-[#0b130d] p-6 transition-colors duration-150 hover:border-emerald-500/50"
                >
                  <div>
                    <p className="text-xs font-medium text-[#9fb3a4]">
                      <span className="mr-1.5 font-mono text-[#00e65b] tabular-nums">
                        {problem.number}
                      </span>
                      {problem.category}
                    </p>
                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                      {problem.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#b4c5b8]">
                      {problem.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectProblem(problem.serviceValue)}
                    className="mt-6 inline-flex min-h-[40px] items-center gap-1.5 self-start text-sm font-semibold text-[#00e65b] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b] rounded-sm"
                  >
                    <span>{problem.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </section>

          {/* SECTION 2: SPECIALTIES & REAL RESULTS */}
          <section id="especialidades" className="mb-20 scroll-mt-20">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold text-[#00e65b]">
                Lo que ganas con Luna Digital 369
              </p>
              <h2 className="mt-2 font-display text-balance text-2xl font-bold text-white md:text-3xl">
                Resultados reales que puedes ver funcionando
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#b4c5b8] md:text-base">
                Selecciona cualquier bloque para explorar videos y ejemplos reales de negocios que ya ahorran tiempo con nosotros.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {SPECIALTY_CARDS.map((card) => {
                const isFeatured = card.key === 'marketing';

                return (
                  <article
                    key={card.key}
                    className={`group overflow-hidden rounded-xl border border-emerald-500/20 bg-[#0b130d] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#00e65b]/60 ${
                      isFeatured
                        ? 'grid grid-cols-1 md:col-span-2 md:grid-cols-12 md:items-stretch'
                        : 'flex flex-col'
                    }`}
                  >
                    <div
                      className={`overflow-hidden bg-[#050906] ${
                        isFeatured
                          ? 'aspect-[16/9] border-b border-emerald-500/15 md:col-span-5 md:aspect-auto md:border-b-0 md:border-r'
                          : 'aspect-[16/9] w-full border-b border-emerald-500/15'
                      }`}
                    >
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div
                      className={`flex flex-1 flex-col justify-between p-6 ${
                        isFeatured ? 'md:col-span-7 md:p-8' : ''
                      }`}
                    >
                      <div>
                        <h3 className="font-display text-xl font-bold text-white">
                          <span className="mr-2 font-mono text-base text-[#00e65b] tabular-nums">
                            {card.number}
                          </span>
                          {card.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#9fb3a4]">{card.summary}</p>

                        <ul
                          className={`mt-5 ${
                            isFeatured
                              ? 'grid grid-cols-1 gap-2.5 sm:grid-cols-2'
                              : 'space-y-2.5'
                          }`}
                        >
                          {card.outcomes.map((outcome) => (
                            <li
                              key={outcome}
                              className="flex items-start gap-2.5 text-sm text-[#dbe6de]"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#00e65b]"
                                aria-hidden="true"
                              />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenSpecialty(card.key)}
                        className={`mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-emerald-500/35 bg-[#050906] px-5 py-2.5 text-sm font-semibold text-[#00e65b] transition-colors duration-150 hover:border-[#00e65b] hover:bg-[#00e65b] hover:text-[#031508] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b] ${
                          isFeatured ? 'md:self-start' : 'w-full'
                        }`}
                      >
                        <span>Ver ejemplos reales</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* SECTION 3: PROCESS */}
          <section id="proceso" className="mb-20 scroll-mt-20">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold text-[#00e65b]">
                Cero estrés para ti
              </p>
              <h2 className="mt-2 font-display text-balance text-2xl font-bold text-white md:text-3xl">
                Así de fácil recuperas tu tranquilidad
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl border border-emerald-500/20 bg-[#0b130d] p-6"
                >
                  <p className="font-mono text-2xl font-bold text-[#00e65b] tabular-nums">
                    {step.number}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b4c5b8]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 4: DIAGNOSTIC FORM */}
          <DiagnosticForm
            selectedService={selectedService}
            onSelectService={setSelectedService}
          />
        </main>
      )}

      {/* QUIET FOOTER */}
      <footer className="relative z-10 border-t border-emerald-500/20 bg-[#040705] px-5 py-10 text-center md:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 md:flex-row">
          <p className="flex items-center gap-2 text-sm text-[#9fb3a4]">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0 fill-[#00e65b]"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
            </svg>
            <span>
              © 2026 <span className="font-semibold text-white">Luna Digital 369</span> — Más tiempo, menos trabajo manual y tranquilidad digital.
            </span>
          </p>

          <nav
            aria-label="Enlaces externos"
            className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-[#b4c5b8]"
          >
            <a
              href={SOCIAL_LINKS.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#00e65b]"
            >
              WhatsApp Directo
            </a>
            <a
              href={SOCIAL_LINKS.storeB2B}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#00e65b]"
            >
              Tienda B2B
            </a>
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#00e65b]"
            >
              Facebook
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#00e65b]"
            >
              TikTok
            </a>
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#00e65b]"
            >
              YouTube
            </a>
          </nav>
        </div>
      </footer>

      {/* SINGLE COMPACT FLOATING WHATSAPP ACTION */}
      <a
        href={SOCIAL_LINKS.whatsappHero}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp a Luna Digital 369"
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#00e65b] text-[#031508] shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}

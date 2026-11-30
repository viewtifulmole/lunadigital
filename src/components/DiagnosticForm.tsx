import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { SERVICE_OPTIONS, SOCIAL_LINKS } from '../data/portfolioData';

interface DiagnosticFormProps {
  selectedService: string;
  onSelectService: (value: string) => void;
}

interface FormErrors {
  nombre?: string;
  contacto?: string;
  mensaje?: string;
}

export function DiagnosticForm({
  selectedService,
  onSelectService,
}: DiagnosticFormProps) {
  const [nombre, setNombre] = useState('');
  const [contacto, setContacto] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [botField, setBotField] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService && !SERVICE_OPTIONS.includes(selectedService)) {
      onSelectService(SERVICE_OPTIONS[0]);
    }
  }, [selectedService, onSelectService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (nombre.trim().length < 2) {
      nextErrors.nombre = 'Por favor escribe tu nombre.';
    }

    const trimmedContact = contacto.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const digitsOnly = trimmedContact.replace(/\D/g, '');
    const isPhone = digitsOnly.length >= 8;

    if (!isEmail && !isPhone) {
      nextErrors.contacto = 'Ingresa un WhatsApp (mín. 8 dígitos) o correo válido.';
    }

    if (mensaje.trim().length < 10) {
      nextErrors.mensaje = 'Cuéntanos brevemente qué pasa (mínimo 10 caracteres).';
    }

    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botField) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const formBody = new URLSearchParams({
        'form-name': 'diagnostico-luna-digital',
        nombre: nombre.trim(),
        whatsapp_o_correo: contacto.trim(),
        tipo_problema: selectedService,
        mensaje: mensaje.trim(),
      }).toString();

      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formBody,
      }).catch(() => undefined);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setNombre('');
    setContacto('');
    setMensaje('');
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <section
        id="contacto"
        className="mx-auto max-w-[820px] rounded-xl border border-emerald-500/40 bg-[#0b130d] p-8 text-center md:p-10"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-[#00e65b]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold text-[#00e65b]">
          Solicitud recibida
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
          ¡Gracias por escribirnos, {nombre.trim()}!
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#b4c5b8] md:text-base">
          Ya registramos tu caso sobre <strong className="text-white">{selectedService}</strong>. Te responderemos en menos de 24 horas con una ruta clara y sin tecnicismos.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`${SOCIAL_LINKS.whatsappUrgent}%20Soy%20${encodeURIComponent(nombre.trim())}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#00e65b] px-6 py-3 text-sm font-bold text-[#031508] transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Adelantar mi caso por WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:border-white/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e65b]"
          >
            Enviar otra consulta
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contacto"
      className="mx-auto max-w-[820px] rounded-xl border border-emerald-500/30 bg-[#0b130d] p-6 md:p-10"
    >
      <div className="mb-8 text-center">
        <p className="text-xs font-semibold text-[#00e65b]">
          Diagnóstico gratuito en 15 minutos
        </p>
        <h2 className="mt-2 font-display text-balance text-2xl font-bold text-white md:text-3xl">
          ¿Qué quieres automatizar o resolver hoy?
        </h2>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#b4c5b8] md:text-base">
          Escríbenos lo que hoy haces a mano o el problema digital que te frena. Te respondemos hoy mismo con una solución clara.
        </p>
      </div>

      <form
        name="diagnostico-luna-digital"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      >
        <input type="hidden" name="form-name" value="diagnostico-luna-digital" />
        <p className="hidden">
          <label>
            No llenar si eres humano:
            <input
              name="bot-field"
              value={botField}
              onChange={(e) => setBotField(e.target.value)}
            />
          </label>
        </p>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="nombre"
            className="text-xs font-semibold text-[#d4e2d7]"
          >
            Tu nombre *
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej. Laura Hernández"
            aria-invalid={Boolean(errors.nombre)}
            className="min-h-[44px] rounded-lg border border-emerald-500/30 bg-[#050906] px-3.5 py-2.5 text-sm text-white placeholder-[#6f8574] transition-colors focus:border-[#00e65b] focus:outline-none focus:ring-1 focus:ring-[#00e65b]"
          />
          {errors.nombre && (
            <p className="flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.nombre}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contacto-dato"
            className="text-xs font-semibold text-[#d4e2d7]"
          >
            Tu WhatsApp o correo *
          </label>
          <input
            id="contacto-dato"
            name="whatsapp_o_correo"
            type="text"
            value={contacto}
            onChange={(e) => setContacto(e.target.value)}
            placeholder="Ej. 55 1234 5678 / correo@negocio.com"
            aria-invalid={Boolean(errors.contacto)}
            className="min-h-[44px] rounded-lg border border-emerald-500/30 bg-[#050906] px-3.5 py-2.5 text-sm text-white placeholder-[#6f8574] transition-colors focus:border-[#00e65b] focus:outline-none focus:ring-1 focus:ring-[#00e65b]"
          />
          {errors.contacto && (
            <p className="flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.contacto}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="tipo-problema"
            className="text-xs font-semibold text-[#d4e2d7]"
          >
            ¿Qué necesitas lograr?
          </label>
          <select
            id="tipo-problema"
            name="tipo_problema"
            value={selectedService}
            onChange={(e) => onSelectService(e.target.value)}
            className="min-h-[44px] rounded-lg border border-emerald-500/30 bg-[#050906] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#00e65b] focus:outline-none focus:ring-1 focus:ring-[#00e65b]"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="mensaje"
            className="text-xs font-semibold text-[#d4e2d7]"
          >
            Cuéntanos con tus palabras qué pasa *
          </label>
          <textarea
            id="mensaje"
            name="mensaje"
            rows={4}
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            placeholder="Ej. Pierdo 2 horas al día contestando mensajes repetidos y pasando pedidos a Excel..."
            aria-invalid={Boolean(errors.mensaje)}
            className="rounded-lg border border-emerald-500/30 bg-[#050906] px-3.5 py-2.5 text-sm text-white placeholder-[#6f8574] transition-colors focus:border-[#00e65b] focus:outline-none focus:ring-1 focus:ring-[#00e65b]"
          />
          {errors.mensaje && (
            <p className="flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.mensaje}</span>
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 sm:col-span-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#00e65b] px-6 py-3 text-sm font-bold text-[#031508] transition-colors duration-150 hover:bg-white disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{isSubmitting ? 'Enviando...' : 'Quiero mi diagnóstico gratis'}</span>
          </button>

          <p className="text-xs text-[#9fb3a4]">
            ¿Urge resolverlo ya?{' '}
            <a
              href={SOCIAL_LINKS.whatsappUrgent}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#00e65b] underline underline-offset-4 hover:text-white"
            >
              Mándanos WhatsApp directo
            </a>
          </p>
        </div>
      </form>
    </section>
  );
}

import { useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { BedDouble, CheckCircle2, Heart, Send, Sparkles } from 'lucide-react';
import { Button, Card, Container, Reveal } from '../components';
import { contactContent } from '../data/contact';

const INITIAL_FORM = {
  nome: '',
  cargo: '',
  hospital: '',
  email: '',
  mensagem: '',
  lgpdConsent: false,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CONFETTI_PARTICLES = [
  { id: 1, icon: Sparkles, x: -120, y: -95, rotate: -25, color: 'text-leto-teal', delay: 0 },
  { id: 2, icon: CheckCircle2, x: -75, y: -125, rotate: 18, color: 'text-leto-blue', delay: 0.05 },
  { id: 3, icon: Heart, x: -30, y: -110, rotate: -14, color: 'text-emerald-500', delay: 0.1 },
  { id: 4, icon: Sparkles, x: 25, y: -130, rotate: 22, color: 'text-leto-teal', delay: 0.04 },
  { id: 5, icon: BedDouble, x: 78, y: -115, rotate: -20, color: 'text-leto-blue-dark', delay: 0.08 },
  { id: 6, icon: CheckCircle2, x: 122, y: -90, rotate: 26, color: 'text-leto-teal', delay: 0.12 },
  { id: 7, icon: Sparkles, x: -100, y: -55, rotate: 16, color: 'text-sky-500', delay: 0.14 },
  { id: 8, icon: Heart, x: 105, y: -58, rotate: -18, color: 'text-leto-teal', delay: 0.16 },
  { id: 9, icon: Sparkles, x: -45, y: -70, rotate: 30, color: 'text-leto-blue', delay: 0.18 },
  { id: 10, icon: CheckCircle2, x: 52, y: -75, rotate: -28, color: 'text-emerald-500', delay: 0.2 },
];

function validateForm(values) {
  const errors = {};

  if (!values.nome.trim() || values.nome.trim().length < 2) {
    errors.nome = 'Informe seu nome completo.';
  }
  if (!values.cargo.trim()) {
    errors.cargo = 'Informe seu cargo ou função.';
  }
  if (!values.hospital.trim()) {
    errors.hospital = 'Informe o nome do hospital ou instituição.';
  }
  if (!values.email.trim()) {
    errors.email = 'Informe seu e-mail profissional.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Informe um endereço de e-mail válido.';
  }
  if (!values.mensagem.trim() || values.mensagem.trim().length < 10) {
    errors.mensagem = 'Escreva uma mensagem com pelo menos 10 caracteres.';
  }
  if (!values.lgpdConsent) {
    errors.lgpdConsent = 'É necessário concordar com o consentimento LGPD para continuar.';
  }

  return errors;
}

function IconConfetti({ reducedMotion }) {
  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-12 flex justify-center overflow-visible"
    >
      {CONFETTI_PARTICLES.map((particle) => {
        const Icon = particle.icon;
        return (
          <m.span
            key={particle.id}
            initial={{ opacity: 0, x: 0, y: 10, scale: 0.4, rotate: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              x: particle.x,
              y: [10, particle.y, particle.y + 35],
              scale: [0.4, 1.15, 0.9],
              rotate: particle.rotate,
            }}
            transition={{
              duration: 1.5,
              delay: particle.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`absolute ${particle.color}`}
          >
            <Icon className="h-5 w-5" />
          </m.span>
        );
      })}
    </div>
  );
}

export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // TODO: Integrar envio real deste formulário com o endpoint de backend (ex.: POST /api/contato)
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-leto-navy placeholder:text-slate-400 transition-colors focus:border-leto-blue focus:outline-none focus:ring-2 focus:ring-leto-blue/20';

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="animate-cta-gradient relative overflow-hidden py-24 text-white sm:py-32"
      style={{
        backgroundImage:
          'linear-gradient(135deg, #061A33 0%, #0B4A8B 48%, #0E3F73 76%, #061A33 100%)',
      }}
    >
      {/* Blobs sutis de atmosfera sobre o gradiente escuro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="animate-blob-1 absolute -left-24 -top-24 h-[26rem] w-[26rem] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 200, 150, 0.16) 0%, transparent 70%)',
          }}
        />
        <div
          className="animate-blob-2 absolute -bottom-28 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(30, 136, 229, 0.2) 0%, transparent 70%)',
          }}
        />
      </div>

      <Container className="relative z-10">
        {/* Fechamento institucional */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <div
            aria-hidden="true"
            className="mx-auto mb-5 h-1.5 w-14 rounded-full bg-leto-teal"
          />

          <h2
            id="contato-title"
            className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span className="block text-white">{contactContent.headlineLine1}</span>
            <span className="block text-leto-teal">{contactContent.headlineLine2}</span>
          </h2>

          <p className="mt-4 font-heading text-base font-extrabold uppercase tracking-[0.16em] text-sky-300 sm:text-lg sm:tracking-[0.22em]">
            {contactContent.brandSignature}
          </p>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-200">
            {contactContent.subtitle}
          </p>
        </Reveal>

        {/* Formulário de contato em card branco elevado */}
        <Reveal delay={0.12} className="mx-auto mt-12 max-w-2xl">
          <Card accent="teal" hover={false} className="overflow-visible! p-6 sm:p-8">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="relative py-6 text-center"
              >
                <IconConfetti reducedMotion={prefersReducedMotion} />

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-status-free">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-2xl font-extrabold text-leto-navy">
                  {contactContent.successTitle}
                </h3>
                <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-leto-body">
                  {contactContent.successDescription}
                </p>
                <div className="mt-6">
                  <Button type="button" variant="secondary" size="md" onClick={handleReset}>
                    Enviar outra mensagem
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contato-nome"
                      className="block text-xs font-bold uppercase tracking-wider text-leto-navy"
                    >
                      Nome *
                    </label>
                    <input
                      id="contato-nome"
                      name="nome"
                      type="text"
                      autoComplete="name"
                      value={formData.nome}
                      onChange={handleChange}
                      placeholder="Seu nome completo"
                      aria-invalid={Boolean(errors.nome)}
                      aria-describedby={errors.nome ? 'erro-nome' : undefined}
                      className={`${inputBaseClass} ${
                        errors.nome ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.nome && (
                      <p id="erro-nome" className="mt-1 text-xs font-medium text-red-600">
                        {errors.nome}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contato-cargo"
                      className="block text-xs font-bold uppercase tracking-wider text-leto-navy"
                    >
                      Cargo *
                    </label>
                    <input
                      id="contato-cargo"
                      name="cargo"
                      type="text"
                      autoComplete="organization-title"
                      value={formData.cargo}
                      onChange={handleChange}
                      placeholder="Ex.: Coordenação de NIR"
                      aria-invalid={Boolean(errors.cargo)}
                      aria-describedby={errors.cargo ? 'erro-cargo' : undefined}
                      className={`${inputBaseClass} ${
                        errors.cargo ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.cargo && (
                      <p id="erro-cargo" className="mt-1 text-xs font-medium text-red-600">
                        {errors.cargo}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contato-hospital"
                      className="block text-xs font-bold uppercase tracking-wider text-leto-navy"
                    >
                      Hospital *
                    </label>
                    <input
                      id="contato-hospital"
                      name="hospital"
                      type="text"
                      autoComplete="organization"
                      value={formData.hospital}
                      onChange={handleChange}
                      placeholder="Nome do hospital ou rede"
                      aria-invalid={Boolean(errors.hospital)}
                      aria-describedby={errors.hospital ? 'erro-hospital' : undefined}
                      className={`${inputBaseClass} ${
                        errors.hospital ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.hospital && (
                      <p id="erro-hospital" className="mt-1 text-xs font-medium text-red-600">
                        {errors.hospital}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contato-email"
                      className="block text-xs font-bold uppercase tracking-wider text-leto-navy"
                    >
                      E-mail *
                    </label>
                    <input
                      id="contato-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="voce@hospital.com.br"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'erro-email' : undefined}
                      className={`${inputBaseClass} ${
                        errors.email ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.email && (
                      <p id="erro-email" className="mt-1 text-xs font-medium text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contato-mensagem"
                    className="block text-xs font-bold uppercase tracking-wider text-leto-navy"
                  >
                    Mensagem *
                  </label>
                  <textarea
                    id="contato-mensagem"
                    name="mensagem"
                    rows={4}
                    value={formData.mensagem}
                    onChange={handleChange}
                    placeholder="Conte brevemente sobre o cenário de gestão de leitos do seu hospital..."
                    aria-invalid={Boolean(errors.mensagem)}
                    aria-describedby={errors.mensagem ? 'erro-mensagem' : undefined}
                    className={`${inputBaseClass} resize-y ${
                      errors.mensagem ? 'border-red-400' : 'border-slate-200'
                    }`}
                  />
                  {errors.mensagem && (
                    <p id="erro-mensagem" className="mt-1 text-xs font-medium text-red-600">
                      {errors.mensagem}
                    </p>
                  )}
                </div>

                {/* Checkbox LGPD */}
                <div>
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      id="contato-lgpd"
                      name="lgpdConsent"
                      type="checkbox"
                      checked={formData.lgpdConsent}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.lgpdConsent)}
                      aria-describedby={errors.lgpdConsent ? 'erro-lgpd' : undefined}
                      className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-leto-blue accent-leto-blue focus:ring-2 focus:ring-leto-blue/30"
                    />
                    <span className="text-xs leading-relaxed text-leto-body">
                      {contactContent.lgpdText}
                    </span>
                  </label>
                  {errors.lgpdConsent && (
                    <p id="erro-lgpd" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.lgpdConsent}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {contactContent.submitLabel}
                  </Button>
                </div>
              </form>
            )}
          </Card>
        </Reveal>
      </Container>
    </section>
  );
}

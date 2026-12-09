import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECT_ENQUIRY_DATA } from '../../data/contactData';
import { SERVICES_LIST } from '../../data/services';
import { buildWhatsAppUrl } from '../../data/contactInfo';
import { isValidEmail, sanitizeText } from '../../utils/seo';
import { Picture } from '../Picture';
import { PRECISION_EASE } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

const INITIAL_STATE = {
  services: [],
  location: '',
  propertyType: PROJECT_ENQUIRY_DATA.propertyTypes[0],
  timeline: PROJECT_ENQUIRY_DATA.timelineOptions[0],
  requirements: '',
  fullName: '',
  phone: '',
  email: '',
  preferredContact: PROJECT_ENQUIRY_DATA.contactMethods[0],
};

export function ProjectEnquirySection() {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [isDispatching, setIsDispatching] = useState(false);
  const [whatsappOpened, setWhatsappOpened] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const requestedSlug = sanitizeText(searchParams.get('service') || '').toLowerCase();
    if (!requestedSlug) return;

    const matched = SERVICES_LIST.find(
      (s) => s.id === requestedSlug || s.name.toLowerCase() === requestedSlug
    );
    if (matched) {
      setFormData((prev) => ({
        ...prev,
        services: prev.services.includes(matched.name)
          ? prev.services
          : [...prev.services, matched.name],
      }));
      setStep(0);
      const sectionEl = document.getElementById('project-enquiry');
      if (sectionEl) {
        window.setTimeout(() => {
          sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }, [searchParams]);

  const currentStepMeta = PROJECT_ENQUIRY_DATA.steps[step];

  const toggleService = (service) => {
    setErrors((prev) => ({ ...prev, services: undefined }));
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const validateStep = (targetStep) => {
    const nextErrors = {};

    if (targetStep === 0) {
      if (formData.services.length === 0) {
        nextErrors.services = 'Please select at least one service to continue.';
      }
    }

    if (targetStep === 1) {
      const cleanLoc = sanitizeText(formData.location);
      const cleanReq = sanitizeText(formData.requirements);
      if (cleanLoc.length < 2) {
        nextErrors.location = 'Please enter your property location or emirate.';
      }
      if (cleanReq.length < 8) {
        nextErrors.requirements = 'Please share a brief description of your requirements.';
      }
    }

    if (targetStep === 2) {
      const cleanName = sanitizeText(formData.fullName);
      const cleanPhone = sanitizeText(formData.phone);
      const cleanEmail = sanitizeText(formData.email);
      const digitCount = cleanPhone.replace(/\D/g, '').length;

      if (cleanName.length < 2) {
        nextErrors.fullName = 'Please enter your full name.';
      }
      if (digitCount < 7) {
        nextErrors.phone = 'Please enter a valid phone number.';
      }
      if (cleanEmail && !isValidEmail(cleanEmail)) {
        nextErrors.email = 'Please enter a valid email address or leave blank.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((prev) => Math.min(2, prev + 1));
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(0, prev - 1));
  };

  const handleSubmitWhatsApp = (e) => {
    e.preventDefault();
    if (isDispatching) return;
    if (!validateStep(2)) return;

    setIsDispatching(true);

    const compiledMessage = [
      'Hello PS Technical Services, I would like to submit a project enquiry:',
      '',
      `Name: ${sanitizeText(formData.fullName)}`,
      `Selected Services: ${formData.services.join(', ')}`,
      `Property Type: ${formData.propertyType}`,
      `Property Location: ${sanitizeText(formData.location)}`,
      `Preferred Timeline: ${formData.timeline}`,
      `Requirements: ${sanitizeText(formData.requirements)}`,
      `Phone: ${sanitizeText(formData.phone)}`,
      formData.email ? `Email: ${sanitizeText(formData.email)}` : null,
      `Preferred Contact Method: ${formData.preferredContact}`,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappHref = buildWhatsAppUrl(compiledMessage);
    const openedWindow = window.open(whatsappHref, '_blank', 'noopener,noreferrer');

    if (!openedWindow) {
      window.location.assign(whatsappHref);
    }

    setWhatsappOpened(true);
    window.setTimeout(() => setIsDispatching(false), 1800);
  };

  return (
    <section
      id="project-enquiry"
      aria-labelledby="project-enquiry-heading"
      className="border-b border-contact-lilac/15 bg-contact-plum py-16 font-manrope text-contact-ivory lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Guided 3-Step Enquiry Flow */}
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-telemetry text-contact-lilac">
              {PROJECT_ENQUIRY_DATA.label}
            </span>

            <h2
              id="project-enquiry-heading"
              className="mt-3 font-editorial text-4xl font-semibold leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
            >
              <span className="block">{PROJECT_ENQUIRY_DATA.headingLine1}</span>
              <span className="mt-1 block italic text-contact-lilac">
                {PROJECT_ENQUIRY_DATA.headingLine2}
              </span>
            </h2>

            {/* Three-Step Progress Indicator */}
            <div className="mt-10" aria-label="Enquiry Progress">
              <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-3">
                {PROJECT_ENQUIRY_DATA.steps.map((s, idx) => {
                  const isCurrent = idx === step;
                  const isCompleted = idx < step;
                  return (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => {
                        if (idx < step) {
                          setErrors({});
                          setStep(idx);
                        }
                      }}
                      disabled={idx > step}
                      className={cn(
                        'flex items-center gap-2 text-left font-mono text-xs uppercase tracking-wider transition-colors',
                        isCurrent
                          ? 'text-white'
                          : isCompleted
                            ? 'cursor-pointer text-contact-lilac hover:text-white'
                            : 'cursor-default text-white/35'
                      )}
                    >
                      <span>{s.number}</span>
                      <span className="hidden sm:inline">
                        {idx === 0 ? 'Scope' : idx === 1 ? 'Space' : 'Connect'}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="h-[2px] w-full bg-white/10">
                <motion.div
                  initial={false}
                  animate={{ width: `${((step + 1) / 3) * 100}%` }}
                  transition={{ duration: 0.4, ease: PRECISION_EASE }}
                  className="h-full bg-contact-lilac"
                />
              </div>
            </div>

            {/* Active Step Form Container */}
            <form onSubmit={handleSubmitWhatsApp} noValidate className="mt-8">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key="step-0"
                    initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, x: 10 }}
                    transition={{ duration: 0.3, ease: PRECISION_EASE }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold text-white sm:text-3xl">
                        Step {currentStepMeta.number} — {currentStepMeta.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-contact-lilac">
                        {currentStepMeta.subtitle}
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {PROJECT_ENQUIRY_DATA.serviceOptions.map((option) => {
                        const selected = formData.services.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleService(option)}
                            aria-pressed={selected}
                            className={cn(
                              'flex items-center justify-between border px-5 py-4 text-left text-sm font-medium transition-colors duration-200',
                              selected
                                ? 'border-contact-ivory bg-contact-ivory text-contact-royal'
                                : 'border-white/20 bg-transparent text-contact-ivory hover:border-contact-lilac hover:bg-white/5'
                            )}
                          >
                            <span>{option}</span>
                            <span
                              className={cn(
                                'ml-3 h-2 w-2 shrink-0',
                                selected ? 'bg-contact-royal' : 'border border-white/40'
                              )}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>

                    {errors.services && (
                      <p role="alert" className="font-mono text-xs text-contact-lilac">
                        {errors.services}
                      </p>
                    )}

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2.5 bg-contact-ivory px-7 py-4 text-sm font-semibold text-contact-plum transition-colors hover:bg-white"
                      >
                        <span>Continue to Property Details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, x: 10 }}
                    transition={{ duration: 0.3, ease: PRECISION_EASE }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold text-white sm:text-3xl">
                        Step {currentStepMeta.number} — {currentStepMeta.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-contact-lilac">
                        {currentStepMeta.subtitle}
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-location"
                          className="block font-mono text-[11px] uppercase tracking-wider text-contact-lilac"
                        >
                          Property Location or Emirate *
                        </label>
                        <input
                          id="enquiry-location"
                          type="text"
                          required
                          maxLength={100}
                          value={formData.location}
                          onChange={(e) => {
                            setErrors((prev) => ({ ...prev, location: undefined }));
                            setFormData((prev) => ({ ...prev, location: e.target.value }));
                          }}
                          placeholder="e.g. Dubai, Abu Dhabi, Sharjah"
                          className="mt-2 w-full border border-white/25 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-contact-lilac focus:outline-none"
                        />
                        {errors.location && (
                          <p role="alert" className="mt-1.5 font-mono text-xs text-contact-lilac">
                            {errors.location}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-property-type"
                          className="block font-mono text-[11px] uppercase tracking-wider text-contact-lilac"
                        >
                          Property Type
                        </label>
                        <select
                          id="enquiry-property-type"
                          value={formData.propertyType}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, propertyType: e.target.value }))
                          }
                          className="mt-2 w-full border border-white/25 bg-contact-plum px-4 py-3.5 text-sm text-white focus:border-contact-lilac focus:outline-none"
                        >
                          {PROJECT_ENQUIRY_DATA.propertyTypes.map((type) => (
                            <option key={type} value={type} className="bg-contact-plum text-white">
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-timeline"
                        className="block font-mono text-[11px] uppercase tracking-wider text-contact-lilac"
                      >
                        Preferred Project Timeline
                      </label>
                      <select
                        id="enquiry-timeline"
                        value={formData.timeline}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, timeline: e.target.value }))
                        }
                        className="mt-2 w-full border border-white/25 bg-contact-plum px-4 py-3.5 text-sm text-white focus:border-contact-lilac focus:outline-none"
                      >
                        {PROJECT_ENQUIRY_DATA.timelineOptions.map((option) => (
                          <option key={option} value={option} className="bg-contact-plum text-white">
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-requirements"
                        className="block font-mono text-[11px] uppercase tracking-wider text-contact-lilac"
                      >
                        Brief Description of Requirements *
                      </label>
                      <textarea
                        id="enquiry-requirements"
                        rows={4}
                        required
                        maxLength={700}
                        value={formData.requirements}
                        onChange={(e) => {
                          setErrors((prev) => ({ ...prev, requirements: undefined }));
                          setFormData((prev) => ({ ...prev, requirements: e.target.value }));
                        }}
                        placeholder="Share what rooms, upgrades, or technical work you are planning..."
                        className="mt-2 w-full border border-white/25 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-contact-lilac focus:outline-none"
                      />
                      {errors.requirements && (
                        <p role="alert" className="mt-1.5 font-mono text-xs text-contact-lilac">
                          {errors.requirements}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center gap-2 border border-white/25 px-5 py-3.5 text-sm font-medium text-contact-ivory transition-colors hover:border-white"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Back</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2.5 bg-contact-ivory px-7 py-4 text-sm font-semibold text-contact-plum transition-colors hover:bg-white"
                      >
                        <span>Continue to Contact Details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, x: 10 }}
                    transition={{ duration: 0.3, ease: PRECISION_EASE }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold text-white sm:text-3xl">
                        Step {currentStepMeta.number} — {currentStepMeta.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-contact-lilac">
                        {currentStepMeta.subtitle}
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-fullname"
                          className="block font-mono text-[11px] uppercase tracking-wider text-contact-lilac"
                        >
                          Full Name *
                        </label>
                        <input
                          id="enquiry-fullname"
                          type="text"
                          required
                          maxLength={80}
                          value={formData.fullName}
                          onChange={(e) => {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                            setFormData((prev) => ({ ...prev, fullName: e.target.value }));
                          }}
                          placeholder="Your full name"
                          className="mt-2 w-full border border-white/25 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-contact-lilac focus:outline-none"
                        />
                        {errors.fullName && (
                          <p role="alert" className="mt-1.5 font-mono text-xs text-contact-lilac">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="block font-mono text-[11px] uppercase tracking-wider text-contact-lilac"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          required
                          maxLength={30}
                          value={formData.phone}
                          onChange={(e) => {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                            setFormData((prev) => ({ ...prev, phone: e.target.value }));
                          }}
                          placeholder="+971 5X XXX XXXX"
                          className="mt-2 w-full border border-white/25 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-contact-lilac focus:outline-none"
                        />
                        {errors.phone && (
                          <p role="alert" className="mt-1.5 font-mono text-xs text-contact-lilac">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="block font-mono text-[11px] uppercase tracking-wider text-contact-lilac"
                        >
                          Email Address (Optional)
                        </label>
                        <input
                          id="enquiry-email"
                          type="email"
                          maxLength={120}
                          value={formData.email}
                          onChange={(e) => {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                            setFormData((prev) => ({ ...prev, email: e.target.value }));
                          }}
                          placeholder="name@example.com"
                          className="mt-2 w-full border border-white/25 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-contact-lilac focus:outline-none"
                        />
                        {errors.email && (
                          <p role="alert" className="mt-1.5 font-mono text-xs text-contact-lilac">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-method"
                          className="block font-mono text-[11px] uppercase tracking-wider text-contact-lilac"
                        >
                          Preferred Contact Method
                        </label>
                        <select
                          id="enquiry-method"
                          value={formData.preferredContact}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, preferredContact: e.target.value }))
                          }
                          className="mt-2 w-full border border-white/25 bg-contact-plum px-4 py-3.5 text-sm text-white focus:border-contact-lilac focus:outline-none"
                        >
                          {PROJECT_ENQUIRY_DATA.contactMethods.map((method) => (
                            <option key={method} value={method} className="bg-contact-plum text-white">
                              {method}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Privacy & WhatsApp Integration Notice */}
                    <p className="border-l-2 border-contact-lilac/50 pl-4 text-xs leading-relaxed text-contact-lilac">
                      {PROJECT_ENQUIRY_DATA.privacyNote} Clicking below opens our official WhatsApp chat with your formatted project enquiry ready to send.
                    </p>

                    {whatsappOpened && (
                      <div
                        role="status"
                        className="flex items-center gap-2.5 border border-contact-lilac/40 bg-white/5 px-4 py-3 text-xs text-white"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-contact-lilac" aria-hidden="true" />
                        <span>
                          WhatsApp has been opened with your formatted project enquiry. Send the message in WhatsApp to complete delivery.
                        </span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center gap-2 border border-white/25 px-5 py-3.5 text-sm font-medium text-contact-ivory transition-colors hover:border-white"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Back</span>
                      </button>

                      <button
                        type="submit"
                        disabled={isDispatching}
                        className="inline-flex items-center gap-2.5 bg-contact-ivory px-7 py-4 text-sm font-semibold text-contact-plum transition-colors hover:bg-white disabled:opacity-60"
                      >
                        <span>Send My Project Enquiry via WhatsApp</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

          {/* Right Supporting Architectural Composition */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-contact-charcoal shadow-architectural">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentStepMeta.number}
                  initial={prefersReduced ? false : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.45, ease: PRECISION_EASE }}
                  className="h-full w-full"
                >
                  <Picture
                    srcBase={currentStepMeta.imageBase}
                    alt={currentStepMeta.alt}
                    sizes="(min-width: 1024px) 40vw, 95vw"
                    className="h-full w-full"
                  />
                </motion.div>
              </AnimatePresence>

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-contact-plum/95 via-contact-plum/30 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute inset-x-6 bottom-6 text-white sm:inset-x-8 sm:bottom-8">
                <p className="font-editorial text-2xl font-semibold leading-tight sm:text-3xl">
                  <span className="block">{PROJECT_ENQUIRY_DATA.supportingStatement.line1}</span>
                  <span className="block">{PROJECT_ENQUIRY_DATA.supportingStatement.line2}</span>
                  <span className="mt-1 block italic text-contact-lilac">
                    {PROJECT_ENQUIRY_DATA.supportingStatement.line3}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

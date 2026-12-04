import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Copy, RotateCcw } from 'lucide-react';
import { CONTACT_DATA } from '../../data/homeData';
import { SITE_CONFIG } from '../../data/siteConfig';
import { isValidEmail, sanitizeText } from '../../utils/seo';
import { PRECISION_EASE, SectionHeader, SectionReveal } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  organization: '',
  notes: '',
};

export function ContactCtaSection({ preselectedSector = '' }) {
  const [selectedDisciplines, setSelectedDisciplines] = useState(['Air Conditioning (HVAC)']);
  const [facilityType, setFacilityType] = useState(CONTACT_DATA.facilityTypes[0]);
  const [areaRange, setAreaRange] = useState(CONTACT_DATA.areaRanges[1]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedSector) return;
    if (preselectedSector === 'Commercial') setFacilityType('Office / Commercial');
    else if (preselectedSector === 'Hospitality') setFacilityType('Hotel / Retail / Restaurant');
    else if (preselectedSector === 'Technical') setFacilityType('Warehouse / Technical');
  }, [preselectedSector]);

  const toggleDiscipline = (item) => {
    setSelectedDisciplines((prev) =>
      prev.includes(item)
        ? prev.length > 1
          ? prev.filter((d) => d !== item)
          : prev
        : [...prev, item]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = sanitizeText(form.fullName);
    const cleanEmail = sanitizeText(form.email);
    const cleanOrg = sanitizeText(form.organization);
    const cleanNotes = sanitizeText(form.notes);

    const nextErrors = {};
    if (cleanName.length < 2) nextErrors.fullName = 'Please enter your full name.';
    if (!isValidEmail(cleanEmail)) nextErrors.email = 'Please enter a valid work email.';
    if (cleanOrg.length < 2) nextErrors.organization = 'Please enter your organization or consultancy.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const referenceCode = `PST-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    setSubmittedRef({
      referenceCode,
      fullName: cleanName,
      email: cleanEmail,
      organization: cleanOrg,
      facilityType,
      areaRange,
      disciplines: selectedDisciplines,
      notes: cleanNotes,
    });
  };

  const handleCopySummary = async () => {
    if (!submittedRef || !navigator.clipboard) return;
    const summaryText = [
      `Reference: ${submittedRef.referenceCode}`,
      `Contact: ${submittedRef.fullName} (${submittedRef.organization})`,
      `Email: ${submittedRef.email}`,
      `Facility: ${submittedRef.facilityType} | Area: ${submittedRef.areaRange}`,
      `Disciplines: ${submittedRef.disciplines.join(', ')}`,
      submittedRef.notes ? `Notes: ${submittedRef.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Context & Direct Channels */}
          <div className="lg:col-span-5">
            <SectionReveal>
              <SectionHeader
                indexLabel={CONTACT_DATA.sectionIndex}
                heading={CONTACT_DATA.heading}
                subtitle={CONTACT_DATA.subtitle}
              />

              <div className="mt-8 space-y-4 border-t border-grid-line pt-8">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-telemetry text-ink-muted">
                    Email Us
                  </span>
                  <p className="mt-1 font-display text-lg font-bold text-ink">
                    {SITE_CONFIG.email}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-telemetry text-ink-muted">
                    24/7 Call &amp; Support
                  </span>
                  <p className="mt-1 font-display text-lg font-bold text-ink">
                    {SITE_CONFIG.phone}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-telemetry text-ink-muted">
                    Office Address
                  </span>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {SITE_CONFIG.location.addressLine}, {SITE_CONFIG.location.city}
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Right Interactive Scope & Tender Configurator */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: PRECISION_EASE }}
              className="border border-grid-line bg-canvas p-6 sm:p-8 lg:p-10"
            >
              {submittedRef ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start justify-between gap-4 border-b border-grid-line pb-6">
                    <div>
                      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-telemetry text-accent">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Request Received
                      </span>
                      <h3
                        id="contact-heading"
                        className="mt-2 font-display text-2xl font-bold text-ink"
                      >
                        Reference {submittedRef.referenceCode}
                      </h3>
                      <p className="mt-2 text-sm text-ink-secondary">
                        Thank you. Your inquiry summary is ready below and our team will reach out within one business day.
                      </p>
                    </div>
                  </div>

                  <dl className="grid gap-4 border border-grid-line bg-surface p-5 sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        Contact &amp; Organization
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink">
                        {submittedRef.fullName} · {submittedRef.organization}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        Sector &amp; Scale
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink">
                        {submittedRef.facilityType} ({submittedRef.areaRange})
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        Selected Disciplines
                      </dt>
                      <dd className="mt-1.5 flex flex-wrap gap-1.5">
                        {submittedRef.disciplines.map((d) => (
                          <span
                            key={d}
                            className="bg-obsidian px-2.5 py-1 font-mono text-[11px] text-canvas"
                          >
                            {d}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 bg-obsidian px-5 py-3 text-xs font-semibold uppercase tracking-wider text-canvas transition-colors hover:bg-accent"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copied ? 'Copied' : 'Copy Summary'}</span>
                    </button>

                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                        `[${submittedRef.referenceCode}] Project Quote Request — ${submittedRef.organization}`
                      )}`}
                      className="inline-flex items-center gap-2 border border-ink/25 bg-surface px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-obsidian"
                    >
                      <span>Send via Email App</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-xs text-ink-secondary hover:text-ink"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Start Over</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 id="contact-heading" className="font-display text-xl font-bold text-ink">
                      1. What services do you need?
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {CONTACT_DATA.disciplines.map((disc) => {
                        const active = selectedDisciplines.includes(disc);
                        return (
                          <button
                            key={disc}
                            type="button"
                            onClick={() => toggleDiscipline(disc)}
                            aria-pressed={active}
                            className={cn(
                              'px-3.5 py-2 text-xs font-medium transition-colors',
                              active
                                ? 'bg-obsidian text-canvas'
                                : 'border border-grid-line bg-surface text-ink-secondary hover:border-ink/40 hover:text-ink'
                            )}
                          >
                            {disc}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="facility-type"
                        className="block font-mono text-[11px] uppercase tracking-telemetry text-ink-secondary"
                      >
                        Property Type
                      </label>
                      <select
                        id="facility-type"
                        value={facilityType}
                        onChange={(e) => setFacilityType(e.target.value)}
                        className="mt-2 w-full border border-grid-line bg-surface px-3.5 py-3 text-sm text-ink"
                      >
                        {CONTACT_DATA.facilityTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="area-range"
                        className="block font-mono text-[11px] uppercase tracking-telemetry text-ink-secondary"
                      >
                        Approximate Area
                      </label>
                      <select
                        id="area-range"
                        value={areaRange}
                        onChange={(e) => setAreaRange(e.target.value)}
                        className="mt-2 w-full border border-grid-line bg-surface px-3.5 py-3 text-sm text-ink"
                      >
                        {CONTACT_DATA.areaRanges.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="brief-name"
                        className="block font-mono text-[11px] uppercase tracking-telemetry text-ink-secondary"
                      >
                        Full Name *
                      </label>
                      <input
                        id="brief-name"
                        type="text"
                        required
                        maxLength={80}
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g. Tariq Al-Mansoori"
                        className="mt-2 w-full border border-grid-line bg-surface px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted"
                      />
                      {errors.fullName && (
                        <p className="mt-1 font-mono text-[11px] text-accent">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="brief-email"
                        className="block font-mono text-[11px] uppercase tracking-telemetry text-ink-secondary"
                      >
                        Corporate Email *
                      </label>
                      <input
                        id="brief-email"
                        type="email"
                        required
                        maxLength={120}
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.ae"
                        className="mt-2 w-full border border-grid-line bg-surface px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted"
                      />
                      {errors.email && (
                        <p className="mt-1 font-mono text-[11px] text-accent">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-org"
                      className="block font-mono text-[11px] uppercase tracking-telemetry text-ink-secondary"
                    >
                      Company / Organization *
                    </label>
                    <input
                      id="brief-org"
                      type="text"
                      required
                      maxLength={120}
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="Your company name or property name"
                      className="mt-2 w-full border border-grid-line bg-surface px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted"
                    />
                    {errors.organization && (
                      <p className="mt-1 font-mono text-[11px] text-accent">
                        {errors.organization}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-notes"
                      className="block font-mono text-[11px] uppercase tracking-telemetry text-ink-secondary"
                    >
                      Project Details (Optional)
                    </label>
                    <textarea
                      id="brief-notes"
                      rows={3}
                      maxLength={600}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Tell us your location, timeline, or any specific work needed..."
                      className="mt-2 w-full border border-grid-line bg-surface px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-grid-line pt-6">
                    <p className="font-mono text-[11px] text-ink-muted">
                      We reply within 1 business day · No spam
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 bg-obsidian px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-canvas transition-colors hover:bg-accent"
                    >
                      <span>Submit Request</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

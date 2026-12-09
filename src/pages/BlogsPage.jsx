import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Layers, MessageSquare, Sparkles, Wrench } from 'lucide-react';
import { MainLayout } from '../layouts/MainLayout';
import { Picture } from '../components/Picture';
import { PRECISION_EASE, SectionReveal } from '../components/MotionPrimitives';
import { VERIFIED_CONTACT, buildWhatsAppUrl } from '../data/contactInfo';
import { buildCanonicalUrl } from '../utils/seo';

const UPCOMING_COLUMNS = [
  {
    code: '01',
    icon: BookOpen,
    category: 'Renovation Planning',
    title: 'Before You Remodel a UAE Villa or Apartment',
    summary:
      'Practical sequence guides covering wet-area preparation, first-fix MEP coordination, and aligning joinery, flooring, and lighting under one plan.',
    imageBase: '/images/about-plans',
    alt: 'Architectural renovation blueprints and surface finish planning on a studio table',
  },
  {
    code: '02',
    icon: Layers,
    category: 'Materials & Finishing',
    title: 'Choosing Surfaces Built for Daily Living & Climate',
    summary:
      'Notes on porcelain vs. marble flooring, moisture-conscious bathroom detailing, low-sheen interior painting, and clean gypsum ceiling profiles.',
    imageBase: '/images/about-materials',
    alt: 'Architectural stone, timber, and metallic surface samples arranged in natural light',
  },
  {
    code: '03',
    icon: Wrench,
    category: 'Building Systems & Care',
    title: 'Preventive AC, Plumbing & Waterproofing Care',
    summary:
      'Straightforward explanations of roof waterproofing layers, AC dust cleaning vs. mechanical servicing, drainage traps, and protective upkeep.',
    imageBase: '/images/project-mep',
    alt: 'Structured technical MEP piping, HVAC ducting, and electrical engineering installation',
  },
];

export function BlogsPage() {
  const canonicalUrl = buildCanonicalUrl(VERIFIED_CONTACT.domain, '/blogs');
  const whatsappHref = buildWhatsAppUrl(
    'Hello PS Technical Services, I visited your Blogs page and have a question regarding an upcoming renovation or technical project.'
  );

  return (
    <MainLayout>
      <Helmet htmlAttributes={{ lang: 'en' }}>
        <title>Blogs &amp; Architectural Journal (Coming Soon) | {VERIFIED_CONTACT.brandName}</title>
        <meta
          name="description"
          content="The PS Technical Services journal is coming soon—featuring practical guides on home renovation, interior finishing, MEP maintenance, and waterproofing across the UAE."
        />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>

      {/* Editorial Coming Soon Hero */}
      <section className="relative overflow-hidden border-b border-grid-line bg-contact-ivory pt-28 pb-16 text-contact-charcoal lg:pt-36 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-35 [background-size:32px_32px]"
        />

        {/* Subtle Architectural Draft Rule */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-10 top-24 hidden h-64 w-64 rounded-full border border-contact-royal/15 lg:block"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Editorial Statement */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: PRECISION_EASE }}
              className="lg:col-span-7"
            >
              <div className="mb-5 inline-flex items-center gap-2.5 border border-contact-royal/30 bg-surface px-3.5 py-1.5">
                <Sparkles className="h-3.5 w-3.5 text-contact-royal" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-contact-royal">
                  Coming Soon · The PS Technical Journal
                </span>
              </div>

              <h1 className="font-editorial text-4xl font-semibold leading-[1.05] tracking-tight text-contact-charcoal sm:text-5xl lg:text-6xl">
                Field notes on{' '}
                <span className="italic text-contact-royal">
                  renovation, finishes &amp; reliable engineering.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl font-manrope text-base leading-relaxed text-ink-secondary sm:text-lg">
                We are curating our editorial publication to share clear, practical guidance drawn from real villa refurbishments, interior fit-outs, waterproofing assemblies, and technical maintenance across the UAE.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2.5 bg-contact-royal px-6 py-3.5 font-manrope text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-contact-plum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-contact-royal focus-visible:ring-offset-2"
                >
                  <span>Explore All 18 Services</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-contact-charcoal/25 bg-surface px-5 py-3.5 font-manrope text-xs font-semibold uppercase tracking-wider text-contact-charcoal transition-colors hover:border-contact-royal hover:text-contact-royal"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>

            {/* Architectural Studio Still Life Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.08, ease: PRECISION_EASE }}
              className="lg:col-span-5"
            >
              <div className="relative border border-grid-line bg-surface p-2.5 shadow-sm">
                <div className="aspect-[4/5] w-full overflow-hidden border border-grid-line">
                  <Picture
                    srcBase="/images/about-doorway"
                    alt="Warm contemporary living interior reflecting calm architectural proportions and craftsmanship"
                    priority
                    width={960}
                    height={1200}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1.5 py-1 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  <span>Issue 01 · In Preparation</span>
                  <span className="text-contact-royal">UAE Architecture &amp; MEP</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Will Be Published Section */}
      <section
        aria-labelledby="upcoming-columns-heading"
        className="border-b border-grid-line bg-surface py-16 text-contact-charcoal lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal className="max-w-2xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-contact-royal">
              What To Expect
            </span>
            <h2
              id="upcoming-columns-heading"
              className="mt-3 font-editorial text-3xl font-semibold sm:text-4xl"
            >
              Three Columns Currently In Progress
            </h2>
            <p className="mt-3 font-manrope text-sm leading-relaxed text-ink-secondary sm:text-base">
              Every upcoming article focuses on actionable clarity—no generic fluff, only the technical sequences and finish details property owners ask us about most.
            </p>
          </SectionReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {UPCOMING_COLUMNS.map((col, idx) => {
              const Icon = col.icon;
              return (
                <SectionReveal
                  key={col.code}
                  delay={idx * 0.06}
                  className="flex flex-col justify-between border border-grid-line bg-contact-ivory/60"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-grid-line">
                      <Picture
                        srcBase={col.imageBase}
                        alt={col.alt}
                        width={800}
                        height={500}
                        sizes="(min-width: 1024px) 30vw, 100vw"
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-contact-royal">
                          Column {col.code} · {col.category}
                        </span>
                        <Icon className="h-4 w-4 text-contact-royal/70" aria-hidden="true" />
                      </div>
                      <h3 className="mt-3 font-editorial text-2xl font-semibold leading-snug text-contact-charcoal">
                        {col.title}
                      </h3>
                      <p className="mt-3 font-manrope text-sm leading-relaxed text-ink-secondary">
                        {col.summary}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-grid-line px-6 py-3 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Coming Soon
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deep Plum Consultation Strip */}
      <section className="bg-contact-plum py-16 text-white lg:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-contact-lilac">
            Direct Consultation Available Today
          </span>
          <h2 className="mt-3 font-editorial text-3xl font-semibold sm:text-4xl">
            Planning a Project While Our Journal Prepares for Launch?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-manrope text-sm leading-relaxed text-contact-lilac/90 sm:text-base">
            Speak directly with our team for practical recommendations on renovation scope, waterproofing, finishing, or technical maintenance.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-white px-6 py-3.5 font-manrope text-xs font-bold uppercase tracking-wider text-contact-plum transition-colors hover:bg-contact-lilac"
            >
              <span>Request a Consultation</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/30 px-6 py-3.5 font-manrope text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-contact-lilac hover:text-contact-lilac"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Ask Us on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

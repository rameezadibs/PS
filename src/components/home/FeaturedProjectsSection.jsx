import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin, Ruler, Clock, X, CheckCircle2 } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/homeData';
import { Picture } from '../Picture';
import { PRECISION_EASE, SectionHeader, SectionReveal } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

export function FeaturedProjectsSection({ onSpecifyScope }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const prefersReduced = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS_DATA.projects
      : PROJECTS_DATA.projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-grid-line bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionReveal>
            <SectionHeader
              indexLabel={PROJECTS_DATA.sectionIndex}
              heading={PROJECTS_DATA.heading}
              subtitle={PROJECTS_DATA.subtitle}
            />
          </SectionReveal>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by sector"
            className="flex flex-wrap gap-2"
          >
            {PROJECTS_DATA.categories.map((cat) => {
              const isSelected = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'relative px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors',
                    isSelected
                      ? 'bg-obsidian text-canvas'
                      : 'border border-grid-line bg-canvas text-ink-secondary hover:border-ink/40 hover:text-ink'
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Project Grid */}
        <motion.div
          layout={!prefersReduced}
          className="mt-12 grid gap-8 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: PRECISION_EASE }}
                className="group flex flex-col border border-grid-line bg-canvas transition-colors hover:border-ink/35"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
                  <Picture
                    srcBase={project.imageBase}
                    alt={project.alt}
                    sizes="(min-width: 768px) 48vw, 95vw"
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-precision group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="bg-obsidian/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-telemetry text-brass backdrop-blur-sm">
                      {project.code}
                    </span>
                    <span className="bg-accent px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-canvas/90">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {project.location}
                    </span>
                    <span>{project.area}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                      {project.scope}
                    </p>
                    <h3
                      id={idx === 0 ? 'projects-heading' : undefined}
                      className="mt-2 font-display text-xl font-bold text-ink sm:text-2xl"
                    >
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-grid-line pt-5">
                    <div className="flex gap-5 font-mono text-xs text-ink">
                      <span>{project.specs[0].value}</span>
                      <span className="text-ink-muted">·</span>
                      <span>{project.specs[1].value}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-accent transition-colors hover:text-obsidian"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Project Specification Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: PRECISION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-grid-line-dark bg-surface text-ink shadow-architectural"
            >
              <div className="relative aspect-[21/9] w-full bg-obsidian">
                <Picture
                  srcBase={selectedProject.imageBase}
                  alt={selectedProject.alt}
                  sizes="(min-width: 768px) 768px, 95vw"
                  className="h-full w-full"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project specification modal"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-obsidian/90 text-canvas transition-colors hover:bg-accent"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-ink-secondary">
                  <span className="bg-obsidian px-2.5 py-1 text-brass">{selectedProject.code}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {selectedProject.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Ruler className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {selectedProject.area}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {selectedProject.duration}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-wider text-accent">
                  {selectedProject.scope}
                </p>

                <div className="mt-6 grid gap-6 border-y border-grid-line py-6 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-telemetry text-ink-muted">
                      The Challenge
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {selectedProject.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-telemetry text-ink-muted">
                      Our Solution
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {selectedProject.specs.map((spec) => (
                    <div key={spec.label} className="border border-grid-line bg-canvas p-3">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 font-display text-sm font-bold text-ink">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary">
                    <CheckCircle2 className="h-4 w-4 text-accent" aria-hidden="true" />
                    Completed &amp; Handed Over
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      const category = selectedProject.category;
                      setSelectedProject(null);
                      if (onSpecifyScope) onSpecifyScope(category);
                    }}
                    className="inline-flex items-center gap-2 bg-obsidian px-5 py-3 text-xs font-semibold uppercase tracking-wider text-canvas transition-colors hover:bg-accent"
                  >
                    <span>Request Similar Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

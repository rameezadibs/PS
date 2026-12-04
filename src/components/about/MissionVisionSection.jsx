import { MISSION_VISION_DATA } from '../../data/aboutData';

export function MissionVisionSection() {
  return (
    <section
      aria-label="Our Mission and Vision"
      className="relative overflow-hidden border-b border-grid-line"
    >
      <div className="grid lg:grid-cols-2">
        {/* Left: Warm Ivory Environment with Charcoal Typography */}
        <div className="relative bg-canvas px-6 py-12 text-ink sm:px-10 lg:px-16 lg:py-20">
          <div className="mx-auto max-w-lg lg:mx-0">
            <span className="font-mono text-xs uppercase tracking-telemetry text-royal">
              {MISSION_VISION_DATA.mission.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.06] tracking-architectural text-ink sm:text-4xl lg:text-[2.65rem]">
              {MISSION_VISION_DATA.mission.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-secondary">
              {MISSION_VISION_DATA.mission.body}
            </p>
          </div>
        </div>

        {/* Right: Clean Surface Environment with Matching Charcoal Typography */}
        <div className="relative border-t border-grid-line bg-surface px-6 py-12 text-ink sm:px-10 lg:border-l lg:border-t-0 lg:px-16 lg:py-20">
          <div className="mx-auto max-w-lg lg:mx-0">
            <span className="font-mono text-xs uppercase tracking-telemetry text-royal">
              {MISSION_VISION_DATA.vision.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.06] tracking-architectural text-ink sm:text-4xl lg:text-[2.65rem]">
              {MISSION_VISION_DATA.vision.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-secondary">
              {MISSION_VISION_DATA.vision.body}
            </p>
          </div>
        </div>
      </div>

      {/* Clean Architectural Datum Line Bridging Both Halves Without Overlapping Text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-6 hidden items-center px-16 lg:flex"
      >
        <span className="h-2 w-2 rounded-full bg-royal" />
        <span className="h-px flex-1 bg-brass/40" />
        <span className="h-2 w-2 rounded-full bg-brass" />
      </div>
    </section>
  );
}

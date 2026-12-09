import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import { Picture } from '../Picture';
import { SectionReveal } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

function TabExplorer({ items, activeId, onSelect, dark = false, renderPanel }) {
  const activeItem = items.find((i) => i.id === activeId) || items[0];

  return (
    <div className="space-y-6">
      <div role="tablist" aria-label="Interactive options" className="flex flex-wrap gap-2">
        {items.map((item) => {
          const isSelected = item.id === activeItem.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelect(item.id)}
              className={cn(
                'border px-4 py-2.5 font-manrope text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-contact-royal',
                isSelected
                  ? dark
                    ? 'border-white bg-white text-contact-plum'
                    : 'border-contact-royal bg-contact-royal text-white'
                  : dark
                    ? 'border-white/20 bg-white/5 text-contact-lilac hover:border-white/40 hover:text-white'
                    : 'border-grid-line bg-surface text-contact-charcoal hover:border-contact-royal hover:text-contact-royal'
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className={cn(
          'border p-5 md:p-6',
          dark ? 'border-white/15 bg-white/5' : 'border-grid-line bg-surface'
        )}
      >
        {renderPanel(activeItem)}
      </div>
    </div>
  );
}

function RoomExplorerFeature({ data }) {
  const [selectedRoom, setSelectedRoom] = useState(data.rooms[0]?.id);
  const [viewMode, setViewMode] = useState('after');
  const activePhoto = viewMode === 'before' ? data.beforeImage : data.afterImage;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            {activePhoto.caption}
          </span>
          <div className="inline-flex border border-grid-line bg-surface p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('before')}
              className={cn(
                'px-3 py-1 font-manrope text-xs font-semibold transition-colors',
                viewMode === 'before'
                  ? 'bg-contact-royal text-white'
                  : 'text-ink-secondary hover:text-contact-royal'
              )}
            >
              Before / Planning
            </button>
            <button
              type="button"
              onClick={() => setViewMode('after')}
              className={cn(
                'px-3 py-1 font-manrope text-xs font-semibold transition-colors',
                viewMode === 'after'
                  ? 'bg-contact-royal text-white'
                  : 'text-ink-secondary hover:text-contact-royal'
              )}
            >
              After / Completed
            </button>
          </div>
        </div>
        <div className="aspect-[16/10] w-full overflow-hidden border border-grid-line bg-surface">
          <Picture
            srcBase={activePhoto.imageBase}
            alt={activePhoto.alt}
            width={1000}
            height={625}
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="lg:col-span-6">
        <TabExplorer
          items={data.rooms}
          activeId={selectedRoom}
          onSelect={setSelectedRoom}
          renderPanel={(room) => (
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-contact-charcoal">
                {room.label}
              </h3>
              <p className="mt-2 font-manrope text-sm text-contact-royal">{room.focus}</p>
              <ul className="mt-5 space-y-2.5">
                {room.highlights.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-contact-royal" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        />
      </div>
    </div>
  );
}

function KitchenHotspotsFeature({ data }) {
  const [selectedId, setSelectedId] = useState(data.hotspots[0]?.id);
  const active = data.hotspots.find((h) => h.id === selectedId) || data.hotspots[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-grid-line bg-surface">
          <Picture
            srcBase={data.imageBase}
            alt={data.alt}
            width={1200}
            height={750}
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
          {data.hotspots.map((spot, idx) => {
            const isSelected = spot.id === active.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedId(spot.id)}
                aria-label={`Inspect ${spot.label}`}
                aria-pressed={isSelected}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                className={cn(
                  'absolute -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border-2 font-mono text-xs font-bold shadow-md transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
                  isSelected
                    ? 'scale-110 border-white bg-contact-royal text-white'
                    : 'border-contact-royal bg-white/95 text-contact-royal hover:scale-105'
                )}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
        <div className="space-y-2">
          {data.hotspots.map((spot, idx) => {
            const isSelected = spot.id === active.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedId(spot.id)}
                className={cn(
                  'flex w-full items-center justify-between border px-4 py-3 text-left transition-colors',
                  isSelected
                    ? 'border-contact-royal bg-contact-royal text-white'
                    : 'border-grid-line bg-surface text-contact-charcoal hover:border-contact-royal'
                )}
              >
                <span className="font-manrope text-sm font-semibold">
                  0{idx + 1} · {spot.label}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div className="border border-contact-royal/30 bg-surface p-6">
          <span className="font-mono text-[10px] uppercase tracking-widest text-contact-royal">
            Selected Kitchen Component
          </span>
          <h3 className="mt-1 font-editorial text-2xl font-semibold text-contact-charcoal">
            {active.label}
          </h3>
          <p className="mt-2 font-manrope text-sm leading-relaxed text-ink-secondary">
            {active.detail}
          </p>
        </div>
      </div>
    </div>
  );
}

function ImagePlusTabsFeature({ data, items, itemSummaryKey = 'summary', itemPointsKey = 'points', serviceSlug }) {
  const [selectedId, setSelectedId] = useState(items[0]?.id);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="aspect-[4/3] w-full overflow-hidden border border-grid-line bg-surface">
          <Picture
            srcBase={data.imageBase}
            alt={data.alt}
            width={900}
            height={675}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
        </div>
      </div>
      <div className="lg:col-span-7">
        <TabExplorer
          items={items}
          activeId={selectedId}
          onSelect={setSelectedId}
          renderPanel={(item) => (
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-contact-charcoal">
                {item.label}
              </h3>
              {item[itemSummaryKey] && (
                <p className="mt-2 font-manrope text-sm text-contact-royal">
                  {item[itemSummaryKey]}
                </p>
              )}
              {item.detail && !item[itemSummaryKey] && (
                <p className="mt-3 font-manrope text-sm leading-relaxed text-ink-secondary">
                  {item.detail}
                </p>
              )}
              {Array.isArray(item[itemPointsKey]) && (
                <ul className="mt-5 space-y-2.5">
                  {item[itemPointsKey].map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-contact-royal" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
              {item.enquiryContext && serviceSlug && (
                <Link
                  to={`/contact?service=${encodeURIComponent(serviceSlug)}&topic=${encodeURIComponent(item.enquiryContext)}`}
                  className="mt-6 inline-flex items-center gap-2 bg-contact-royal px-5 py-2.5 font-manrope text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-contact-plum"
                >
                  <span>Enquire About {item.enquiryContext}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          )}
        />
      </div>
    </div>
  );
}

function PaintVisualizerFeature({ data }) {
  const [selectedId, setSelectedId] = useState(data.swatches[0]?.id);
  const selected = data.swatches.find((s) => s.id === selectedId) || data.swatches[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <div className="border border-grid-line bg-surface p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <div className="aspect-[4/3] w-full overflow-hidden border border-grid-line">
                <Picture
                  srcBase={data.imageBase}
                  alt={data.alt}
                  width={800}
                  height={600}
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col justify-between border border-grid-line p-4 sm:col-span-5" style={{ backgroundColor: selected.hex }}>
              <div className="inline-block self-start bg-white/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-contact-charcoal">
                {selected.finish}
              </div>
              <div className="bg-white/92 p-3 backdrop-blur-sm">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-contact-royal">
                  Sample Swatch Preview
                </span>
                <p className="mt-0.5 font-editorial text-xl font-semibold text-contact-charcoal">
                  {selected.name}
                </p>
                <p className="mt-0.5 font-mono text-xs text-ink-muted">{selected.hex}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between space-y-5 lg:col-span-6">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-contact-royal">
            Select Architectural Wall Tone
          </span>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {data.swatches.map((swatch) => {
              const isSelected = swatch.id === selected.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => setSelectedId(swatch.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    'flex items-center gap-3 border p-2.5 text-left transition-colors',
                    isSelected
                      ? 'border-contact-royal bg-surface shadow-sm'
                      : 'border-grid-line bg-surface/70 hover:border-contact-royal/50'
                  )}
                >
                  <span
                    className="h-7 w-7 shrink-0 border border-black/15"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <span className="font-manrope text-xs font-semibold text-contact-charcoal">
                    {swatch.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="border border-grid-line bg-surface p-5">
          <h3 className="font-editorial text-2xl font-semibold text-contact-charcoal">
            {selected.name} — {selected.finish}
          </h3>
          <p className="mt-2 font-manrope text-sm leading-relaxed text-ink-secondary">
            {selected.note}
          </p>
          <p className="mt-3 flex items-start gap-2 border-t border-grid-line pt-3 font-manrope text-xs text-ink-muted">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-contact-royal" aria-hidden="true" />
            <span>{data.disclaimer}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function CeilingGalleryFeature({ data }) {
  const [selectedId, setSelectedId] = useState(data.concepts[0]?.id);
  const selected = data.concepts.find((c) => c.id === selectedId) || data.concepts[0];

  return (
    <div className="space-y-6">
      <div role="tablist" aria-label="Ceiling design concepts" className="flex flex-wrap gap-2">
        {data.concepts.map((concept) => {
          const isSelected = concept.id === selected.id;
          return (
            <button
              key={concept.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(concept.id)}
              className={cn(
                'border px-4 py-2.5 font-manrope text-xs font-semibold uppercase tracking-wider transition-colors',
                isSelected
                  ? 'border-contact-royal bg-contact-royal text-white'
                  : 'border-grid-line bg-surface text-contact-charcoal hover:border-contact-royal'
              )}
            >
              {concept.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-8 border border-grid-line bg-surface p-6 lg:grid-cols-12">
        <div className="aspect-[16/10] w-full overflow-hidden border border-grid-line lg:col-span-6">
          <Picture
            srcBase={selected.imageBase}
            alt={selected.alt}
            width={1000}
            height={625}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center lg:col-span-6">
          <span className="font-mono text-[10px] uppercase tracking-widest text-contact-royal">
            Selected Ceiling Architecture
          </span>
          <h3 className="mt-2 font-editorial text-3xl font-semibold text-contact-charcoal">
            {selected.label}
          </h3>
          <p className="mt-3 font-manrope text-sm leading-relaxed text-ink-secondary">
            {selected.summary}
          </p>
          <div className="mt-5 border-t border-grid-line pt-4">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Recommended Environments
            </span>
            <p className="mt-1 font-manrope text-sm font-medium text-contact-charcoal">
              {selected.suitableFor}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InteriorExteriorSwitchFeature({ data }) {
  const [mode, setMode] = useState('interior');
  const current = mode === 'exterior' ? data.exterior : data.interior;

  return (
    <div className="space-y-6">
      <div className="inline-flex border border-grid-line bg-surface p-1">
        <button
          type="button"
          onClick={() => setMode('interior')}
          className={cn(
            'px-5 py-2.5 font-manrope text-xs font-semibold uppercase tracking-wider transition-colors',
            mode === 'interior'
              ? 'bg-contact-royal text-white'
              : 'text-ink-secondary hover:text-contact-royal'
          )}
        >
          {data.interior.label}
        </button>
        <button
          type="button"
          onClick={() => setMode('exterior')}
          className={cn(
            'px-5 py-2.5 font-manrope text-xs font-semibold uppercase tracking-wider transition-colors',
            mode === 'exterior'
              ? 'bg-contact-royal text-white'
              : 'text-ink-secondary hover:text-contact-royal'
          )}
        >
          {data.exterior.label}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 border border-grid-line bg-surface p-6 lg:grid-cols-12">
        <div className="aspect-[16/10] w-full overflow-hidden border border-grid-line lg:col-span-6">
          <Picture
            srcBase={current.imageBase}
            alt={current.alt}
            width={1000}
            height={625}
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center lg:col-span-6">
          <h3 className="font-editorial text-2xl font-semibold text-contact-charcoal sm:text-3xl">
            {current.headline}
          </h3>
          <p className="mt-3 font-manrope text-sm leading-relaxed text-ink-secondary">
            {current.description}
          </p>
          <ul className="mt-5 space-y-2.5">
            {current.points.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-contact-royal" aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function TechnicalTabFeature({ items, activeId, onSelect, serviceSlug, disclaimer, renderFields }) {
  return (
    <div className="space-y-4">
      <TabExplorer
        items={items}
        activeId={activeId}
        onSelect={onSelect}
        dark
        renderPanel={(item) => (
          <div>
            {renderFields(item)}
            {item.enquiryContext && serviceSlug && (
              <Link
                to={`/contact?service=${encodeURIComponent(serviceSlug)}&topic=${encodeURIComponent(item.enquiryContext)}`}
                className="mt-6 inline-flex items-center gap-2 bg-white px-5 py-2.5 font-manrope text-xs font-bold uppercase tracking-wider text-contact-plum transition-colors hover:bg-contact-lilac"
              >
                <span>Request Service for {item.enquiryContext}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      />
      {disclaimer && (
        <p className="flex items-start gap-2 font-manrope text-xs text-contact-lilac/80">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-contact-lilac" aria-hidden="true" />
          <span>{disclaimer}</span>
        </p>
      )}
    </div>
  );
}

function AcComparisonFeature({ data }) {
  const [selected, setSelected] = useState('both');
  const showMaintenance = selected === 'both' || selected === 'maintenance';
  const showCleaning = selected === 'both' || selected === 'cleaning';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'both', label: 'Side-by-Side Comparison' },
          { id: 'maintenance', label: 'Maintenance Focus' },
          { id: 'cleaning', label: 'Dust Cleaning Focus' },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setSelected(btn.id)}
            className={cn(
              'border px-4 py-2 font-manrope text-xs font-semibold uppercase tracking-wider transition-colors',
              selected === btn.id
                ? 'border-white bg-white text-contact-plum'
                : 'border-white/20 bg-white/5 text-contact-lilac hover:border-white/40'
            )}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {showMaintenance && (
          <div className="border border-white/15 bg-white/5 p-6">
            <span className="font-mono text-[10px] uppercase tracking-widest text-contact-lilac">
              {data.maintenance.focus}
            </span>
            <h3 className="mt-2 font-editorial text-2xl font-semibold text-white">
              {data.maintenance.title}
            </h3>
            <p className="mt-2 font-manrope text-sm text-contact-lilac/85">
              {data.maintenance.summary}
            </p>
            <ul className="mt-4 space-y-2">
              {data.maintenance.points.map((p, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-white/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-contact-lilac" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {showCleaning && (
          <div className="border border-contact-lilac/40 bg-contact-royal/30 p-6">
            <span className="font-mono text-[10px] uppercase tracking-widest text-contact-lilac">
              {data.cleaning.focus}
            </span>
            <h3 className="mt-2 font-editorial text-2xl font-semibold text-white">
              {data.cleaning.title}
            </h3>
            <p className="mt-2 font-manrope text-sm text-contact-lilac/85">
              {data.cleaning.summary}
            </p>
            <ul className="mt-4 space-y-2">
              {data.cleaning.points.map((p, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-white/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-contact-lilac" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function WaterproofCrossSectionFeature({ data }) {
  const [selectedId, setSelectedId] = useState(data.layers[0]?.id);
  const activeLayer = data.layers.find((l) => l.id === selectedId) || data.layers[0];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-6">
          <span className="font-mono text-[10px] uppercase tracking-widest text-contact-lilac">
            Click Any Layer To Inspect Conceptual System Stack
          </span>
          {data.layers.map((layer) => {
            const isSelected = layer.id === activeLayer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedId(layer.id)}
                className={cn(
                  'flex w-full items-center justify-between border px-4 py-4 text-left transition-all',
                  isSelected
                    ? 'border-white bg-white/15 ring-1 ring-white'
                    : 'border-white/20 bg-white/5 hover:border-white/40'
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-5 w-5 shrink-0 border border-white/30"
                    style={{ backgroundColor: layer.color }}
                    aria-hidden="true"
                  />
                  <span className="font-manrope text-sm font-semibold text-white">
                    {layer.label}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-contact-lilac" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-center border border-white/20 bg-white/10 p-6 lg:col-span-6 lg:p-8">
          <span className="font-mono text-[10px] uppercase tracking-widest text-contact-lilac">
            Layer Function
          </span>
          <h3 className="mt-2 font-editorial text-2xl font-semibold text-white">
            {activeLayer.label}
          </h3>
          <p className="mt-3 font-manrope text-sm leading-relaxed text-contact-lilac/90">
            {activeLayer.purpose}
          </p>
        </div>
      </div>

      {data.disclaimer && (
        <p className="flex items-start gap-2 font-manrope text-xs text-contact-lilac/80">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-contact-lilac" aria-hidden="true" />
          <span>{data.disclaimer}</span>
        </p>
      )}
    </div>
  );
}

function RoofingDiagramFeature({ data }) {
  const [selectedId, setSelectedId] = useState(data.components[0]?.id);
  const active = data.components.find((c) => c.id === selectedId) || data.components[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="aspect-[16/10] w-full overflow-hidden border border-white/20 lg:col-span-5">
          <Picture
            srcBase={data.imageBase}
            alt={data.alt}
            width={900}
            height={560}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {data.components.map((comp) => {
              const isSelected = comp.id === active.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedId(comp.id)}
                  className={cn(
                    'border px-4 py-3 text-left transition-colors',
                    isSelected
                      ? 'border-white bg-white text-contact-plum'
                      : 'border-white/20 bg-white/5 text-white hover:border-white/40'
                  )}
                >
                  <span className="block font-manrope text-xs font-bold">
                    {comp.label}
                  </span>
                  <span
                    className={cn(
                      'mt-0.5 block font-mono text-[10px] uppercase',
                      isSelected ? 'text-contact-royal' : 'text-contact-lilac/80'
                    )}
                  >
                    {comp.role}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border border-white/20 bg-white/10 p-6">
            <h3 className="font-editorial text-2xl font-semibold text-white">
              {active.label}
            </h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-contact-lilac">
              {active.role}
            </p>
            <p className="mt-3 font-manrope text-sm leading-relaxed text-white/90">
              {active.detail}
            </p>
          </div>
        </div>
      </div>

      {data.disclaimer && (
        <p className="flex items-start gap-2 font-manrope text-xs text-contact-lilac/80">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-contact-lilac" aria-hidden="true" />
          <span>{data.disclaimer}</span>
        </p>
      )}
    </div>
  );
}

export function ServiceInteractiveFeature({ service, dark = false }) {
  const data = service.interactiveData;
  const type = service.interactiveType;

  // Generic local tab selection state for tabbed features
  const firstTabItem =
    data.details?.[0]?.id ||
    data.workspaces?.[0]?.id ||
    data.zones?.[0]?.id ||
    data.areas?.[0]?.id ||
    data.issues?.[0]?.id ||
    data.options?.[0]?.id ||
    data.scenarios?.[0]?.id ||
    data.materials?.[0]?.id ||
    '';
  const [tabId, setTabId] = useState(firstTabItem);

  const renderInteractiveContent = () => {
    switch (type) {
      case 'room-explorer':
        return <RoomExplorerFeature data={data} />;
      case 'kitchen-hotspots':
        return <KitchenHotspotsFeature data={data} />;
      case 'bathroom-explorer':
        return <ImagePlusTabsFeature data={data} items={data.details} itemSummaryKey="summary" itemPointsKey="points" />;
      case 'office-workspaces':
        return <ImagePlusTabsFeature data={data} items={data.workspaces} itemSummaryKey="focus" itemPointsKey="considerations" />;
      case 'villa-zones':
        return <ImagePlusTabsFeature data={data} items={data.zones} itemSummaryKey="summary" itemPointsKey="scope" />;
      case 'shop-zones':
        return <ImagePlusTabsFeature data={data} items={data.zones} itemSummaryKey="summary" itemPointsKey="details" />;
      case 'paint-visualizer':
        return <PaintVisualizerFeature data={data} />;
      case 'ceiling-gallery':
        return <CeilingGalleryFeature data={data} />;
      case 'interior-exterior-switch':
        return <InteriorExteriorSwitchFeature data={data} />;
      case 'flooring-gallery':
        return (
          <ImagePlusTabsFeature
            data={data}
            items={data.materials.map((m) => ({
              ...m,
              summary: `${m.finish} — ${m.character}`,
              points: [`Recommended for: ${m.bestFor}`],
            }))}
            itemSummaryKey="summary"
            itemPointsKey="points"
          />
        );
      case 'electrical-diagram':
        return (
          <TechnicalTabFeature
            items={data.areas}
            activeId={tabId}
            onSelect={setTabId}
            disclaimer={data.disclaimer}
            renderFields={(area) => (
              <div className="space-y-3">
                <h3 className="font-editorial text-2xl font-semibold text-white">{area.label}</h3>
                <p className="font-manrope text-sm text-contact-lilac/90">
                  <strong className="text-white">Common Signs:</strong> {area.symptoms}
                </p>
                <p className="font-manrope text-sm leading-relaxed text-white/90">
                  <strong className="text-contact-lilac">Technician Scope:</strong> {area.serviceAction}
                </p>
              </div>
            )}
          />
        );
      case 'plumbing-selector':
        return (
          <TechnicalTabFeature
            items={data.issues}
            activeId={tabId}
            onSelect={setTabId}
            serviceSlug={service.slug}
            renderFields={(issue) => (
              <div className="space-y-3">
                <h3 className="font-editorial text-2xl font-semibold text-white">{issue.label}</h3>
                <p className="font-manrope text-sm leading-relaxed text-white/90">{issue.detail}</p>
              </div>
            )}
          />
        );
      case 'ac-selector':
        return (
          <TechnicalTabFeature
            items={data.options}
            activeId={tabId}
            onSelect={setTabId}
            renderFields={(opt) => (
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-white">{opt.label}</h3>
                <p className="mt-2 font-manrope text-sm text-contact-lilac">{opt.summary}</p>
                <ul className="mt-4 space-y-2">
                  {opt.includes.map((line, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-white/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-contact-lilac" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          />
        );
      case 'pool-explorer':
        return (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="aspect-[16/10] w-full overflow-hidden border border-white/15 lg:col-span-5">
              <Picture
                srcBase={data.imageBase}
                alt={data.alt}
                width={900}
                height={560}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <TechnicalTabFeature
                items={data.zones}
                activeId={tabId}
                onSelect={setTabId}
                renderFields={(zone) => (
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-white">{zone.label}</h3>
                    <p className="mt-2 font-manrope text-sm leading-relaxed text-white/90">{zone.detail}</p>
                  </div>
                )}
              />
            </div>
          </div>
        );
      case 'water-heater-selector':
        return (
          <TechnicalTabFeature
            items={data.scenarios}
            activeId={tabId}
            onSelect={setTabId}
            disclaimer={data.disclaimer}
            renderFields={(scen) => (
              <div className="space-y-3">
                <h3 className="font-editorial text-2xl font-semibold text-white">{scen.label}</h3>
                <p className="font-manrope text-sm text-contact-lilac">{scen.summary}</p>
                <p className="font-manrope text-sm leading-relaxed text-white/90">{scen.details}</p>
              </div>
            )}
          />
        );
      case 'ac-comparison':
        return <AcComparisonFeature data={data} />;
      case 'waterproof-cross-section':
        return <WaterproofCrossSectionFeature data={data} />;
      case 'roofing-diagram':
        return <RoofingDiagramFeature data={data} />;
      default:
        return null;
    }
  };

  return (
    <section
      aria-labelledby="service-interactive-heading"
      className={cn(
        'border-b py-8 md:py-10 lg:py-12',
        dark ? 'border-white/10 bg-contact-charcoal text-white' : 'border-grid-line bg-contact-ivory text-contact-charcoal'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="mb-5 max-w-3xl md:mb-6">
          <span
            className={cn(
              'font-mono text-[11px] font-semibold uppercase tracking-[0.2em]',
              dark ? 'text-contact-lilac' : 'text-contact-royal'
            )}
          >
            02 · Interactive Technical Guide
          </span>
          <h2
            id="service-interactive-heading"
            className="mt-2 font-editorial text-3xl font-semibold sm:text-4xl"
          >
            {data.heading}
          </h2>
          <p
            className={cn(
              'mt-2 font-manrope text-sm leading-relaxed sm:text-base',
              dark ? 'text-contact-lilac/85' : 'text-ink-secondary'
            )}
          >
            {data.subtitle}
          </p>
        </SectionReveal>

        {renderInteractiveContent()}
      </div>
    </section>
  );
}

import { CtaBanner } from '../components/CtaBanner';
import { PageRoute } from '../components/Header';
import { ResilientImage } from '../components/ResilientImage';
import { SpecDetail } from '../components/SpecModal';
import {
  CARBON_TRACKING_TILES,
  HERO_IMAGES,
  LCA_STAGES,
  MATERIAL_LEVERS,
} from '../data/nexleanData';

interface SustainabilityPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenInquiry: (defaultVertical?: string) => void;
  onOpenSpec: (spec: SpecDetail) => void;
  onOpenEstimator: () => void;
}

export function SustainabilityPage({
  onNavigate,
  onOpenInquiry,
  onOpenSpec,
  onOpenEstimator,
}: SustainabilityPageProps) {
  return (
    <>
      {/* 2. Sustainability Hero Section */}
      <section className="blueprint-grid border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center self-start px-3 py-1.5 rounded-sm bg-light-surface-container-lowest border border-light-secondary">
                <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                  Low-Carbon Infrastructure
                </span>
              </div>

              <h1 className="font-display text-display-lg text-light-primary text-balance">
                Low-carbon concrete and measurable embodied-carbon performance
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Combining alternative binder formulations, parametric material reduction, and structured life-cycle assessment to lower the environmental impact of 3D-printed infrastructure.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('sustainability', 'lca')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-opacity duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore LCA Framework</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_downward
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('sustainability', 'tracking')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface-container-lowest text-light-primary border border-light-outline font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Carbon Tracking</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3">
                <div className="relative rounded overflow-hidden border border-light-outline-variant h-80 lg:h-96">
                  <ResilientImage
                    src={HERO_IMAGES.sustainability}
                    alt="3D-printed low-carbon concrete sample beside supplementary cementitious binder materials"
                    fallbackLabel="Low-Carbon Concrete Formulation"
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between gap-4">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    LOW-CARBON MIX FORMULATION
                  </span>
                  <span className="font-label text-label-sm text-light-secondary">ALTERNATIVE BINDERS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Low-Carbon Concrete & Material Strategy */}
      <section id="materials" className="bg-light-surface py-16 lg:py-20 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                Material Decarbonisation
              </span>
              <h2 className="font-headline text-display-md text-light-primary text-balance">
                Three levers for lower-carbon concrete structures
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
              Addressing embodied emissions at the binder, geometry, and fabrication stages simultaneously.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {MATERIAL_LEVERS.map((lever) => (
              <article
                key={lever.id}
                className="h-full flex flex-col justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 gap-6 hover:border-light-outline transition-colors duration-150"
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded bg-light-surface-container-low border border-light-secondary flex items-center justify-center text-light-secondary">
                      <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                        {lever.icon}
                      </span>
                    </div>
                    <span className="font-label text-label-sm text-light-secondary tabular-nums">{lever.number}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-headline text-title-lg text-light-on-surface">{lever.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {lever.description}
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3">
                  <span className="font-label text-label-sm text-light-secondary">{lever.tags}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenSpec({
                        eyebrow: `Decarbonisation Lever ${lever.number}`,
                        title: lever.title,
                        summary: lever.mechanism,
                        metrics: [{ label: 'Measured Impact Range', value: lever.impactRange }],
                        actionLabel: 'Open Carbon Estimator',
                        onAction: onOpenEstimator,
                      })
                    }
                    className="font-label text-label-sm text-light-primary hover:text-light-secondary transition-colors shrink-0 cursor-pointer"
                  >
                    Details →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Life-Cycle Assessment (LCA) Framework */}
      <section id="lca" className="bg-light-surface-container-low py-16 lg:py-20 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col gap-3 max-w-2xl mb-12">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Life-Cycle Assessment
            </span>
            <h2 className="font-headline text-display-md text-light-primary text-balance">
              Full-boundary LCA across every project stage
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {LCA_STAGES.map((stage) => (
              <button
                key={stage.id}
                type="button"
                onClick={() =>
                  onOpenSpec({
                    eyebrow: `${stage.modules} · EN 15978 Boundary`,
                    title: stage.title,
                    summary: stage.description,
                    bullets: stage.measuredParameters,
                    footerNote: `Verification Protocol: ${stage.verificationMethod}`,
                    actionLabel: 'Request LCA Methodology',
                    onAction: () => onOpenInquiry('Low-Carbon Materials & LCA'),
                  })
                }
                className="h-full text-left flex flex-col justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 gap-4 hover:border-light-secondary transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
              >
                <div className="flex flex-col gap-3">
                  <span className="font-label text-label-sm text-light-secondary uppercase">{stage.modules}</span>
                  <h3 className="font-headline text-title-lg text-light-on-surface">{stage.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {stage.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-light-outline-variant w-full flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-light-on-surface-variant">{stage.boundaryLabel}</span>
                  <span className="font-label text-label-sm text-light-secondary">Scope →</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Embodied-Carbon Tracking */}
      <section id="tracking" className="bg-light-surface py-16 lg:py-20 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                Embodied-Carbon Tracking
              </span>
              <h2 className="font-headline text-display-md text-light-primary text-balance">
                Measured kgCO2e from mix batch to site handover
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Every printed component is logged against its BIM volume, batch mix formulation, and Lean production plan so embodied carbon is verified rather than estimated.
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant bg-light-surface-container-lowest border border-light-outline-variant rounded px-4 py-3 text-pretty">
                Eliminating rework and over-ordering through the Last Planner System directly prevents wasted concrete batches and avoidable emissions.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    calculate
                  </span>
                  <span>Open Embodied-Carbon Estimator</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              {CARBON_TRACKING_TILES.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() =>
                    onOpenSpec({
                      eyebrow: `Carbon Telemetry · ${tile.unit}`,
                      title: tile.title,
                      summary: tile.description,
                      footerNote: `Data Source: ${tile.telemetrySource}`,
                      actionLabel: 'Open Estimator',
                      onAction: onOpenEstimator,
                    })
                  }
                  className="h-full text-left flex flex-col justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 gap-4 hover:border-light-secondary transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">
                      {tile.icon}
                    </span>
                    <span className="font-label text-label-sm text-light-secondary">{tile.unit}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-title-lg text-light-on-surface">{tile.title}</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">{tile.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Call-to-Action Banner */}
      <CtaBanner onOpenInquiry={() => onOpenInquiry('Low-Carbon Materials & LCA')} />
    </>
  );
}

import { useState } from 'react';
import { CtaBanner } from '../components/CtaBanner';
import { PageRoute } from '../components/Header';
import { ResilientImage } from '../components/ResilientImage';
import { SpecDetail } from '../components/SpecModal';
import {
  CORE_VERTICALS,
  EXECUTIVE_TEAM,
  HERO_IMAGES,
  PERFORMANCE_INDICATORS,
  PROJECT_APPLICATIONS,
  WORKFLOW_STAGES,
} from '../data/nexleanData';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenInquiry: (defaultVertical?: string) => void;
  onOpenSpec: (spec: SpecDetail) => void;
}

export function HomePage({ onNavigate, onOpenInquiry, onOpenSpec }: HomePageProps) {
  const [selectedStageIndex, setSelectedStageIndex] = useState<number | null>(null);

  const selectedStage = selectedStageIndex !== null ? WORKFLOW_STAGES[selectedStageIndex] : null;

  return (
    <>
      {/* 2. Hero Section */}
      <section id="about" className="blueprint-grid border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center self-start px-3 py-1.5 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                  NexLean Infrastructure Private Limited
                </span>
              </div>

              <h1 className="font-display text-display-lg text-light-primary text-balance">
                DESIGN DIGITALLY | BUILD ADDITIVELY | DELIVER LEANER
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Integrating 3D printing, digital engineering and Lean Construction to deliver infrastructure that uses resources efficiently, minimises waste and reduces environmental impact.
              </p>

              <p className="font-body text-body-sm text-light-on-surface-variant max-w-prose bg-light-surface-container-lowest/90 border border-light-outline-variant rounded px-4 py-3 text-pretty">
                <strong className="font-title text-light-on-surface">Vision:</strong> To transform infrastructure delivery through intelligent design, advanced manufacturing and sustainable construction.
              </p>

              {/* Hero Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'services')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface-container-lowest text-light-primary border border-light-outline font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Our Services</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenInquiry()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-opacity duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Contact Us</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>

            {/* Hero Visual Frame */}
            <div className="lg:col-span-5">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3">
                <div className="relative rounded overflow-hidden border border-light-outline-variant h-80 lg:h-96">
                  <ResilientImage
                    src={HERO_IMAGES.homepage}
                    alt="Robotic arm performing precision 3D concrete printing in an engineering facility"
                    fallbackLabel="Robotic 3D Concrete Printing"
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between gap-4">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    ROBOTIC 3D CONCRETE PRINTING
                  </span>
                  <span className="font-label text-label-sm text-light-secondary">PARAMETRIC EXTRUSION</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Core Verticals */}
      <section id="services" className="bg-light-surface py-16 lg:py-20 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                Core Verticals
              </span>
              <h2 className="font-headline text-display-md text-light-primary text-balance">
                Integrated engineering, additive fabrication, and low-carbon delivery
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
              Three specialised disciplines aligned to eliminate material waste and streamline infrastructure execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {CORE_VERTICALS.map((vertical) => (
              <article
                key={vertical.id}
                className="h-full flex flex-col justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 gap-6 hover:border-light-outline transition-colors duration-150"
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-11 h-11 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center ${
                        vertical.accentGreen ? 'text-light-secondary' : 'text-light-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                        {vertical.icon}
                      </span>
                    </div>
                    <span
                      className={`font-label text-label-sm tabular-nums ${
                        vertical.accentGreen ? 'text-light-secondary' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {vertical.number}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-headline text-title-lg text-light-on-surface">{vertical.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {vertical.description}
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3">
                  <span
                    className={`font-label text-label-sm ${
                      vertical.accentGreen ? 'text-light-secondary' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {vertical.tags}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenSpec({
                        eyebrow: `Vertical ${vertical.number}`,
                        title: vertical.title,
                        summary: vertical.description,
                        bullets: vertical.deliverables,
                        footerNote: `Reference Standard: ${vertical.standards}`,
                        actionLabel: vertical.targetPage ? 'View Sustainability Page' : 'Inquire About Vertical',
                        onAction: () =>
                          vertical.targetPage
                            ? onNavigate('sustainability', 'top')
                            : onOpenInquiry(vertical.title),
                      })
                    }
                    className="font-label text-label-sm text-light-primary hover:text-light-secondary transition-colors shrink-0 cursor-pointer"
                  >
                    Specs →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Project Applications Grid */}
      <section id="projects" className="bg-light-surface-container-low py-16 lg:py-20 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col gap-3 max-w-2xl mb-12">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Project Applications
            </span>
            <h2 className="font-headline text-display-md text-light-primary text-balance">
              Engineered components for civic and civil infrastructure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PROJECT_APPLICATIONS.map((app) => (
              <article
                key={app.id}
                className="h-full flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden hover:border-light-outline transition-colors duration-150"
              >
                <div className="h-56 w-full overflow-hidden border-b border-light-outline-variant bg-light-surface-variant">
                  <ResilientImage src={app.image} alt={app.imageAlt} fallbackLabel={app.title} />
                </div>
                <div className="p-6 flex flex-col gap-2 flex-1">
                  <span className="font-label text-label-sm text-light-secondary uppercase">{app.kicker}</span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">{app.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {app.description}
                  </p>
                  <div className="pt-4 mt-auto flex items-center justify-between border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenSpec({
                          eyebrow: app.kicker,
                          title: app.title,
                          summary: app.engineeringNote,
                          metrics: app.specs,
                          actionLabel: 'Request Component Pilot',
                          onAction: () => onOpenInquiry('Urban & Hydraulic Infrastructure Pilot'),
                        })
                      }
                      className="font-label text-label-md text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
                    >
                      View Engineering Specs →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. "How We Work" Horizontal 6-Step Process Timeline */}
      <section id="technology" className="bg-light-surface py-16 lg:py-20 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                How We Work
              </span>
              <h2 className="font-headline text-display-md text-light-primary text-balance">
                Six-stage digital-to-additive delivery workflow
              </h2>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Select any stage to inspect verification gates and deliverables.
            </p>
          </div>

          <div className="relative">
            {/* Horizontal Connector Line (Desktop) */}
            <div
              className="hidden lg:block absolute top-5 left-6 right-6 h-px bg-light-outline-variant"
              aria-hidden="true"
            />

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 relative">
              {WORKFLOW_STAGES.map((stage, index) => {
                const isSelected = selectedStageIndex === index;
                const badgeStyle =
                  stage.accent === 'primary'
                    ? 'bg-light-primary text-light-on-primary border-4 border-light-surface'
                    : stage.accent === 'secondary'
                    ? 'bg-light-secondary text-light-on-secondary border-4 border-light-surface'
                    : isSelected
                    ? 'bg-light-primary text-light-on-primary border border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-primary border border-light-outline';

                return (
                  <li
                    key={stage.step}
                    className="flex flex-col gap-4 bg-light-surface-container-lowest lg:bg-transparent border lg:border-0 border-light-outline-variant rounded-md p-5 lg:p-0"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedStageIndex(isSelected ? null : index)}
                      aria-expanded={isSelected}
                      className="text-left flex flex-col gap-4 group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded"
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-label text-label-sm relative z-10 tabular-nums transition-colors ${badgeStyle}`}
                      >
                        {stage.step}
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <h3 className="font-headline text-label-lg text-light-on-surface group-hover:text-light-secondary transition-colors">
                          {stage.title}
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                          {stage.description}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>

            {selectedStage && (
              <div className="mt-8 p-6 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-light-outline-variant">
                  <div>
                    <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                      Stage {selectedStage.step} Gate Protocol
                    </span>
                    <h3 className="font-headline text-title-lg text-light-primary mt-0.5">
                      {selectedStage.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedStageIndex(null)}
                    className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    Close
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                  <div>
                    <span className="font-label text-label-sm text-light-on-surface-variant uppercase">Inputs</span>
                    <p className="font-body text-body-sm text-light-on-surface mt-1">{selectedStage.inputs}</p>
                  </div>
                  <div>
                    <span className="font-label text-label-sm text-light-secondary uppercase">
                      Verification Gate
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface mt-1">{selectedStage.gate}</p>
                  </div>
                  <div>
                    <span className="font-label text-label-sm text-light-on-surface-variant uppercase">Output</span>
                    <p className="font-body text-body-sm text-light-on-surface mt-1">{selectedStage.output}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. Performance Indicators Strip */}
      <section id="sustainability" className="bg-light-surface-container-low py-16 lg:py-20 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                Accountability Framework
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary">Performance Indicators</h2>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-md text-pretty">
                Project delivery is tracked across six core material, carbon, production, and commercial benchmarks.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('sustainability', 'top')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-surface-container-lowest border border-light-outline text-light-primary font-label text-label-md hover:border-light-secondary hover:text-light-secondary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Sustainability &amp; LCA</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-stretch">
            {PERFORMANCE_INDICATORS.map((kpi) => (
              <button
                key={kpi.id}
                type="button"
                onClick={() =>
                  onOpenSpec({
                    eyebrow: `${kpi.code} · Accountability Framework`,
                    title: kpi.title,
                    summary: kpi.description,
                    metrics: [
                      { label: 'Unit', value: kpi.unit },
                      { label: 'Target Benchmark', value: kpi.benchmark },
                      { label: 'Calculation', value: kpi.formula },
                    ],
                    actionLabel: kpi.id === 'carbon-performance' ? 'Open Sustainability LCA' : 'Discuss KPI Targets',
                    onAction: () =>
                      kpi.id === 'carbon-performance'
                        ? onNavigate('sustainability', 'top')
                        : onOpenInquiry('Lean Construction & Delivery'),
                  })
                }
                className="h-full text-left flex flex-col justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 gap-4 hover:border-light-outline transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`material-symbols-outlined text-headline-sm ${
                      kpi.accentGreen ? 'text-light-secondary' : 'text-light-primary'
                    }`}
                    aria-hidden="true"
                  >
                    {kpi.icon}
                  </span>
                  <span
                    className={`font-label text-label-sm tabular-nums ${
                      kpi.accentGreen ? 'text-light-secondary' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {kpi.code}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-label-lg text-light-on-surface">{kpi.title}</h3>
                  <span
                    className={`font-label text-label-sm ${
                      kpi.accentGreen ? 'text-light-secondary' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {kpi.unit}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Leadership Team Section */}
      <section id="team" className="bg-light-surface py-16 lg:py-20 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col gap-3 max-w-2xl mb-12">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">Leadership</span>
            <h2 className="font-headline text-display-md text-light-primary text-balance">Executive team</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {EXECUTIVE_TEAM.map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() =>
                  onOpenSpec({
                    eyebrow: member.role,
                    title: member.name,
                    summary: member.bio,
                    bullets: [`Primary Portfolio: ${member.focus}`],
                    actionLabel: 'Contact Leadership Team',
                    onAction: () => onOpenInquiry('General Partnership'),
                  })
                }
                className="h-full text-left flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden hover:border-light-outline transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <div className="h-44 w-full bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-center p-4">
                  {member.photo ? (
                    <div className="w-28 h-28 rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shrink-0">
                      <ResilientImage
                        src={member.photo}
                        alt={`${member.name} — ${member.role}`}
                        fallbackLabel={member.initials}
                        className={`w-full h-full block ${member.photoClass ?? 'object-cover object-top'}`}
                      />
                    </div>
                  ) : (
                    <div className="w-28 h-28 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest flex flex-col items-center justify-center gap-1.5 text-light-on-surface-variant shrink-0">
                      <span className="material-symbols-outlined text-display-md" aria-hidden="true">
                        person
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">{member.initials}</span>
                    </div>
                  )}
                </div>
                <div className="p-5 flex flex-col gap-2 flex-1 w-full">
                  <div>
                    <h3 className="font-headline text-title-lg text-light-on-surface">{member.name}</h3>
                    <p className="font-label text-label-md text-light-secondary mt-0.5">{member.role}</p>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant pt-2 border-t border-light-outline-variant mt-auto">
                    {member.focus}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Call-to-Action Banner */}
      <CtaBanner onOpenInquiry={() => onOpenInquiry()} />
    </>
  );
}

import { useEffect, useState } from 'react';

interface CarbonEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestMixSheet: () => void;
}

const BINDER_OPTIONS = [
  { id: 'cem1', label: 'Baseline CEM I (Cast Reference)', factor: 345 },
  { id: 'scm35', label: 'NexLean SCM-35 (35% GGBS / Fly Ash)', factor: 238 },
  { id: 'lc3', label: 'NexLean LC3-45 (Calcined Clay & Limestone)', factor: 192 },
];

export function CarbonEstimatorModal({ isOpen, onClose, onRequestMixSheet }: CarbonEstimatorModalProps) {
  const [solidVolume, setSolidVolume] = useState(12);
  const [voidRatio, setVoidRatio] = useState(32);
  const [selectedBinderId, setSelectedBinderId] = useState('lc3');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const binder = BINDER_OPTIONS.find((b) => b.id === selectedBinderId) ?? BINDER_OPTIONS[2];
  const baselineCarbon = solidVolume * 345 + solidVolume * 18; // Includes conventional formwork allowance
  const printedVolume = solidVolume * (1 - voidRatio / 100);
  const printedCarbon = printedVolume * binder.factor;
  const savedKg = Math.max(0, baselineCarbon - printedCarbon);
  const reductionPct = baselineCarbon > 0 ? (savedKg / baselineCarbon) * 100 : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-primary/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="estimator-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-4">
          <div>
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Modules A1–A5 Preliminary Estimator
            </span>
            <h2 id="estimator-modal-title" className="font-headline text-headline-sm text-light-primary mt-0.5">
              Embodied-Carbon &amp; Material Estimator
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close carbon estimator"
            className="w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 flex flex-col gap-6">
          {/* Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label htmlFor="est-volume" className="font-label text-label-md text-light-on-surface">
                  Conventional Cast Volume
                </label>
                <span className="font-mono text-body-sm text-light-primary tabular-nums">{solidVolume} m³</span>
              </div>
              <input
                id="est-volume"
                type="range"
                min={2}
                max={60}
                step={1}
                value={solidVolume}
                onChange={(e) => setSolidVolume(Number(e.target.value))}
                className="accent-light-secondary cursor-pointer"
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label htmlFor="est-void" className="font-label text-label-md text-light-on-surface">
                  Hollow-Core Void Ratio
                </label>
                <span className="font-mono text-body-sm text-light-primary tabular-nums">{voidRatio}%</span>
              </div>
              <input
                id="est-void"
                type="range"
                min={0}
                max={45}
                step={1}
                value={voidRatio}
                onChange={(e) => setVoidRatio(Number(e.target.value))}
                className="accent-light-secondary cursor-pointer"
              />
            </div>
          </div>

          {/* Binder selector */}
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-on-surface">Binder Formulation</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {BINDER_OPTIONS.map((option) => {
                const active = option.id === selectedBinderId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedBinderId(option.id)}
                    className={`p-3 rounded border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-light-secondary bg-light-surface-container-low text-light-primary'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-outline'
                    }`}
                  >
                    <div className="font-label text-label-md text-light-on-surface">{option.label}</div>
                    <div className="font-mono text-label-sm text-light-secondary mt-1 tabular-nums">
                      {option.factor} kgCO2e/m³
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Output Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-light-outline-variant">
            <div className="p-4 rounded bg-light-surface-container-low border border-light-outline-variant">
              <span className="font-label text-label-sm text-light-on-surface-variant">Placed Print Volume</span>
              <div className="font-mono text-headline-md text-light-primary mt-1 tabular-nums">
                {printedVolume.toFixed(1)} m³
              </div>
            </div>
            <div className="p-4 rounded bg-light-surface-container-low border border-light-outline-variant">
              <span className="font-label text-label-sm text-light-on-surface-variant">Estimated Footprint</span>
              <div className="font-mono text-headline-md text-light-primary mt-1 tabular-nums">
                {Math.round(printedCarbon).toLocaleString()} kgCO2e
              </div>
            </div>
            <div className="p-4 rounded bg-light-surface-container-low border border-light-secondary">
              <span className="font-label text-label-sm text-light-secondary">Carbon Reduction</span>
              <div className="font-mono text-headline-md text-light-secondary mt-1 tabular-nums">
                -{reductionPct.toFixed(0)}% ({Math.round(savedKg).toLocaleString()} kg)
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="font-body text-label-sm text-light-on-surface-variant">
              Indicative planning estimate; verified batch EPDs issued per print run.
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded border border-light-outline text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestMixSheet();
                }}
                className="px-5 py-2 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
              >
                Request EPD &amp; Mix Brief
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

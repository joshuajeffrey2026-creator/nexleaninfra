import { useEffect } from 'react';

export interface SpecDetail {
  eyebrow: string;
  title: string;
  summary: string;
  metrics?: { label: string; value: string }[];
  bullets?: string[];
  footerNote?: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface SpecModalProps {
  detail: SpecDetail | null;
  onClose: () => void;
}

export function SpecModal({ detail, onClose }: SpecModalProps) {
  useEffect(() => {
    if (!detail) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [detail, onClose]);

  if (!detail) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-primary/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-light-outline-variant bg-light-surface-container-low flex items-start justify-between gap-4">
          <div>
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              {detail.eyebrow}
            </span>
            <h2 id="spec-modal-title" className="font-headline text-headline-sm text-light-primary mt-0.5">
              {detail.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specification dialog"
            className="w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{detail.summary}</p>

          {detail.metrics && detail.metrics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {detail.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3.5 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1"
                >
                  <span className="font-label text-label-sm text-light-on-surface-variant">{m.label}</span>
                  <span className="font-label text-label-lg text-light-primary tabular-nums">{m.value}</span>
                </div>
              ))}
            </div>
          )}

          {detail.bullets && detail.bullets.length > 0 && (
            <ul className="flex flex-col gap-2.5 border-t border-light-outline-variant pt-4">
              {detail.bullets.map((b) => (
                <li key={b} className="font-body text-body-sm text-light-on-surface flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-title-md text-light-secondary shrink-0 mt-0.5" aria-hidden="true">
                    check
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          {detail.footerNote && (
            <p className="font-label text-label-sm text-light-on-surface-variant border-t border-light-outline-variant pt-3">
              {detail.footerNote}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border border-light-outline text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              Close
            </button>
            {detail.actionLabel && detail.onAction && (
              <button
                type="button"
                onClick={() => {
                  const fn = detail.onAction;
                  onClose();
                  fn?.();
                }}
                className="px-5 py-2 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
              >
                {detail.actionLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

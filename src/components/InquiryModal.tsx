import { FormEvent, useEffect, useState } from 'react';

interface InquiryModalProps {
  isOpen: boolean;
  defaultVertical?: string;
  onClose: () => void;
}

interface FormErrors {
  name?: string;
  organization?: string;
  email?: string;
  brief?: string;
}

const VERTICAL_OPTIONS = [
  'Additive Construction Technology',
  'Lean Construction & Delivery',
  'Low-Carbon Materials & LCA',
  'Urban & Hydraulic Infrastructure Pilot',
  'General Partnership',
];

export function InquiryModal({ isOpen, defaultVertical, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [vertical, setVertical] = useState(defaultVertical || VERTICAL_OPTIONS[0]);
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultVertical) {
      setVertical(defaultVertical);
    }
  }, [defaultVertical]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!organization.trim()) nextErrors.organization = 'Please enter your organisation or agency.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (brief.trim().length < 12) {
      nextErrors.brief = 'Please describe your project scope or inquiry (at least 12 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setOrganization('');
    setEmail('');
    setBrief('');
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-primary/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-light-outline-variant flex items-center justify-between gap-4 bg-light-surface-container-low">
          <div>
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Partner With NexLean
            </span>
            <h2 id="inquiry-modal-title" className="font-headline text-headline-sm text-light-primary mt-0.5">
              Project &amp; Engineering Inquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry dialog"
            className="w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Body */}
        {submitted ? (
          <div className="p-6 flex flex-col gap-5">
            <div className="p-5 rounded bg-light-surface-container-low border border-light-secondary flex flex-col gap-2">
              <div className="flex items-center gap-2 text-light-secondary">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  check_circle
                </span>
                <span className="font-label text-label-lg">Inquiry Recorded</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface">
                Thank you, <strong>{name}</strong> ({organization}). Your inquiry for{' '}
                <strong>{vertical}</strong> has been prepared for our engineering team.
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Confirmation details have been logged for <strong>{email}</strong>. You may also send this brief
                directly via your email client to{' '}
                <a
                  href={`mailto:contact@nexlean-infra.com?subject=${encodeURIComponent(
                    `NexLean Inquiry: ${vertical} — ${organization}`
                  )}&body=${encodeURIComponent(
                    `Name: ${name}\nOrganisation: ${organization}\nEmail: ${email}\nVertical: ${vertical}\n\nProject Brief:\n${brief}`
                  )}`}
                  className="text-light-secondary underline font-medium"
                >
                  contact@nexlean-infra.com
                </a>
                .
              </p>
            </div>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="inq-name" className="font-label text-label-md text-light-on-surface">
                  Full Name
                </label>
                <input
                  id="inq-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Nair"
                  className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                />
                {errors.name && <span className="font-body text-label-sm text-light-error">{errors.name}</span>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="inq-org" className="font-label text-label-md text-light-on-surface">
                  Organisation
                </label>
                <input
                  id="inq-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Metro Infrastructure Authority"
                  className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                />
                {errors.organization && (
                  <span className="font-body text-label-sm text-light-error">{errors.organization}</span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="inq-email" className="font-label text-label-md text-light-on-surface">
                  Work Email
                </label>
                <input
                  id="inq-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organisation.com"
                  className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                />
                {errors.email && <span className="font-body text-label-sm text-light-error">{errors.email}</span>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="inq-vertical" className="font-label text-label-md text-light-on-surface">
                  Discipline / Vertical
                </label>
                <select
                  id="inq-vertical"
                  value={vertical}
                  onChange={(e) => setVertical(e.target.value)}
                  className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  {VERTICAL_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="inq-brief" className="font-label text-label-md text-light-on-surface">
                Project Scope &amp; Component Requirements
              </label>
              <textarea
                id="inq-brief"
                rows={4}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Outline component geometry, target volume, site location, or embodied-carbon goals..."
                className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary resize-y"
              />
              {errors.brief && <span className="font-body text-label-sm text-light-error">{errors.brief}</span>}
            </div>

            <div className="pt-2 flex items-center justify-between gap-4 border-t border-light-outline-variant">
              <span className="font-body text-label-sm text-light-on-surface-variant">
                Direct: contact@nexlean-infra.com
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded border border-light-outline text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Submit Brief
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

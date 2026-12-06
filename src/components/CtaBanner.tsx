interface CtaBannerProps {
  onOpenInquiry: () => void;
}

export function CtaBanner({ onOpenInquiry }: CtaBannerProps) {
  return (
    <section
      id="contact"
      className="bg-light-primary-container text-light-on-primary blueprint-grid-dark py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-sm text-dark-secondary uppercase tracking-wider">
              Partner With NexLean
            </span>
            <h2 className="font-headline text-display-md text-light-on-primary text-balance">
              Let&apos;s build smarter, leaner and greener together
            </h2>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary transition-opacity duration-150 cursor-pointer whitespace-nowrap"
            >
              <span>Contact Us</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

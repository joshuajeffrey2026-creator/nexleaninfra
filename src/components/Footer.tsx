import { useState } from 'react';
import { BrandMark } from './BrandMark';
import { PageRoute } from './Header';

interface FooterProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenInquiry: (defaultVertical?: string) => void;
}

export function Footer({ currentPage, onNavigate, onOpenInquiry }: FooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('contact@nexlean-infra.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      onOpenInquiry();
    }
  };

  return (
    <footer className="bg-light-primary text-light-on-primary border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-dark-outline-variant">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <BrandMark variant="dark" className="w-8 h-8 text-light-on-primary" />
              <span className="font-display text-title-lg text-light-on-primary">
                NexLean Infrastructure Private Limited
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-primary-container max-w-sm text-pretty">
              Technology-led construction specialising in 3D concrete printing, Lean Construction delivery, and low-carbon infrastructure.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-sm text-light-on-primary-container uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'about')}
                  className="font-body text-body-sm text-light-on-primary hover:text-dark-secondary transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'services')}
                  className="font-body text-body-sm text-light-on-primary hover:text-dark-secondary transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'projects')}
                  className="font-body text-body-sm text-light-on-primary hover:text-dark-secondary transition-colors cursor-pointer"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'technology')}
                  className="font-body text-body-sm text-light-on-primary hover:text-dark-secondary transition-colors cursor-pointer"
                >
                  Technology
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('sustainability', 'top')}
                  className={`font-body text-body-sm transition-colors cursor-pointer ${
                    currentPage === 'sustainability'
                      ? 'text-dark-secondary'
                      : 'text-light-on-primary hover:text-dark-secondary'
                  }`}
                >
                  Sustainability
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'team')}
                  className="font-body text-body-sm text-light-on-primary hover:text-dark-secondary transition-colors cursor-pointer"
                >
                  Team
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details & Social */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="font-label text-label-sm text-light-on-primary-container uppercase tracking-wider">
              Contact
            </h3>
            <div className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-primary">
              <p>Registered Office: Chennai, India</p>
              <div className="flex items-center gap-2 flex-wrap">
                <span>Email: contact@nexlean-infra.com</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="font-label text-label-sm text-dark-secondary hover:underline cursor-pointer"
                >
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenInquiry('General Partnership')}
                aria-label="Connect via LinkedIn inquiry"
                className="w-9 h-9 rounded border border-dark-outline-variant flex items-center justify-center text-light-on-primary hover:border-dark-secondary hover:text-dark-secondary transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry('Additive Construction Technology')}
                aria-label="Request technical briefing"
                className="w-9 h-9 rounded border border-dark-outline-variant flex items-center justify-center text-light-on-primary hover:border-dark-secondary hover:text-dark-secondary transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry('Low-Carbon Materials & LCA')}
                aria-label="Request fabrication reel & LCA brief"
                className="w-9 h-9 rounded border border-dark-outline-variant flex items-center justify-center text-light-on-primary hover:border-dark-secondary hover:text-dark-secondary transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-body text-body-sm text-light-on-primary-container">
            © 2026 NexLean Infrastructure Private Limited. All rights reserved.
          </p>
          <span className="font-label text-label-sm text-light-on-primary-container">
            DESIGN DIGITALLY | BUILD ADDITIVELY | DELIVER LEANER
          </span>
        </div>
      </div>
    </footer>
  );
}

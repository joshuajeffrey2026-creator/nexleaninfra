import { useState } from 'react';
import { BrandMark } from './BrandMark';

export type PageRoute = 'home' | 'sustainability';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenInquiry: (defaultVertical?: string) => void;
}

export function Header({ currentPage, onNavigate, onOpenInquiry }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  const navLinkClass = (isActive = false) =>
    `font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm ${
      isActive
        ? 'text-light-secondary border-b-2 border-light-secondary pb-0.5'
        : 'text-light-on-surface-variant hover:text-light-primary'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'top')}
          className="flex items-center gap-3 shrink-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm whitespace-nowrap"
        >
          <BrandMark variant="light" className="w-8 h-8 lg:w-9 lg:h-9 text-light-primary" />
          <span className="font-display text-title-lg text-light-primary tracking-tight leading-none whitespace-nowrap">
            NexLean Infrastructure
          </span>
        </button>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          <button type="button" onClick={() => handleLinkClick('home', 'about')} className={navLinkClass(false)}>
            About
          </button>
          <button type="button" onClick={() => handleLinkClick('home', 'services')} className={navLinkClass(false)}>
            Services
          </button>
          <button type="button" onClick={() => handleLinkClick('home', 'projects')} className={navLinkClass(false)}>
            Projects
          </button>
          <button type="button" onClick={() => handleLinkClick('home', 'technology')} className={navLinkClass(false)}>
            Technology
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('sustainability', 'top')}
            aria-current={currentPage === 'sustainability' ? 'page' : undefined}
            className={navLinkClass(currentPage === 'sustainability')}
          >
            Sustainability
          </button>
          <button type="button" onClick={() => handleLinkClick('home', 'team')} className={navLinkClass(false)}>
            Team
          </button>
          <button type="button" onClick={() => handleLinkClick(currentPage, 'contact')} className={navLinkClass(false)}>
            Contact
          </button>
        </nav>

        {/* Zone 3: Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry()}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get in Touch
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-150"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-6 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'about')}
              className="text-left font-label text-label-lg text-light-on-surface py-2 hover:text-light-primary"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'services')}
              className="text-left font-label text-label-lg text-light-on-surface py-2 hover:text-light-primary"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'projects')}
              className="text-left font-label text-label-lg text-light-on-surface py-2 hover:text-light-primary"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'technology')}
              className="text-left font-label text-label-lg text-light-on-surface py-2 hover:text-light-primary"
            >
              Technology
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('sustainability', 'top')}
              aria-current={currentPage === 'sustainability' ? 'page' : undefined}
              className={`text-left font-label text-label-lg py-2 ${
                currentPage === 'sustainability' ? 'text-light-secondary' : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              Sustainability
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'team')}
              className="text-left font-label text-label-lg text-light-on-surface py-2 hover:text-light-primary"
            >
              Team
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(currentPage, 'contact')}
              className="text-left font-label text-label-lg text-light-on-surface py-2 hover:text-light-primary"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry();
              }}
              className="mt-2 inline-flex items-center justify-center px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg"
            >
              Get in Touch
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

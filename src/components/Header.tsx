import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BrandLogo} from './BrandLogo';
import type {SiteContent} from '../lib/siteContent';

interface HeaderProps {
  general: SiteContent['general'];
}

export function Header({general}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--hw-primary)] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand lockup */}
        <a
          href="#top"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-sm shrink-0"
          aria-label={general.brandName}
        >
          <BrandLogo brandName={general.brandName} logoSrc={general.logoDataUri} size="sm" />
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/85"
        >
          {general.navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="relative py-1 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:start-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[var(--hw-accent)] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-[var(--hw-accent)] hover:bg-[var(--hw-accent-hover)] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {general.headerCtaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-white/90 hover:text-white border border-white/15 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--hw-primary-dark)] border-t border-white/10 px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {general.navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={handleNavClick}
                className="px-3 py-2.5 text-sm font-medium text-white/90 hover:text-white hover:bg-white/5 rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10">
              <a
                href="#contact"
                onClick={handleNavClick}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-[var(--hw-accent)] hover:bg-[var(--hw-accent-hover)] rounded-md transition-colors"
              >
                {general.headerCtaLabel}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

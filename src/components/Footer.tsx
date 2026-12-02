import {BrandLogo} from './BrandLogo';
import {formatWhatsAppUrl, type SiteContent} from '../lib/siteContent';

interface FooterProps {
  general: SiteContent['general'];
  contact: SiteContent['contact'];
  footer: SiteContent['footer'];
}

export function Footer({general, contact, footer}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = formatWhatsAppUrl(contact.phone);

  return (
    <footer className="bg-[var(--hw-primary)] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
            >
              <BrandLogo
                brandName={general.brandName}
                logoSrc={general.logoDataUri}
                size="md"
              />
            </a>
            <p className="mt-4 text-sm text-white/75 leading-relaxed max-w-sm">
              {footer.description}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              {footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {general.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                >
                  {general.headerCtaLabel}
                </a>
              </li>
            </ul>
          </div>

          {/* Office & WhatsApp Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              {footer.officeTitle}
            </h3>
            <p className="text-sm text-white/75 leading-relaxed">{contact.address}</p>
            <div className="mt-4">
              <span className="block text-xs text-white/55 mb-1">{footer.whatsappLabel}</span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm font-medium text-white hover:text-[#E06C7F] transition-colors underline underline-offset-4 decoration-white/25"
              >
                {contact.phone}
              </a>
            </div>
            {contact.email.trim() && (
              <div className="mt-3">
                <a
                  href={`mailto:${contact.email.trim()}`}
                  className="text-xs text-white/75 hover:text-white transition-colors"
                >
                  {contact.email}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright Row (no dashboard link) */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-white/60">
          <p>
            &copy; {currentYear} {footer.copyrightText}
          </p>
          <p>{footer.locationLine}</p>
        </div>
      </div>
    </footer>
  );
}

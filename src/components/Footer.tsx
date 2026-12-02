import {BrandLogo} from './BrandLogo';
import {
  COMPANY_FULL_ADDRESS,
  COMPANY_LEGAL_NAME,
  COMPANY_PHONE_DISPLAY,
  NAV_LINKS,
  WHATSAPP_URL,
} from '../lib/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F3A] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
            >
              <BrandLogo size="md" />
            </a>
            <p className="mt-4 text-sm text-white/75 leading-relaxed max-w-sm">
              {COMPANY_LEGAL_NAME} delivers freight forwarding, customs clearance, warehousing and
              distribution, inland transport, and end-to-end supply chain coordination from Cairo,
              Egypt.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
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
                  Request a Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Office & WhatsApp Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Cairo Head Office
            </h3>
            <p className="text-sm text-white/75 leading-relaxed">{COMPANY_FULL_ADDRESS}</p>
            <div className="mt-4">
              <span className="block text-xs text-white/55 mb-1">WhatsApp Direct</span>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm font-medium text-white hover:text-[#E06C7F] transition-colors underline underline-offset-4 decoration-white/25"
              >
                {COMPANY_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row (no dashboard link) */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-white/60">
          <p>
            &copy; {currentYear} {COMPANY_LEGAL_NAME}. All rights reserved.
          </p>
          <p>Nasr City, Cairo, Egypt</p>
        </div>
      </div>
    </footer>
  );
}

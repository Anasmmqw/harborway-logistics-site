import {motion} from 'motion/react';
import {DynamicIcon} from './DynamicIcon';
import {formatWhatsAppUrl, type SiteContent} from '../lib/siteContent';

interface IndustriesAboutSectionProps {
  industries: SiteContent['industries'];
  about: SiteContent['about'];
  contact: SiteContent['contact'];
}

export function IndustriesAboutSection({
  industries,
  about,
  contact,
}: IndustriesAboutSectionProps) {
  const whatsappUrl = formatWhatsAppUrl(contact.phone);

  return (
    <>
      {/* Industries Served */}
      <section id="industries" className="bg-[#F4F6F9] py-20 sm:py-24 border-b border-[#E2E7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-[var(--hw-accent)] mb-2">{industries.eyebrow}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--hw-primary)] text-balance">
              {industries.title}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">{industries.description}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.items.map((industry, idx) => (
              <motion.div
                key={industry.id}
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1]}}
                className="bg-white border border-[#E2E7EF] rounded-lg p-6 sm:p-7"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-md bg-[#F4F6F9] border border-[#E2E7EF] flex items-center justify-center shrink-0">
                    <DynamicIcon
                      name={industry.iconName}
                      className="w-4 h-4 text-[var(--hw-primary)]"
                    />
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-[var(--hw-primary)]">
                    {industry.name}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{industry.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-[var(--hw-primary)] text-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#E06C7F] mb-2">{about.eyebrow}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                {about.title}
              </h2>
              <div className="mt-6 space-y-4 text-base text-white/80 leading-relaxed">
                {about.paragraphs.map((para, pIdx) => (
                  <p key={`about-p-${pIdx}`}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[var(--hw-primary-dark)] border border-white/10 rounded-lg p-7 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">{about.hqTitle}</h3>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">{contact.address}</p>
              </div>

              <div className="pt-5 border-t border-white/10">
                <div className="text-xs font-medium text-white/60 mb-1">
                  {about.whatsappDeskLabel}
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-lg font-medium text-white hover:text-[#E06C7F] transition-colors"
                >
                  {contact.phone}
                </a>
                <p className="mt-1 text-xs text-white/60">{about.whatsappDeskNote}</p>
              </div>

              <div className="pt-5 border-t border-white/10">
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[var(--hw-accent)] hover:bg-[var(--hw-accent-hover)] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {about.ctaLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

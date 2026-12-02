import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {DynamicIcon} from './DynamicIcon';
import type {SiteContent} from '../lib/siteContent';

interface ServicesSectionProps {
  services: SiteContent['services'];
}

export function ServicesSection({services}: ServicesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="services" className="bg-white py-20 sm:py-24 border-b border-[#E2E7EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[var(--hw-accent)] mb-2">{services.eyebrow}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--hw-primary)] text-balance">
            {services.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">{services.description}</p>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {services.items.map((item, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const hasImage = Boolean(item.imageUrl) && !failedImages[item.id];
            const isLastWideBanner =
              idx === services.items.length - 1 && !item.imageUrl && services.items.length >= 4;

            if (isLastWideBanner) {
              return (
                <motion.article
                  key={item.id}
                  initial={{opacity: 0, y: 12}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, margin: '-60px'}}
                  transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                  className="lg:col-span-3 bg-[var(--hw-primary)] text-white border border-[var(--hw-primary)] rounded-lg p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
                >
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-mono text-xs font-medium text-[#E06C7F] tabular-nums">
                        {num}
                      </span>
                      <span className="text-xs font-medium text-white/70">
                        {services.bannerSubtitle}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-white flex items-center gap-3">
                      <DynamicIcon
                        name={item.iconName}
                        className="w-5 h-5 text-[var(--hw-accent)] shrink-0"
                      />
                      <span>
                        {num}. {item.title}
                      </span>
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[var(--hw-accent)] hover:bg-[var(--hw-accent-hover)] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>{services.bannerCtaLabel}</span>
                      <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                    </a>
                  </div>
                </motion.article>
              );
            }

            if (item.imageUrl) {
              const imageFirst = idx % 2 === 1;
              return (
                <motion.article
                  key={item.id}
                  initial={{opacity: 0, y: 12}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, margin: '-60px'}}
                  transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                  className="lg:col-span-2 bg-[#F4F6F9] border border-[#E2E7EF] rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 items-stretch"
                >
                  <div
                    className={`p-7 sm:p-8 flex flex-col justify-between ${
                      imageFirst ? 'order-1 md:order-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <span className="font-mono text-xs font-medium text-[var(--hw-accent)] tabular-nums">
                          {num}
                        </span>
                        <DynamicIcon
                          name={item.iconName}
                          className="w-5 h-5 text-[var(--hw-primary)]"
                        />
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--hw-primary)]">
                        {num}. {item.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    {item.highlights.length > 0 && (
                      <div className="mt-6 pt-5 border-t border-[#E2E7EF] text-xs font-medium text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1">
                        {item.highlights.map((h, hIdx) => (
                          <span key={`${item.id}-h-${hIdx}`} className="inline-flex items-center gap-3">
                            {hIdx > 0 && <span aria-hidden="true">·</span>}
                            <span>{h}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div
                    className={`relative min-h-[240px] lg:h-full bg-[var(--hw-primary)] ${
                      imageFirst ? 'order-2 md:order-1' : ''
                    }`}
                  >
                    {hasImage ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({...prev, [item.id]: true}))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-white/80 bg-gradient-to-br from-[var(--hw-primary)] to-[#163258]">
                        <DynamicIcon name={item.iconName} className="w-10 h-10 mb-2 text-white/70" />
                        <span className="text-sm font-medium">{item.title}</span>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            }

            return (
              <motion.article
                key={item.id}
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                className="bg-white border border-[#E2E7EF] rounded-lg p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="font-mono text-xs font-medium text-[var(--hw-accent)] tabular-nums">
                      {num}
                    </span>
                    <DynamicIcon
                      name={item.iconName}
                      className="w-5 h-5 text-[var(--hw-primary)]"
                    />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--hw-primary)]">
                    {num}. {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {item.highlights.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#E2E7EF] text-xs font-medium text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1">
                    {item.highlights.map((h, hIdx) => (
                      <span key={`${item.id}-h-${hIdx}`} className="inline-flex items-center gap-3">
                        {hIdx > 0 && <span aria-hidden="true">·</span>}
                        <span>{h}</span>
                      </span>
                    ))}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

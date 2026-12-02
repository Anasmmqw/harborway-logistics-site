import {motion} from 'motion/react';
import {DynamicIcon} from './DynamicIcon';
import type {SiteContent} from '../lib/siteContent';

interface WhyHarborwaySectionProps {
  whyUs: SiteContent['whyUs'];
}

export function WhyHarborwaySection({whyUs}: WhyHarborwaySectionProps) {
  return (
    <section id="why-harborway" className="bg-[#F4F6F9] py-20 sm:py-24 border-b border-[#E2E7EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Framing Column */}
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[var(--hw-accent)] mb-2">{whyUs.eyebrow}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--hw-primary)] text-balance">
              {whyUs.title}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">{whyUs.description}</p>
          </div>

          {/* Right 2x2 Pillars Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyUs.pillars.map((pillar, index) => (
              <motion.div
                key={pillar.id}
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.3, delay: index * 0.04, ease: [0.16, 1, 0.3, 1]}}
                className="bg-white border border-[#E2E7EF] rounded-lg p-6 sm:p-7"
              >
                <div className="w-10 h-10 rounded-md bg-[#F4F6F9] border border-[#E2E7EF] flex items-center justify-center mb-4">
                  <DynamicIcon name={pillar.iconName} className="w-5 h-5 text-[var(--hw-accent)]" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[var(--hw-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Full-Width Key Operational Stats Strip */}
        {whyUs.stats.length > 0 && (
          <div className="mt-14 pt-10 border-t border-[#E2E7EF]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyUs.stats.map((stat) => (
                <div
                  key={stat.id}
                  className="bg-white border border-[#E2E7EF] rounded-lg px-6 py-5"
                >
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[var(--hw-primary)] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-[var(--hw-primary)]">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">{stat.detail}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

import {motion} from 'motion/react';
import type {SiteContent} from '../lib/siteContent';

interface HowItWorksSectionProps {
  process: SiteContent['process'];
}

export function HowItWorksSection({process}: HowItWorksSectionProps) {
  const totalSteps = process.steps.length;

  return (
    <section id="process" className="bg-white py-20 sm:py-24 border-b border-[#E2E7EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[var(--hw-accent)] mb-2">{process.eyebrow}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--hw-primary)] text-balance">
            {process.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">{process.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {process.steps.map((step, index) => {
            const stepNum = String(index + 1).padStart(2, '0');
            return (
              <motion.div
                key={step.id}
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1]}}
                className="relative bg-[#F4F6F9] border border-[#E2E7EF] rounded-lg p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E2E7EF]">
                    <span className="font-mono text-sm font-medium text-[var(--hw-accent)] tabular-nums">
                      Step {stepNum}
                    </span>
                    <span className="text-xs font-medium text-slate-400 tabular-nums">
                      {index + 1} / {totalSteps}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[var(--hw-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

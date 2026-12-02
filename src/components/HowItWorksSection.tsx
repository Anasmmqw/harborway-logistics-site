import {motion} from 'motion/react';

const STEPS = [
  {
    number: '01',
    title: 'Inquiry & Cargo Brief',
    description:
      'Submit shipment origin, destination, cargo type, weight or container volume, and target delivery window through our inquiry form or WhatsApp desk.',
  },
  {
    number: '02',
    title: 'Route & Rate Proposal',
    description:
      'Our Cairo operations team prepares a clear cost breakdown covering freight routing, port charges, customs requirements, and inland haulage.',
  },
  {
    number: '03',
    title: 'Clearance & Transit',
    description:
      'We verify shipping documents prior to arrival, manage customs procedures upon docking, and share milestone updates throughout transit.',
  },
  {
    number: '04',
    title: 'Final Delivery & Handover',
    description:
      'Released cargo is transferred into warehousing or dispatched directly by inland fleet to your designated facility with signed delivery confirmation.',
  },
] as const;

export function HowItWorksSection() {
  return (
    <section id="process" className="bg-white py-20 sm:py-24 border-b border-[#E2E7EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#9B1B30] mb-2">How It Works</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A] text-balance">
            Four Structured Stages from Inquiry to Delivery
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Every commercial consignment follows a transparent sequence so procurement and
            operations teams maintain full visibility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.3, delay: index * 0.06, ease: [0.16, 1, 0.3, 1]}}
              className="relative bg-[#F4F6F9] border border-[#E2E7EF] rounded-lg p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E2E7EF]">
                  <span className="font-mono text-sm font-medium text-[#9B1B30] tabular-nums">
                    Step {step.number}
                  </span>
                  <span className="text-xs font-medium text-slate-400 tabular-nums">
                    {index + 1} / 4
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">{step.title}</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

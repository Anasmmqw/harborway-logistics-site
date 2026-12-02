import {motion} from 'motion/react';
import {CheckCircle2, Compass, ShieldCheck, Users} from 'lucide-react';

const PILLARS = [
  {
    title: 'Operational Reliability',
    description:
      'Disciplined booking confirmations, realistic transit schedules, and proactive exception handling from port of origin to warehouse gate.',
    icon: CheckCircle2,
  },
  {
    title: 'Structured Shipment Tracking',
    description:
      'Clear milestone updates at vessel departure, arrival notice, customs inspection, release, and inland dispatch.',
    icon: Compass,
  },
  {
    title: 'Regulatory Compliance',
    description:
      'Thorough pre-arrival inspection of commercial invoices, packing lists, certificates of origin, and customs declarations.',
    icon: ShieldCheck,
  },
  {
    title: 'Experienced Cairo Team',
    description:
      'Accountable logistics coordinators in Nasr City managing carrier communication, port clearance, and domestic haulage under one desk.',
    icon: Users,
  },
] as const;

const OPERATIONAL_STATS = [
  {
    value: '05',
    label: 'Core Logistics Disciplines',
    detail: 'Freight, Customs, Warehousing, Inland & Supply Chain',
  },
  {
    value: '04-Step',
    label: 'Structured Execution Protocol',
    detail: 'Brief, Proposal, Clearance & Final Delivery',
  },
  {
    value: '100%',
    label: 'Pre-Arrival Document Audit',
    detail: 'Verified prior to port arrival & customs filing',
  },
  {
    value: '1 Desk',
    label: 'Single-Point Cairo Coordination',
    detail: 'Direct operations line from Nasr City HQ',
  },
] as const;

export function WhyHarborwaySection() {
  return (
    <section id="why-harborway" className="bg-[#F4F6F9] py-20 sm:py-24 border-b border-[#E2E7EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Framing Column */}
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#9B1B30] mb-2">Why Harborway</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A] text-balance">
              Accountable Execution at Every Handoff
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Commercial cargo delays usually happen between handoffs—between forwarder, customs
              broker, and inland carrier. We unify those stages under one disciplined workflow.
            </p>
          </div>

          {/* Right 2x2 Pillars Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{opacity: 0, y: 10}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, margin: '-40px'}}
                  transition={{duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1]}}
                  className="bg-white border border-[#E2E7EF] rounded-lg p-6 sm:p-7"
                >
                  <div className="w-10 h-10 rounded-md bg-[#F4F6F9] border border-[#E2E7EF] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#9B1B30]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Full-Width Key Operational Stats Strip */}
        <div className="mt-14 pt-10 border-t border-[#E2E7EF]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OPERATIONAL_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-[#E2E7EF] rounded-lg px-6 py-5"
              >
                <div className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A] tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-sm font-medium text-[#0B1F3A]">{stat.label}</div>
                <div className="mt-1 text-xs text-slate-500">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

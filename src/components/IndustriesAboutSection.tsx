import {motion} from 'motion/react';
import {Building2, Cog, HardHat, Package, Pill, Sprout} from 'lucide-react';
import {COMPANY_FULL_ADDRESS, COMPANY_LEGAL_NAME, COMPANY_PHONE_DISPLAY, WHATSAPP_URL} from '../lib/constants';

const INDUSTRIES = [
  {
    name: 'Industrial & Manufacturing',
    detail: 'Machinery, raw materials, production inputs, and spare equipment imports.',
    icon: Cog,
  },
  {
    name: 'Retail & Consumer Goods',
    detail: 'Palletized commercial stock, replenishment inventory, and regional distribution.',
    icon: Package,
  },
  {
    name: 'Construction & Infrastructure',
    detail: 'Building materials, steel profiles, fixtures, and project site deliveries.',
    icon: HardHat,
  },
  {
    name: 'Healthcare & Medical Supplies',
    detail: 'Time-sensitive medical consumables and laboratory equipment handling.',
    icon: Pill,
  },
  {
    name: 'Automotive & Components',
    detail: 'Aftermarket parts, tires, assemblies, and structured warehouse fulfillment.',
    icon: Building2,
  },
  {
    name: 'Food & Agricultural Trade',
    detail: 'Packaged food ingredients, dry commodities, and export-bound agricultural goods.',
    icon: Sprout,
  },
] as const;

export function IndustriesAboutSection() {
  return (
    <>
      {/* Industries Served */}
      <section id="industries" className="bg-[#F4F6F9] py-20 sm:py-24 border-b border-[#E2E7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-[#9B1B30] mb-2">Industries Served</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A] text-balance">
              Tailored Cargo Handling Across Core Commercial Sectors
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Different commodities demand specific documentation, port clearance pacing, and
              transport equipment. Our operations desk adapts to each sector&apos;s compliance profile.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((industry, idx) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.name}
                  initial={{opacity: 0, y: 10}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, margin: '-40px'}}
                  transition={{duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1]}}
                  className="bg-white border border-[#E2E7EF] rounded-lg p-6 sm:p-7"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-md bg-[#F4F6F9] border border-[#E2E7EF] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#0B1F3A]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-[#0B1F3A]">
                      {industry.name}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{industry.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-[#0B1F3A] text-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#E06C7F] mb-2">About Harborway</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                Egyptian Logistics Execution Headquartered in Nasr City, Cairo
              </h2>
              <div className="mt-6 space-y-4 text-base text-white/80 leading-relaxed">
                <p>
                  {COMPANY_LEGAL_NAME} (Harborway Logistics) is an Egyptian B2B logistics company
                  operating from Cairo. We serve importers, exporters, manufacturers, and commercial
                  distributors seeking dependable coordination across international freight,
                  customs clearance, warehousing, and inland transport.
                </p>
                <p>
                  Rather than treating freight booking, port clearance, and domestic trucking as
                  disconnected transactions, our team manages the full chain with clear paperwork
                  standards, proactive schedule communication, and direct accountability.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#071529] border border-white/10 rounded-lg p-7 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Cairo Operations Headquarters
                </h3>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  {COMPANY_FULL_ADDRESS}
                </p>
              </div>

              <div className="pt-5 border-t border-white/10">
                <div className="text-xs font-medium text-white/60 mb-1">
                  Direct WhatsApp Operations Desk
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-lg font-medium text-white hover:text-[#E06C7F] transition-colors"
                >
                  {COMPANY_PHONE_DISPLAY}
                </a>
                <p className="mt-1 text-xs text-white/60">
                  Clicking opens WhatsApp directly with our Cairo team.
                </p>
              </div>

              <div className="pt-5 border-t border-white/10">
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[#9B1B30] hover:bg-[#7D1426] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Submit a Business Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

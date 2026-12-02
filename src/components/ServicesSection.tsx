import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight, FileCheck2, Network, Ship, Truck, Warehouse} from 'lucide-react';

export function ServicesSection() {
  const [freightImgFailed, setFreightImgFailed] = useState(false);
  const [warehouseImgFailed, setWarehouseImgFailed] = useState(false);

  return (
    <section id="services" className="bg-white py-20 sm:py-24 border-b border-[#E2E7EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#9B1B30] mb-2">Core Capabilities</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A] text-balance">
            Integrated Logistics Services Built for Commercial Cargo
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Five coordinated service lines covering international port arrival, regulatory
            clearance, inventory storage, and domestic distribution across Egypt.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 01. Freight Forwarding (2 columns wide) */}
          <motion.article
            initial={{opacity: 0, y: 12}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-2 bg-[#F4F6F9] border border-[#E2E7EF] rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 items-stretch"
          >
            <div className="p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="font-mono text-xs font-medium text-[#9B1B30]">01</span>
                  <Ship className="w-5 h-5 text-[#0B1F3A]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B1F3A]">
                  01. Freight Forwarding
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Structured ocean (FCL and LCL) and air cargo forwarding connecting Egyptian ports
                  and airports with international trade corridors.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#E2E7EF] text-xs font-medium text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Sea FCL / LCL</span>
                <span aria-hidden="true">·</span>
                <span>Air Freight</span>
                <span aria-hidden="true">·</span>
                <span>Carrier Scheduling</span>
              </div>
            </div>

            <div className="relative min-h-[240px] lg:h-full bg-[#0B1F3A]">
              {!freightImgFailed ? (
                <img
                  src="/src/assets/images/freight_forwarding_vessel_1796223728307.jpg"
                  alt="Container cargo ship berthed at commercial maritime port"
                  referrerPolicy="no-referrer"
                  onError={() => setFreightImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-white/80 bg-gradient-to-br from-[#0B1F3A] to-[#163258]">
                  <Ship className="w-10 h-10 mb-2 text-white/70" />
                  <span className="text-sm font-medium">Maritime &amp; Air Freight</span>
                </div>
              )}
            </div>
          </motion.article>

          {/* 02. Customs Clearance */}
          <motion.article
            initial={{opacity: 0, y: 12}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
            className="bg-white border border-[#E2E7EF] rounded-lg p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="font-mono text-xs font-medium text-[#9B1B30]">02</span>
                <FileCheck2 className="w-5 h-5 text-[#0B1F3A]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B1F3A]">
                02. Customs Clearance
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Pre-arrival document review, HS tariff classification, and regulatory port
                clearance coordination designed to reduce terminal dwell time.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E2E7EF] text-xs font-medium text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Import &amp; Export</span>
              <span aria-hidden="true">·</span>
              <span>ACI &amp; Port Filing</span>
              <span aria-hidden="true">·</span>
              <span>Duty Coordination</span>
            </div>
          </motion.article>

          {/* 03. Inland Transport */}
          <motion.article
            initial={{opacity: 0, y: 12}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-40px'}}
            transition={{duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="bg-white border border-[#E2E7EF] rounded-lg p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="font-mono text-xs font-medium text-[#9B1B30]">03</span>
                <Truck className="w-5 h-5 text-[#0B1F3A]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B1F3A]">
                03. Inland Transport
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Point-to-point container haulage and commercial trucking linking Mediterranean and
                Red Sea gateways directly with Cairo and regional industrial zones.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E2E7EF] text-xs font-medium text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Container Haulage</span>
              <span aria-hidden="true">·</span>
              <span>Box &amp; Flatbed</span>
              <span aria-hidden="true">·</span>
              <span>Port-to-Door</span>
            </div>
          </motion.article>

          {/* 04. Warehousing & Distribution (2 columns wide) */}
          <motion.article
            initial={{opacity: 0, y: 12}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-2 bg-[#F4F6F9] border border-[#E2E7EF] rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 items-stretch"
          >
            <div className="relative min-h-[240px] lg:h-full bg-[#0B1F3A] order-2 md:order-1">
              {!warehouseImgFailed ? (
                <img
                  src="/src/assets/images/warehousing_distribution_1796223727806.jpg"
                  alt="Organized industrial pallet racking inside a logistics warehouse"
                  referrerPolicy="no-referrer"
                  onError={() => setWarehouseImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-white/80 bg-gradient-to-br from-[#0B1F3A] to-[#163258]">
                  <Warehouse className="w-10 h-10 mb-2 text-white/70" />
                  <span className="text-sm font-medium">Warehousing &amp; Distribution</span>
                </div>
              )}
            </div>

            <div className="p-7 sm:p-8 flex flex-col justify-between order-1 md:order-2">
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="font-mono text-xs font-medium text-[#9B1B30]">04</span>
                  <Warehouse className="w-5 h-5 text-[#0B1F3A]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B1F3A]">
                  04. Warehousing &amp; Distribution
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Controlled pallet storage, receiving inspection, cargo consolidation, and
                  scheduled outbound fulfillment tailored to commercial inventory cycles.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#E2E7EF] text-xs font-medium text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Pallet Storage</span>
                <span aria-hidden="true">·</span>
                <span>Order Picking</span>
                <span aria-hidden="true">·</span>
                <span>Regional Dispatch</span>
              </div>
            </div>
          </motion.article>

          {/* 05. Supply Chain Solutions (Full width horizontal summary card) */}
          <motion.article
            initial={{opacity: 0, y: 12}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.35, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-3 bg-[#0B1F3A] text-white border border-[#0B1F3A] rounded-lg p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
          >
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-xs font-medium text-[#E06C7F]">05</span>
                <span className="text-xs font-medium text-white/70">End-to-End Integration</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white flex items-center gap-3">
                <Network className="w-5 h-5 text-[#9B1B30] shrink-0" aria-hidden="true" />
                <span>05. Supply Chain Solutions</span>
              </h3>
              <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                Unified planning that ties overseas freight booking, customs documentation, buffer
                warehousing, and last-mile inland delivery into a single accountable operational flow.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#9B1B30] hover:bg-[#7D1426] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Discuss Your Cargo</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowRight, MessageSquare} from 'lucide-react';
import {COMPANY_PHONE_DISPLAY, WHATSAPP_URL} from '../lib/constants';

export function Hero() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative bg-[#0B1F3A] text-white overflow-hidden border-b border-white/10"
    >
      {/* Background Photography with Measured Contrast Scrim */}
      <div className="absolute inset-0">
        {!heroImgFailed ? (
          <img
            src="/src/assets/images/hero_port_logistics_1796223727361.jpg"
            alt="International container port terminal operations at twilight"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="w-full h-full object-cover object-center opacity-45"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#071529] via-[#0B1F3A] to-[#163258]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A] via-[#0B1F3A]/90 to-[#0B1F3A]/55"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <motion.div
          initial={{opacity: 0, y: 14}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-3xl"
        >
          {/* Quiet unboxed regional metadata */}
          <p className="text-xs sm:text-sm font-medium tracking-wide text-white/75 mb-5 flex flex-wrap items-center gap-2">
            <span>Harborway for Logistics Services</span>
            <span aria-hidden="true">·</span>
            <span>Nasr City, Cairo, Egypt</span>
          </p>

          <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold leading-[1.1] tracking-tight text-white text-balance">
            Disciplined Freight, Customs, and Supply Chain Execution Across Egypt.
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-white/85 max-w-2xl">
            Harborway Logistics coordinates sea and air freight forwarding, Egyptian customs
            clearance, structured warehousing, and inland transport from a single operational desk
            in Cairo.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-medium text-white bg-[#9B1B30] hover:bg-[#7D1426] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white/90 hover:text-white border border-white/25 hover:border-white/50 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageSquare className="w-4 h-4 text-[#9B1B30]" />
              <span>WhatsApp Desk: {COMPANY_PHONE_DISPLAY}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

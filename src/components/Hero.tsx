import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowRight, MessageSquare} from 'lucide-react';
import {formatWhatsAppUrl, type SiteContent} from '../lib/siteContent';

interface HeroProps {
  hero: SiteContent['hero'];
  phone: string;
}

export function Hero({hero, phone}: HeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const whatsappUrl = formatWhatsAppUrl(phone);

  return (
    <section
      id="top"
      className="relative bg-[var(--hw-primary)] text-white overflow-hidden border-b border-white/10"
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
          <div className="w-full h-full bg-gradient-to-br from-[var(--hw-primary-dark)] via-[var(--hw-primary)] to-[#163258]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-[var(--hw-primary)] via-[var(--hw-primary)]/90 to-[var(--hw-primary)]/55"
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
          <p className="text-xs sm:text-sm font-medium tracking-wide text-white/75 mb-5">
            {hero.eyebrow}
          </p>

          <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold leading-[1.1] tracking-tight text-white text-balance">
            {hero.headline}
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-white/85 max-w-2xl">
            {hero.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-medium text-white bg-[var(--hw-accent)] hover:bg-[var(--hw-accent-hover)] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{hero.primaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white/90 hover:text-white border border-white/25 hover:border-white/50 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageSquare className="w-4 h-4 text-[var(--hw-accent)]" />
              <span>
                {hero.secondaryCtaPrefix} {phone}
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import type {CSSProperties} from 'react';
import {Header} from './Header';
import {Hero} from './Hero';
import {ServicesSection} from './ServicesSection';
import {WhyHarborwaySection} from './WhyHarborwaySection';
import {HowItWorksSection} from './HowItWorksSection';
import {IndustriesAboutSection} from './IndustriesAboutSection';
import {ContactSection} from './ContactSection';
import {Footer} from './Footer';
import {FloatingWhatsApp} from './FloatingWhatsApp';
import {darkenHex, type SiteContent} from '../lib/siteContent';

interface SiteViewProps {
  content: SiteContent;
  previewMode?: boolean;
}

export function SiteView({content, previewMode = false}: SiteViewProps) {
  const themeStyle = {
    '--hw-primary': content.themeAndSeo.primaryColor,
    '--hw-primary-dark': darkenHex(content.themeAndSeo.primaryColor, 0.3),
    '--hw-accent': content.themeAndSeo.accentColor,
    '--hw-accent-hover': darkenHex(content.themeAndSeo.accentColor, 0.18),
  } as CSSProperties;

  return (
    <div
      dir={content.themeAndSeo.direction}
      style={themeStyle}
      className="min-h-screen flex flex-col bg-white text-[var(--hw-primary)]"
    >
      <Header general={content.general} />

      <main className="flex-1">
        <Hero hero={content.hero} phone={content.contact.phone} />
        <ServicesSection services={content.services} />
        <WhyHarborwaySection whyUs={content.whyUs} />
        <HowItWorksSection process={content.process} />
        <IndustriesAboutSection
          industries={content.industries}
          about={content.about}
          contact={content.contact}
        />
        <ContactSection contact={content.contact} services={content.services} />
      </main>

      <Footer
        general={content.general}
        contact={content.contact}
        footer={content.footer}
      />

      {!previewMode && (
        <FloatingWhatsApp
          phone={content.contact.phone}
          label={content.general.floatingWhatsappLabel}
        />
      )}
    </div>
  );
}

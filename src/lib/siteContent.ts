import {LOGO_DATA_URI} from '../assets/logoData';

export type IconName =
  | 'Ship'
  | 'FileCheck2'
  | 'Truck'
  | 'Warehouse'
  | 'Network'
  | 'CheckCircle2'
  | 'Compass'
  | 'ShieldCheck'
  | 'Users'
  | 'Cog'
  | 'Package'
  | 'HardHat'
  | 'Pill'
  | 'Building2'
  | 'Sprout'
  | 'Globe'
  | 'Boxes';

export const ICON_NAME_OPTIONS: IconName[] = [
  'Ship',
  'FileCheck2',
  'Truck',
  'Warehouse',
  'Network',
  'CheckCircle2',
  'Compass',
  'ShieldCheck',
  'Users',
  'Cog',
  'Package',
  'HardHat',
  'Pill',
  'Building2',
  'Sprout',
  'Globe',
  'Boxes',
];

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: IconName;
  highlights: string[];
  imageUrl?: string;
}

export interface WhyPillarItem {
  id: string;
  title: string;
  description: string;
  iconName: IconName;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ProcessStepItem {
  id: string;
  title: string;
  description: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  detail: string;
  iconName: IconName;
}

export interface SiteContent {
  general: {
    brandName: string;
    legalName: string;
    tagline: string;
    logoDataUri: string;
    navLinks: NavLinkItem[];
    headerCtaLabel: string;
    floatingWhatsappLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCtaLabel: string;
    secondaryCtaPrefix: string;
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    bannerSubtitle: string;
    bannerCtaLabel: string;
    items: ServiceItem[];
  };
  whyUs: {
    eyebrow: string;
    title: string;
    description: string;
    pillars: WhyPillarItem[];
    stats: StatItem[];
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: ProcessStepItem[];
  };
  industries: {
    eyebrow: string;
    title: string;
    description: string;
    items: IndustryItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    hqTitle: string;
    whatsappDeskLabel: string;
    whatsappDeskNote: string;
    ctaLabel: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    phone: string;
    email: string;
    emails: {label: string; address: string}[];
    address: string;
    workingHours: string;
    officeCardTitle: string;
    phoneCardTitle: string;
    phoneCardNote: string;
    emailCardTitle: string;
    hoursCardTitle: string;
    whatsappButtonPrefix: string;
    formLabels: {
      nameLabel: string;
      namePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      serviceLabel: string;
      extraServiceOption: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButtonLabel: string;
      requiredHint: string;
      successTitle: string;
      successMessage: string;
      successWhatsappButton: string;
      successResetButton: string;
    };
  };
  footer: {
    description: string;
    navigationTitle: string;
    officeTitle: string;
    whatsappLabel: string;
    copyrightText: string;
    locationLine: string;
  };
  themeAndSeo: {
    pageTitle: string;
    metaDescription: string;
    primaryColor: string;
    accentColor: string;
    direction: 'ltr' | 'rtl';
  };
}

export const DEFAULT_SITE_CONTENT: SiteContent = {
  general: {
    brandName: 'Harborway Logistics',
    legalName: 'Harborway for Logistics Services',
    tagline: 'Nasr City, Cairo, Egypt',
    logoDataUri: LOGO_DATA_URI,
    navLinks: [
      {id: 'nav-services', label: 'Services', href: '#services'},
      {id: 'nav-why', label: 'Why Harborway', href: '#why-harborway'},
      {id: 'nav-process', label: 'Process', href: '#process'},
      {id: 'nav-industries', label: 'Industries', href: '#industries'},
      {id: 'nav-about', label: 'About', href: '#about'},
    ],
    headerCtaLabel: 'Request a Quote',
    floatingWhatsappLabel: 'WhatsApp',
  },
  hero: {
    eyebrow: 'Harborway for Logistics Services · Nasr City, Cairo, Egypt',
    headline: 'Disciplined Freight, Customs, and Supply Chain Execution Across Egypt.',
    description:
      'Harborway Logistics coordinates sea and air freight forwarding, Egyptian customs clearance, structured warehousing, and inland transport from a single operational desk in Cairo.',
    primaryCtaLabel: 'Request a Quote',
    secondaryCtaPrefix: 'WhatsApp Desk:',
  },
  services: {
    eyebrow: 'Core Capabilities',
    title: 'Integrated Logistics Services Built for Commercial Cargo',
    description:
      'Five coordinated service lines covering international port arrival, regulatory clearance, inventory storage, and domestic distribution across Egypt.',
    bannerSubtitle: 'End-to-End Integration',
    bannerCtaLabel: 'Discuss Your Cargo',
    items: [
      {
        id: 'svc-freight',
        title: 'Freight Forwarding',
        description:
          'Structured ocean (FCL and LCL) and air cargo forwarding connecting Egyptian ports and airports with international trade corridors.',
        iconName: 'Ship',
        highlights: ['Sea FCL / LCL', 'Air Freight', 'Carrier Scheduling'],
        imageUrl: '/src/assets/images/freight_forwarding_vessel_1796223728307.jpg',
      },
      {
        id: 'svc-customs',
        title: 'Customs Clearance',
        description:
          'Pre-arrival document review, HS tariff classification, and regulatory port clearance coordination designed to reduce terminal dwell time.',
        iconName: 'FileCheck2',
        highlights: ['Import & Export', 'ACI & Port Filing', 'Duty Coordination'],
      },
      {
        id: 'svc-inland',
        title: 'Inland Transport',
        description:
          'Point-to-point container haulage and commercial trucking linking Mediterranean and Red Sea gateways directly with Cairo and regional industrial zones.',
        iconName: 'Truck',
        highlights: ['Container Haulage', 'Box & Flatbed', 'Port-to-Door'],
      },
      {
        id: 'svc-warehousing',
        title: 'Warehousing & Distribution',
        description:
          'Controlled pallet storage, receiving inspection, cargo consolidation, and scheduled outbound fulfillment tailored to commercial inventory cycles.',
        iconName: 'Warehouse',
        highlights: ['Pallet Storage', 'Order Picking', 'Regional Dispatch'],
        imageUrl: '/src/assets/images/warehousing_distribution_1796223727806.jpg',
      },
      {
        id: 'svc-supply-chain',
        title: 'Supply Chain Solutions',
        description:
          'Unified planning that ties overseas freight booking, customs documentation, buffer warehousing, and last-mile inland delivery into a single accountable operational flow.',
        iconName: 'Network',
        highlights: ['Route Engineering', 'Vendor Consolidation', 'Single-Desk Control'],
      },
    ],
  },
  whyUs: {
    eyebrow: 'Why Harborway',
    title: 'Accountable Execution at Every Handoff',
    description:
      'Commercial cargo delays usually happen between handoffs—between forwarder, customs broker, and inland carrier. We unify those stages under one disciplined workflow.',
    pillars: [
      {
        id: 'why-reliability',
        title: 'Operational Reliability',
        description:
          'Disciplined booking confirmations, realistic transit schedules, and proactive exception handling from port of origin to warehouse gate.',
        iconName: 'CheckCircle2',
      },
      {
        id: 'why-tracking',
        title: 'Structured Shipment Tracking',
        description:
          'Clear milestone updates at vessel departure, arrival notice, customs inspection, release, and inland dispatch.',
        iconName: 'Compass',
      },
      {
        id: 'why-compliance',
        title: 'Regulatory Compliance',
        description:
          'Thorough pre-arrival inspection of commercial invoices, packing lists, certificates of origin, and customs declarations.',
        iconName: 'ShieldCheck',
      },
      {
        id: 'why-team',
        title: 'Experienced Cairo Team',
        description:
          'Accountable logistics coordinators in Nasr City managing carrier communication, port clearance, and domestic haulage under one desk.',
        iconName: 'Users',
      },
    ],
    stats: [
      {
        id: 'stat-disciplines',
        value: '05',
        label: 'Core Logistics Disciplines',
        detail: 'Freight, Customs, Warehousing, Inland & Supply Chain',
      },
      {
        id: 'stat-protocol',
        value: '04-Step',
        label: 'Structured Execution Protocol',
        detail: 'Brief, Proposal, Clearance & Final Delivery',
      },
      {
        id: 'stat-audit',
        value: '100%',
        label: 'Pre-Arrival Document Audit',
        detail: 'Verified prior to port arrival & customs filing',
      },
      {
        id: 'stat-desk',
        value: '1 Desk',
        label: 'Single-Point Cairo Coordination',
        detail: 'Direct operations line from Nasr City HQ',
      },
    ],
  },
  process: {
    eyebrow: 'How It Works',
    title: 'Four Structured Stages from Inquiry to Delivery',
    description:
      'Every commercial consignment follows a transparent sequence so procurement and operations teams maintain full visibility.',
    steps: [
      {
        id: 'step-1',
        title: 'Inquiry & Cargo Brief',
        description:
          'Submit shipment origin, destination, cargo type, weight or container volume, and target delivery window through our inquiry form or WhatsApp desk.',
      },
      {
        id: 'step-2',
        title: 'Route & Rate Proposal',
        description:
          'Our Cairo operations team prepares a clear cost breakdown covering freight routing, port charges, customs requirements, and inland haulage.',
      },
      {
        id: 'step-3',
        title: 'Clearance & Transit',
        description:
          'We verify shipping documents prior to arrival, manage customs procedures upon docking, and share milestone updates throughout transit.',
      },
      {
        id: 'step-4',
        title: 'Final Delivery & Handover',
        description:
          'Released cargo is transferred into warehousing or dispatched directly by inland fleet to your designated facility with signed delivery confirmation.',
      },
    ],
  },
  industries: {
    eyebrow: 'Industries Served',
    title: 'Tailored Cargo Handling Across Core Commercial Sectors',
    description:
      "Different commodities demand specific documentation, port clearance pacing, and transport equipment. Our operations desk adapts to each sector's compliance profile.",
    items: [
      {
        id: 'ind-manufacturing',
        name: 'Industrial & Manufacturing',
        detail: 'Machinery, raw materials, production inputs, and spare equipment imports.',
        iconName: 'Cog',
      },
      {
        id: 'ind-retail',
        name: 'Retail & Consumer Goods',
        detail: 'Palletized commercial stock, replenishment inventory, and regional distribution.',
        iconName: 'Package',
      },
      {
        id: 'ind-construction',
        name: 'Construction & Infrastructure',
        detail: 'Building materials, steel profiles, fixtures, and project site deliveries.',
        iconName: 'HardHat',
      },
      {
        id: 'ind-healthcare',
        name: 'Healthcare & Medical Supplies',
        detail: 'Time-sensitive medical consumables and laboratory equipment handling.',
        iconName: 'Pill',
      },
      {
        id: 'ind-automotive',
        name: 'Automotive & Components',
        detail: 'Aftermarket parts, tires, assemblies, and structured warehouse fulfillment.',
        iconName: 'Building2',
      },
      {
        id: 'ind-agriculture',
        name: 'Food & Agricultural Trade',
        detail: 'Packaged food ingredients, dry commodities, and export-bound agricultural goods.',
        iconName: 'Sprout',
      },
    ],
  },
  about: {
    eyebrow: 'About Harborway',
    title: 'Egyptian Logistics Execution Headquartered in Nasr City, Cairo',
    paragraphs: [
      'Harborway for Logistics Services (Harborway Logistics) is an Egyptian B2B logistics company operating from Cairo. We serve importers, exporters, manufacturers, and commercial distributors seeking dependable coordination across international freight, customs clearance, warehousing, and inland transport.',
      'Rather than treating freight booking, port clearance, and domestic trucking as disconnected transactions, our team manages the full chain with clear paperwork standards, proactive schedule communication, and direct accountability.',
    ],
    hqTitle: 'Cairo Operations Headquarters',
    whatsappDeskLabel: 'Direct WhatsApp Operations Desk',
    whatsappDeskNote: 'Clicking opens WhatsApp directly with our Cairo team.',
    ctaLabel: 'Submit a Business Inquiry',
  },
  contact: {
    eyebrow: 'Contact Us',
    title: 'Request a Commercial Quote or Operational Consultation',
    description:
      'Share your shipment details with Harborway for Logistics Services and the Harborway team will follow up.',
    phone: '01102888610',
    email: 'info@harborwaylogistics.com',
    emails: [
      {label: 'General', address: 'info@harborwaylogistics.com'},
      {label: 'Sales', address: 'sales1@harborwaylogistics.com'},
      {label: 'Operations', address: 'operations@harborwaylogistics.com'},
      {label: 'Management', address: 'ceo@harborwaylogistics.com'},
      {label: 'Accounts', address: 'accountant@harborwaylogistics.com'},
    ],
    address: '57 Hassan El-Sherif St, 8th District, Nasr City, Cairo, Egypt',
    workingHours: '',
    officeCardTitle: 'Cairo Head Office',
    phoneCardTitle: 'Phone & Direct WhatsApp',
    phoneCardNote: 'Opens a direct WhatsApp conversation with our desk.',
    emailCardTitle: 'Commercial Inquiries Email',
    hoursCardTitle: 'Working Hours',
    whatsappButtonPrefix: 'Message on WhatsApp',
    formLabels: {
      nameLabel: 'Full Name',
      namePlaceholder: 'Karim Mansour',
      companyLabel: 'Company',
      companyPlaceholder: 'Company Name',
      emailLabel: 'Business Email',
      emailPlaceholder: 'name@company.com',
      phoneLabel: 'Phone / WhatsApp',
      phonePlaceholder: '+20 100 000 0000',
      serviceLabel: 'Required Service',
      extraServiceOption: 'Integrated End-to-End Logistics',
      messageLabel: 'Shipment or Inquiry Details',
      messagePlaceholder:
        'Specify origin port/city, destination, commodity type, and estimated volume or container size...',
      submitButtonLabel: 'Send via WhatsApp',
      requiredHint: 'All fields marked with * are required.',
      successTitle: 'Business Inquiry Received',
      successMessage:
        'Thank you for reaching out to Harborway for Logistics Services. Your commercial brief has been prepared—for immediate coordination, continue directly on WhatsApp.',
      successWhatsappButton: 'Continue on WhatsApp',
      successResetButton: 'Send Another Inquiry',
    },
  },
  footer: {
    description:
      'Harborway for Logistics Services delivers freight forwarding, customs clearance, warehousing and distribution, inland transport, and end-to-end supply chain coordination from Cairo, Egypt.',
    navigationTitle: 'Navigation',
    officeTitle: 'Cairo Head Office',
    whatsappLabel: 'WhatsApp Direct',
    copyrightText: 'Harborway for Logistics Services. All rights reserved.',
    locationLine: 'Nasr City, Cairo, Egypt',
  },
  themeAndSeo: {
    pageTitle: 'Harborway Logistics | Harborway for Logistics Services — Cairo, Egypt',
    metaDescription:
      'Harborway for Logistics Services provides B2B freight forwarding, customs clearance, warehousing and distribution, inland transport, and supply chain solutions from Nasr City, Cairo.',
    primaryColor: '#0B1F3A',
    accentColor: '#9B1B30',
    direction: 'ltr',
  },
};

export function formatWhatsAppUrl(phone: string): string {
  let digits = (phone || '').replace(/\D/g, '');
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
  }
  if (digits.startsWith('0')) {
    digits = `20${digits.slice(1)}`;
  } else if (digits && !digits.startsWith('20') && digits.length <= 10) {
    digits = `20${digits}`;
  }
  if (!digits) {
    digits = '201102888610';
  }
  return `https://wa.me/${digits}`;
}

export function darkenHex(hex: string, amount = 0.22): string {
  const clean = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return hex;
  const num = parseInt(clean, 16);
  const r = Math.max(0, Math.round(((num >> 16) & 255) * (1 - amount)));
  const g = Math.max(0, Math.round(((num >> 8) & 255) * (1 - amount)));
  const b = Math.max(0, Math.round((num & 255) * (1 - amount)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function cloneSiteContent(content: SiteContent): SiteContent {
  return JSON.parse(JSON.stringify(content)) as SiteContent;
}

function asIconName(val: unknown, fallback: IconName): IconName {
  if (typeof val === 'string' && ICON_NAME_OPTIONS.includes(val as IconName)) {
    return val as IconName;
  }
  return fallback;
}

function asString(val: unknown, fallback: string): string {
  return typeof val === 'string' ? val : fallback;
}

export function normalizeSiteContent(raw: unknown): SiteContent {
  if (!raw || typeof raw !== 'object') {
    return cloneSiteContent(DEFAULT_SITE_CONTENT);
  }
  const src = raw as Record<string, any>;
  const def = DEFAULT_SITE_CONTENT;

  return {
    general: {
      brandName: asString(src.general?.brandName, def.general.brandName),
      legalName: asString(src.general?.legalName, def.general.legalName),
      tagline: asString(src.general?.tagline, def.general.tagline),
      logoDataUri:
        typeof src.general?.logoDataUri === 'string' && src.general.logoDataUri.length > 0
          ? src.general.logoDataUri
          : def.general.logoDataUri,
      navLinks: Array.isArray(src.general?.navLinks)
        ? src.general.navLinks.map((n: any, idx: number) => ({
            id: asString(n?.id, `nav-${idx}`),
            label: asString(n?.label, 'Link'),
            href: asString(n?.href, '#top'),
          }))
        : cloneSiteContent(def).general.navLinks,
      headerCtaLabel: asString(src.general?.headerCtaLabel, def.general.headerCtaLabel),
      floatingWhatsappLabel: asString(
        src.general?.floatingWhatsappLabel,
        def.general.floatingWhatsappLabel
      ),
    },
    hero: {
      eyebrow: asString(src.hero?.eyebrow, def.hero.eyebrow),
      headline: asString(src.hero?.headline, def.hero.headline),
      description: asString(src.hero?.description, def.hero.description),
      primaryCtaLabel: asString(src.hero?.primaryCtaLabel, def.hero.primaryCtaLabel),
      secondaryCtaPrefix: asString(src.hero?.secondaryCtaPrefix, def.hero.secondaryCtaPrefix),
    },
    services: {
      eyebrow: asString(src.services?.eyebrow, def.services.eyebrow),
      title: asString(src.services?.title, def.services.title),
      description: asString(src.services?.description, def.services.description),
      bannerSubtitle: asString(src.services?.bannerSubtitle, def.services.bannerSubtitle),
      bannerCtaLabel: asString(src.services?.bannerCtaLabel, def.services.bannerCtaLabel),
      items: Array.isArray(src.services?.items)
        ? src.services.items.map((item: any, idx: number) => ({
            id: asString(item?.id, `svc-${idx}`),
            title: asString(item?.title, `Service ${idx + 1}`),
            description: asString(item?.description, ''),
            iconName: asIconName(item?.iconName, 'Ship'),
            highlights: Array.isArray(item?.highlights)
              ? item.highlights.filter((h: unknown): h is string => typeof h === 'string')
              : [],
            imageUrl: typeof item?.imageUrl === 'string' ? item.imageUrl : undefined,
          }))
        : cloneSiteContent(def).services.items,
    },
    whyUs: {
      eyebrow: asString(src.whyUs?.eyebrow, def.whyUs.eyebrow),
      title: asString(src.whyUs?.title, def.whyUs.title),
      description: asString(src.whyUs?.description, def.whyUs.description),
      pillars: Array.isArray(src.whyUs?.pillars)
        ? src.whyUs.pillars.map((p: any, idx: number) => ({
            id: asString(p?.id, `why-${idx}`),
            title: asString(p?.title, `Pillar ${idx + 1}`),
            description: asString(p?.description, ''),
            iconName: asIconName(p?.iconName, 'CheckCircle2'),
          }))
        : cloneSiteContent(def).whyUs.pillars,
      stats: Array.isArray(src.whyUs?.stats)
        ? src.whyUs.stats.map((s: any, idx: number) => ({
            id: asString(s?.id, `stat-${idx}`),
            value: asString(s?.value, '00'),
            label: asString(s?.label, 'Metric'),
            detail: asString(s?.detail, ''),
          }))
        : cloneSiteContent(def).whyUs.stats,
    },
    process: {
      eyebrow: asString(src.process?.eyebrow, def.process.eyebrow),
      title: asString(src.process?.title, def.process.title),
      description: asString(src.process?.description, def.process.description),
      steps: Array.isArray(src.process?.steps)
        ? src.process.steps.map((st: any, idx: number) => ({
            id: asString(st?.id, `step-${idx}`),
            title: asString(st?.title, `Step ${idx + 1}`),
            description: asString(st?.description, ''),
          }))
        : cloneSiteContent(def).process.steps,
    },
    industries: {
      eyebrow: asString(src.industries?.eyebrow, def.industries.eyebrow),
      title: asString(src.industries?.title, def.industries.title),
      description: asString(src.industries?.description, def.industries.description),
      items: Array.isArray(src.industries?.items)
        ? src.industries.items.map((ind: any, idx: number) => ({
            id: asString(ind?.id, `ind-${idx}`),
            name: asString(ind?.name, `Sector ${idx + 1}`),
            detail: asString(ind?.detail, ''),
            iconName: asIconName(ind?.iconName, 'Building2'),
          }))
        : cloneSiteContent(def).industries.items,
    },
    about: {
      eyebrow: asString(src.about?.eyebrow, def.about.eyebrow),
      title: asString(src.about?.title, def.about.title),
      paragraphs: Array.isArray(src.about?.paragraphs)
        ? src.about.paragraphs.filter((p: unknown): p is string => typeof p === 'string')
        : cloneSiteContent(def).about.paragraphs,
      hqTitle: asString(src.about?.hqTitle, def.about.hqTitle),
      whatsappDeskLabel: asString(src.about?.whatsappDeskLabel, def.about.whatsappDeskLabel),
      whatsappDeskNote: asString(src.about?.whatsappDeskNote, def.about.whatsappDeskNote),
      ctaLabel: asString(src.about?.ctaLabel, def.about.ctaLabel),
    },
    contact: {
      eyebrow: asString(src.contact?.eyebrow, def.contact.eyebrow),
      title: asString(src.contact?.title, def.contact.title),
      description: asString(src.contact?.description, def.contact.description),
      phone: asString(src.contact?.phone, def.contact.phone),
      email: asString(src.contact?.email, def.contact.email),
      emails: Array.isArray(src.contact?.emails)
        ? src.contact.emails
            .map((item: any) => ({
              label: asString(item?.label, ''),
              address: asString(item?.address, ''),
            }))
            .filter((item: {address: string}) => item.address.trim().length > 0)
        : cloneSiteContent(def).contact.emails,
      address: asString(src.contact?.address, def.contact.address),
      workingHours: asString(src.contact?.workingHours, def.contact.workingHours),
      officeCardTitle: asString(src.contact?.officeCardTitle, def.contact.officeCardTitle),
      phoneCardTitle: asString(src.contact?.phoneCardTitle, def.contact.phoneCardTitle),
      phoneCardNote: asString(src.contact?.phoneCardNote, def.contact.phoneCardNote),
      emailCardTitle: asString(src.contact?.emailCardTitle, def.contact.emailCardTitle),
      hoursCardTitle: asString(src.contact?.hoursCardTitle, def.contact.hoursCardTitle),
      whatsappButtonPrefix: asString(
        src.contact?.whatsappButtonPrefix,
        def.contact.whatsappButtonPrefix
      ),
      formLabels: {
        nameLabel: asString(src.contact?.formLabels?.nameLabel, def.contact.formLabels.nameLabel),
        namePlaceholder: asString(
          src.contact?.formLabels?.namePlaceholder,
          def.contact.formLabels.namePlaceholder
        ),
        companyLabel: asString(
          src.contact?.formLabels?.companyLabel,
          def.contact.formLabels.companyLabel
        ),
        companyPlaceholder: asString(
          src.contact?.formLabels?.companyPlaceholder,
          def.contact.formLabels.companyPlaceholder
        ),
        emailLabel: asString(src.contact?.formLabels?.emailLabel, def.contact.formLabels.emailLabel),
        emailPlaceholder: asString(
          src.contact?.formLabels?.emailPlaceholder,
          def.contact.formLabels.emailPlaceholder
        ),
        phoneLabel: asString(src.contact?.formLabels?.phoneLabel, def.contact.formLabels.phoneLabel),
        phonePlaceholder: asString(
          src.contact?.formLabels?.phonePlaceholder,
          def.contact.formLabels.phonePlaceholder
        ),
        serviceLabel: asString(
          src.contact?.formLabels?.serviceLabel,
          def.contact.formLabels.serviceLabel
        ),
        extraServiceOption: asString(
          src.contact?.formLabels?.extraServiceOption,
          def.contact.formLabels.extraServiceOption
        ),
        messageLabel: asString(
          src.contact?.formLabels?.messageLabel,
          def.contact.formLabels.messageLabel
        ),
        messagePlaceholder: asString(
          src.contact?.formLabels?.messagePlaceholder,
          def.contact.formLabels.messagePlaceholder
        ),
        submitButtonLabel: asString(
          src.contact?.formLabels?.submitButtonLabel,
          def.contact.formLabels.submitButtonLabel
        ),
        requiredHint: asString(
          src.contact?.formLabels?.requiredHint,
          def.contact.formLabels.requiredHint
        ),
        successTitle: asString(
          src.contact?.formLabels?.successTitle,
          def.contact.formLabels.successTitle
        ),
        successMessage: asString(
          src.contact?.formLabels?.successMessage,
          def.contact.formLabels.successMessage
        ),
        successWhatsappButton: asString(
          src.contact?.formLabels?.successWhatsappButton,
          def.contact.formLabels.successWhatsappButton
        ),
        successResetButton: asString(
          src.contact?.formLabels?.successResetButton,
          def.contact.formLabels.successResetButton
        ),
      },
    },
    footer: {
      description: asString(src.footer?.description, def.footer.description),
      navigationTitle: asString(src.footer?.navigationTitle, def.footer.navigationTitle),
      officeTitle: asString(src.footer?.officeTitle, def.footer.officeTitle),
      whatsappLabel: asString(src.footer?.whatsappLabel, def.footer.whatsappLabel),
      copyrightText: asString(src.footer?.copyrightText, def.footer.copyrightText),
      locationLine: asString(src.footer?.locationLine, def.footer.locationLine),
    },
    themeAndSeo: {
      pageTitle: asString(src.themeAndSeo?.pageTitle, def.themeAndSeo.pageTitle),
      metaDescription: asString(src.themeAndSeo?.metaDescription, def.themeAndSeo.metaDescription),
      primaryColor: asString(src.themeAndSeo?.primaryColor, def.themeAndSeo.primaryColor),
      accentColor: asString(src.themeAndSeo?.accentColor, def.themeAndSeo.accentColor),
      direction: src.themeAndSeo?.direction === 'rtl' ? 'rtl' : 'ltr',
    },
  };
}

import {useCallback, useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ServicesSection} from './components/ServicesSection';
import {WhyHarborwaySection} from './components/WhyHarborwaySection';
import {HowItWorksSection} from './components/HowItWorksSection';
import {IndustriesAboutSection} from './components/IndustriesAboutSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {HiddenDashboardModal} from './components/HiddenDashboardModal';
import {
  clearLocalAnalytics,
  getLocalAnalyticsState,
  incrementPageVisit,
  incrementTotalClicks,
  type InquiryRecord,
  type LocalAnalyticsState,
} from './lib/analyticsStorage';
import {LOGO_DATA_URI} from './assets/logoData';

const TRIGGER_THRESHOLD = 20;
const TOAST_START_AT = 16;

export default function App() {
  const [analytics, setAnalytics] = useState<LocalAnalyticsState>(() => getLocalAnalyticsState());
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const hasCountedVisit = useRef(false);
  const sessionClickProgress = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  // Set favicon at runtime from LOGO_DATA_URI
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.type = 'image/jpeg';
    link.href = LOGO_DATA_URI;
  }, []);

  // Increment page visit once per mount
  useEffect(() => {
    if (hasCountedVisit.current) return;
    hasCountedVisit.current = true;
    const updated = incrementPageVisit();
    setAnalytics(updated);
  }, []);

  const showHintToast = useCallback((remaining: number) => {
    setToastMessage(
      remaining === 1 ? '1 more click to open local view' : `${remaining} more clicks to open local view`
    );
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  // Global click counter (20 clicks anywhere opens the hidden browser-only dashboard)
  useEffect(() => {
    const handleDocumentClick = () => {
      if (dashboardOpen) return;

      const updatedTotalClicks = incrementTotalClicks();
      setAnalytics((prev) => ({
        ...prev,
        totalClicks: updatedTotalClicks,
      }));

      sessionClickProgress.current += 1;
      const count = sessionClickProgress.current;

      if (count >= TOAST_START_AT && count < TRIGGER_THRESHOLD) {
        showHintToast(TRIGGER_THRESHOLD - count);
      } else if (count >= TRIGGER_THRESHOLD) {
        sessionClickProgress.current = 0;
        setToastMessage(null);
        if (toastTimerRef.current !== null) {
          window.clearTimeout(toastTimerRef.current);
        }
        setAnalytics(getLocalAnalyticsState());
        setDashboardOpen(true);
      }
    };

    document.addEventListener('click', handleDocumentClick);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, [dashboardOpen, showHintToast]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleInquirySaved = useCallback((record: InquiryRecord) => {
    setAnalytics((prev) => ({
      ...prev,
      inquiries: [record, ...prev.inquiries],
    }));
  }, []);

  const handleClearLocalData = useCallback(() => {
    const cleared = clearLocalAnalytics();
    sessionClickProgress.current = 0;
    setAnalytics(cleared);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      <Header />

      <main className="flex-1">
        <Hero />
        <ServicesSection />
        <WhyHarborwaySection />
        <HowItWorksSection />
        <IndustriesAboutSection />
        <ContactSection onInquirySaved={handleInquirySaved} />
      </main>

      <Footer />
      <FloatingWhatsApp />

      {/* Subtle Toast Near 20-Click Threshold */}
      <AnimatePresence>
        {toastMessage && !dashboardOpen && (
          <motion.div
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 8}}
            transition={{duration: 0.16}}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 left-5 z-40 px-3.5 py-2 text-xs font-medium text-white bg-[#0B1F3A]/95 border border-white/15 rounded-md shadow-md pointer-events-none"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden Browser-Only Dashboard */}
      <HiddenDashboardModal
        isOpen={dashboardOpen}
        analytics={analytics}
        onClose={() => setDashboardOpen(false)}
        onClearData={handleClearLocalData}
      />
    </div>
  );
}

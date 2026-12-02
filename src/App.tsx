import {useCallback, useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  cloneSiteContent,
  darkenHex,
  DEFAULT_SITE_CONTENT,
  type SiteContent,
} from './lib/siteContent';
import {loadLiveSiteContent} from './lib/githubApi';
import {SiteView} from './components/SiteView';
import {ContentEditorDashboard} from './components/ContentEditorDashboard';

const TRIGGER_THRESHOLD = 20;
const TOAST_START_AT = 16;

export default function App() {
  const [publishedContent, setPublishedContent] = useState<SiteContent>(() =>
    cloneSiteContent(DEFAULT_SITE_CONTENT)
  );
  const [draftContent, setDraftContent] = useState<SiteContent>(() =>
    cloneSiteContent(DEFAULT_SITE_CONTENT)
  );
  const [editorOpen, setEditorOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const sessionClickProgress = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  const activeContent = editorOpen ? draftContent : publishedContent;

  // Load live content silently in background on mount (GitHub API -> ./content.json -> defaults)
  useEffect(() => {
    let cancelled = false;
    loadLiveSiteContent().then((loaded) => {
      if (cancelled) return;
      setPublishedContent(loaded);
      setDraftContent(cloneSiteContent(loaded));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync runtime favicon, document title, meta description, direction, and theme CSS vars
  useEffect(() => {
    const {logoDataUri} = activeContent.general;
    if (logoDataUri) {
      let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.type = logoDataUri.startsWith('data:image/png') ? 'image/png' : 'image/jpeg';
      link.href = logoDataUri;
    }

    document.title = activeContent.themeAndSeo.pageTitle;
    document.documentElement.dir = activeContent.themeAndSeo.direction;

    const descMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descMeta) descMeta.content = activeContent.themeAndSeo.metaDescription;

    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = activeContent.themeAndSeo.pageTitle;

    const ogDesc = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = activeContent.themeAndSeo.metaDescription;

    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--hw-primary', activeContent.themeAndSeo.primaryColor);
    rootStyle.setProperty(
      '--hw-primary-dark',
      darkenHex(activeContent.themeAndSeo.primaryColor, 0.3)
    );
    rootStyle.setProperty('--hw-accent', activeContent.themeAndSeo.accentColor);
    rootStyle.setProperty(
      '--hw-accent-hover',
      darkenHex(activeContent.themeAndSeo.accentColor, 0.18)
    );
  }, [activeContent]);

  const showHintToast = useCallback((remaining: number) => {
    setToastMessage(
      remaining === 1 ? '1 more click to open editor' : `${remaining} more clicks to open editor`
    );
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  // Global 20-click trigger (no visit or click stats stored)
  useEffect(() => {
    const handleDocumentClick = () => {
      if (editorOpen) return;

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
        setEditorOpen(true);
      }
    };

    document.addEventListener('click', handleDocumentClick);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, [editorOpen, showHintToast]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <>
      <SiteView content={activeContent} />

      {/* Subtle Toast Near 20-Click Threshold */}
      <AnimatePresence>
        {toastMessage && !editorOpen && (
          <motion.div
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 8}}
            transition={{duration: 0.16}}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 start-5 z-40 px-3.5 py-2 text-xs font-medium text-white bg-[var(--hw-primary)]/95 border border-white/15 rounded-md shadow-md pointer-events-none"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden Full-Screen Content Editor */}
      <ContentEditorDashboard
        isOpen={editorOpen}
        draft={draftContent}
        publishedContent={publishedContent}
        onDraftChange={setDraftContent}
        onPublishedSuccess={(next) => {
          setPublishedContent(next);
          setDraftContent(cloneSiteContent(next));
        }}
        onClose={() => setEditorOpen(false)}
      />
    </>
  );
}

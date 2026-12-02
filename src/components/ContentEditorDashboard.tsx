import {useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent} from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Trash2,
  Undo2,
  Upload,
  X,
} from 'lucide-react';
import {
  cloneSiteContent,
  DEFAULT_SITE_CONTENT,
  formatWhatsAppUrl,
  ICON_NAME_OPTIONS,
  type IconName,
  type SiteContent,
} from '../lib/siteContent';
import {
  clearStoredGitHubToken,
  getStoredGitHubToken,
  GITHUB_REPO_NAME,
  GITHUB_REPO_OWNER,
  publishSiteContentToGitHub,
  resizeLogoImageToDataUri,
  setStoredGitHubToken,
  validateGitHubToken,
} from '../lib/githubApi';
import {SiteView} from './SiteView';

type EditorSectionId =
  | 'general'
  | 'hero'
  | 'services'
  | 'whyUs'
  | 'process'
  | 'industries'
  | 'about'
  | 'contact'
  | 'footer'
  | 'themeAndSeo';

const SIDEBAR_SECTIONS: {id: EditorSectionId; label: string}[] = [
  {id: 'general', label: 'General and Brand'},
  {id: 'hero', label: 'Hero'},
  {id: 'services', label: 'Services'},
  {id: 'whyUs', label: 'Why Us'},
  {id: 'process', label: 'Process'},
  {id: 'industries', label: 'Industries'},
  {id: 'about', label: 'About'},
  {id: 'contact', label: 'Contact'},
  {id: 'footer', label: 'Footer'},
  {id: 'themeAndSeo', label: 'Theme and SEO'},
];

interface ContentEditorDashboardProps {
  isOpen: boolean;
  draft: SiteContent;
  publishedContent: SiteContent;
  onDraftChange: (next: SiteContent) => void;
  onPublishedSuccess: (next: SiteContent) => void;
  onClose: () => void;
}

function reorderList<T>(list: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  const [moved] = copy.splice(index, 1);
  copy.splice(target, 0, moved);
  return copy;
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function ContentEditorDashboard({
  isOpen,
  draft,
  publishedContent,
  onDraftChange,
  onPublishedSuccess,
  onClose,
}: ContentEditorDashboardProps) {
  const [activeSection, setActiveSection] = useState<EditorSectionId>('general');
  const [showSplitPreview, setShowSplitPreview] = useState(true);
  const [peekBehind, setPeekBehind] = useState(false);

  // GitHub PAT Auth state (localStorage only)
  const [token, setToken] = useState<string>(() => getStoredGitHubToken());
  const [tokenInput, setTokenInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authChecking, setAuthChecking] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Publish / Action feedback state
  const [publishState, setPublishState] = useState<{
    status: 'idle' | 'saving' | 'published' | 'error';
    message?: string;
    isConflict?: boolean;
  }>({status: 'idle'});
  const [logoUploadError, setLogoUploadError] = useState<string | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const hasUnsavedChanges = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(publishedContent),
    [draft, publishedContent]
  );

  // Verify stored token whenever dashboard opens
  useEffect(() => {
    if (!isOpen) return;
    const saved = getStoredGitHubToken();
    if (!saved) {
      setIsAuthenticated(false);
      return;
    }

    let cancelled = false;
    setAuthChecking(true);
    setAuthError(null);
    validateGitHubToken(saved).then((res) => {
      if (cancelled) return;
      setAuthChecking(false);
      if (res.valid) {
        setToken(saved);
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
        setAuthError(res.message);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  // Escape closes modal
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleConnectToken = async (e: FormEvent) => {
    e.preventDefault();
    setAuthChecking(true);
    setAuthError(null);
    const result = await validateGitHubToken(tokenInput);
    setAuthChecking(false);
    if (result.valid) {
      const cleaned = tokenInput.trim();
      setStoredGitHubToken(cleaned);
      setToken(cleaned);
      setTokenInput('');
      setIsAuthenticated(true);
      setPublishState({status: 'idle'});
    } else {
      setIsAuthenticated(false);
      setAuthError(result.message);
    }
  };

  const handleSignOut = () => {
    clearStoredGitHubToken();
    setToken('');
    setTokenInput('');
    setIsAuthenticated(false);
    setAuthError(null);
    setPublishState({status: 'idle'});
  };

  const handlePublish = async (retryOnConflict = true) => {
    if (!isAuthenticated || !token) return;
    setPublishState({status: 'saving', message: 'Committing public/content.json to GitHub...'});
    const res = await publishSiteContentToGitHub(token, draft, retryOnConflict);
    if (res.ok) {
      onPublishedSuccess(cloneSiteContent(draft));
      setPublishState({status: 'published', message: res.message});
    } else {
      if (res.status === 401) {
        setIsAuthenticated(false);
      }
      setPublishState({
        status: 'error',
        message: res.message,
        isConflict: res.isConflict,
      });
    }
  };

  const handleDiscard = () => {
    onDraftChange(cloneSiteContent(publishedContent));
    setPublishState({status: 'idle'});
    setConfirmResetOpen(false);
  };

  const handleResetToDefaults = () => {
    onDraftChange(cloneSiteContent(DEFAULT_SITE_CONTENT));
    setConfirmResetOpen(false);
    setPublishState({status: 'idle'});
  };

  const handleExportJson = () => {
    const json = JSON.stringify(draft, null, 2);
    const blob = new Blob([json], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'content.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleLogoFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoUploadError(null);
    try {
      const dataUri = await resizeLogoImageToDataUri(file, 400);
      onDraftChange({
        ...draft,
        general: {...draft.general, logoDataUri: dataUri},
      });
    } catch (err) {
      setLogoUploadError(err instanceof Error ? err.message : 'Unable to process image.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const readOnly = !isAuthenticated;
  const inputCls =
    'w-full px-3 py-2 text-sm text-[#0B1F3A] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[#0B1F3A] focus:ring-1 focus:ring-[#0B1F3A] disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed';
  const labelCls = 'block text-xs font-medium text-[#0B1F3A] mb-1';
  const cardCls = 'bg-white border border-[#E2E7EF] rounded-lg p-5 space-y-4';

  // Peek-behind mode minimizes the overlay to a sleek floating bar so user sees full-page live render
  if (peekBehind) {
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className="fixed top-4 start-1/2 -translate-x-1/2 z-50 bg-[#0B1F3A] text-white border border-white/20 rounded-lg shadow-2xl px-4 py-2.5 flex items-center gap-4"
      >
        <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
          Live Site Preview Mode
        </span>
        <button
          type="button"
          onClick={() => setPeekBehind(false)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#9B1B30] hover:bg-[#7D1426] rounded-md transition-colors whitespace-nowrap"
        >
          <EyeOff className="w-3.5 h-3.5" />
          <span>Return to Editor</span>
        </button>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Harborway Site Content Editor"
      onClick={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 bg-[#F4F6F9] text-[#0B1F3A] flex flex-col overflow-hidden"
    >
      {/* Top Action Bar */}
      <header className="bg-[#0B1F3A] text-white border-b border-white/10 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="min-w-0">
            <h1 className="font-display text-sm sm:text-base font-semibold truncate">
              Harborway Content Editor
            </h1>
            <p className="text-[11px] text-white/70 truncate">
              {GITHUB_REPO_OWNER}/{GITHUB_REPO_NAME} · branch main ·{' '}
              {isAuthenticated ? (
                <span className="text-emerald-300 font-medium">Authenticated</span>
              ) : (
                <span className="text-amber-300 font-medium">Read-only (token required)</span>
              )}
              {hasUnsavedChanges ? ' · Unsaved edits' : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSplitPreview((prev) => !prev)}
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white/90 bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showSplitPreview ? 'Hide Split Preview' : 'Show Split Preview'}</span>
          </button>

          <button
            type="button"
            onClick={() => setPeekBehind(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white/90 bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Full Page</span>
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white/90 bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            disabled={readOnly || !hasUnsavedChanges || publishState.status === 'saving'}
            onClick={handleDiscard}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white/90 bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap"
          >
            <Undo2 className="w-3.5 h-3.5" />
            <span>Discard changes</span>
          </button>

          {!confirmResetOpen ? (
            <button
              type="button"
              disabled={readOnly || publishState.status === 'saving'}
              onClick={() => setConfirmResetOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white/90 bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to defaults</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5 bg-white/15 px-2 py-1 rounded-md">
              <span className="text-[11px] text-white whitespace-nowrap">Reset draft?</span>
              <button
                type="button"
                onClick={handleResetToDefaults}
                className="px-2 py-0.5 text-[11px] font-medium bg-[#9B1B30] hover:bg-[#7D1426] rounded"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="px-2 py-0.5 text-[11px] bg-white/10 hover:bg-white/20 rounded"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            disabled={readOnly || publishState.status === 'saving'}
            onClick={() => handlePublish(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#9B1B30] hover:bg-[#7D1426] disabled:opacity-45 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap"
          >
            {publishState.status === 'saving' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            <span>
              {publishState.status === 'saving' ? 'Publishing...' : 'Save and Publish'}
            </span>
          </button>

          {isAuthenticated && (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white/90 bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign out</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-white/15 hover:bg-white/25 rounded-md transition-colors whitespace-nowrap"
          >
            <X className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        </div>
      </header>

      {/* Status / Feedback Banners */}
      {publishState.status === 'published' && (
        <div className="bg-emerald-50 border-b border-emerald-200 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm text-emerald-900 shrink-0">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{publishState.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setPublishState({status: 'idle'})}
            className="text-xs font-medium underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {publishState.status === 'error' && (
        <div className="bg-red-50 border-b border-red-200 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-red-900 shrink-0">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#9B1B30] shrink-0" />
            <span>{publishState.message}</span>
          </div>
          <div className="flex items-center gap-3">
            {publishState.isConflict && (
              <button
                type="button"
                onClick={() => handlePublish(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-white bg-[#9B1B30] hover:bg-[#7D1426] rounded"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Retry Publish</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setPublishState({status: 'idle'})}
              className="text-xs font-medium underline"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Main Workspace: Sidebar + Editor Form + Optional Split Live Preview */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="lg:w-60 bg-white border-b lg:border-b-0 lg:border-e border-[#E2E7EF] shrink-0 overflow-x-auto lg:overflow-y-auto">
          <nav
            aria-label="Editor sections"
            className="flex lg:flex-col p-2 sm:p-3 gap-1 min-w-max lg:min-w-0"
          >
            {SIDEBAR_SECTIONS.map((sec) => {
              const active = sec.id === activeSection;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveSection(sec.id)}
                  className={`px-3.5 py-2 text-start text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-[#F4F6F9]'
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Form Area */}
        <div
          className={`flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 ${
            showSplitPreview ? 'xl:max-w-[560px] 2xl:max-w-[640px]' : ''
          }`}
        >
          {/* Authentication Panel (when not authenticated) */}
          {!isAuthenticated && (
            <div className="bg-white border border-[#9B1B30]/35 rounded-lg p-5 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-md bg-[#F4F6F9] border border-[#E2E7EF] flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4 text-[#9B1B30]" />
                </div>
                <div>
                  <h2 className="font-display text-sm sm:text-base font-semibold text-[#0B1F3A]">
                    Sign in with GitHub Token to Edit &amp; Publish
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Without a valid token, all fields below are <strong>read-only</strong>. Your
                    token is saved only in this browser&apos;s{' '}
                    <code className="font-mono">localStorage</code> and never stored in code or the
                    repository.
                  </p>
                </div>
              </div>

              <div className="bg-[#F4F6F9] border border-[#E2E7EF] rounded-md p-3.5 text-xs text-slate-700 space-y-1">
                <p className="font-semibold text-[#0B1F3A]">How to create your token:</p>
                <p>
                  GitHub <strong>Settings</strong> → <strong>Developer settings</strong> →{' '}
                  <strong>Fine-grained tokens</strong> → Repository access:{' '}
                  <strong>Only select repositories</strong> (<code className="font-mono">{GITHUB_REPO_OWNER}/{GITHUB_REPO_NAME}</code>) → Permissions:{' '}
                  <strong>Contents: Read and write</strong>.
                </p>
              </div>

              <form onSubmit={handleConnectToken} className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="password"
                    value={tokenInput}
                    onChange={(e) => setTokenInput(e.target.value)}
                    placeholder="github_pat_..."
                    autoComplete="off"
                    className="w-full ps-9 pe-3 py-2 text-sm text-[#0B1F3A] bg-white border border-[#E2E7EF] rounded-md focus:outline-none focus:border-[#0B1F3A]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authChecking}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0B1F3A] hover:bg-[#163258] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  {authChecking && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{authChecking ? 'Verifying...' : 'Unlock Editor'}</span>
                </button>
              </form>

              {authError && (
                <p className="text-xs text-[#9B1B30] flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{authError}</span>
                </p>
              )}
            </div>
          )}

          {/* Section 1: General and Brand */}
          {activeSection === 'general' && (
            <div className="space-y-5">
              <div className={cardCls}>
                <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                  Brand Identity
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Brand Name</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.general.brandName}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          general: {...draft.general, brandName: e.target.value},
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Legal Company Name</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.general.legalName}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          general: {...draft.general, legalName: e.target.value},
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Tagline</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.general.tagline}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        general: {...draft.general, tagline: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Header CTA Button Label</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.general.headerCtaLabel}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          general: {...draft.general, headerCtaLabel: e.target.value},
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Floating WhatsApp Button Label</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.general.floatingWhatsappLabel}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          general: {...draft.general, floatingWhatsappLabel: e.target.value},
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>

              <div className={cardCls}>
                <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                  Logo Image (Resized to max 400px)
                </h2>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="w-16 h-16 bg-[#0B1F3A] border border-[#E2E7EF] rounded-md flex items-center justify-center overflow-hidden shrink-0">
                    <img
                      src={draft.general.logoDataUri}
                      alt="Logo preview"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      disabled={readOnly}
                      onChange={handleLogoFileChange}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={readOnly}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-[#0B1F3A] hover:bg-[#163258] disabled:opacity-45 rounded-md transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload New Logo</span>
                    </button>
                    <button
                      type="button"
                      disabled={readOnly}
                      onClick={() =>
                        onDraftChange({
                          ...draft,
                          general: {
                            ...draft.general,
                            logoDataUri: DEFAULT_SITE_CONTENT.general.logoDataUri,
                          },
                        })
                      }
                      className="px-3 py-2 text-xs font-medium text-slate-700 bg-[#F4F6F9] hover:bg-[#E2E7EF] disabled:opacity-45 border border-[#E2E7EF] rounded-md transition-colors"
                    >
                      Restore Default Logo
                    </button>
                  </div>
                </div>
                {logoUploadError && <p className="text-xs text-[#9B1B30]">{logoUploadError}</p>}
              </div>

              <div className={cardCls}>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                    Navigation Links
                  </h2>
                  <button
                    type="button"
                    disabled={readOnly}
                    onClick={() =>
                      onDraftChange({
                        ...draft,
                        general: {
                          ...draft.general,
                          navLinks: [
                            ...draft.general.navLinks,
                            {id: makeId('nav'), label: 'New Link', href: '#services'},
                          ],
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-white bg-[#0B1F3A] hover:bg-[#163258] disabled:opacity-45 rounded-md"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Link</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {draft.general.navLinks.map((link, idx) => (
                    <div
                      key={link.id}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center bg-[#F4F6F9] border border-[#E2E7EF] rounded-md p-3"
                    >
                      <div className="sm:col-span-5">
                        <input
                          type="text"
                          disabled={readOnly}
                          value={link.label}
                          placeholder="Label"
                          onChange={(e) => {
                            const next = [...draft.general.navLinks];
                            next[idx] = {...link, label: e.target.value};
                            onDraftChange({...draft, general: {...draft.general, navLinks: next}});
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div className="sm:col-span-4">
                        <input
                          type="text"
                          disabled={readOnly}
                          value={link.href}
                          placeholder="#section"
                          onChange={(e) => {
                            const next = [...draft.general.navLinks];
                            next[idx] = {...link, href: e.target.value};
                            onDraftChange({...draft, general: {...draft.general, navLinks: next}});
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div className="sm:col-span-3 flex items-center justify-end gap-1">
                        <button
                          type="button"
                          disabled={readOnly || idx === 0}
                          onClick={() =>
                            onDraftChange({
                              ...draft,
                              general: {
                                ...draft.general,
                                navLinks: reorderList(draft.general.navLinks, idx, -1),
                              },
                            })
                          }
                          aria-label="Move up"
                          className="p-1.5 text-slate-600 hover:text-[#0B1F3A] disabled:opacity-30"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={readOnly || idx === draft.general.navLinks.length - 1}
                          onClick={() =>
                            onDraftChange({
                              ...draft,
                              general: {
                                ...draft.general,
                                navLinks: reorderList(draft.general.navLinks, idx, 1),
                              },
                            })
                          }
                          aria-label="Move down"
                          className="p-1.5 text-slate-600 hover:text-[#0B1F3A] disabled:opacity-30"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={readOnly || draft.general.navLinks.length <= 1}
                          onClick={() =>
                            onDraftChange({
                              ...draft,
                              general: {
                                ...draft.general,
                                navLinks: draft.general.navLinks.filter((_, i) => i !== idx),
                              },
                            })
                          }
                          aria-label="Remove"
                          className="p-1.5 text-slate-600 hover:text-[#9B1B30] disabled:opacity-30"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Section 2: Hero */}
          {activeSection === 'hero' && (
            <div className={cardCls}>
              <h2 className="font-display text-base font-semibold text-[#0B1F3A]">Hero Section</h2>
              <div>
                <label className={labelCls}>Eyebrow</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={draft.hero.eyebrow}
                  onChange={(e) =>
                    onDraftChange({...draft, hero: {...draft.hero, eyebrow: e.target.value}})
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Headline</label>
                <textarea
                  rows={2}
                  disabled={readOnly}
                  value={draft.hero.headline}
                  onChange={(e) =>
                    onDraftChange({...draft, hero: {...draft.hero, headline: e.target.value}})
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Value Proposition Paragraph</label>
                <textarea
                  rows={3}
                  disabled={readOnly}
                  value={draft.hero.description}
                  onChange={(e) =>
                    onDraftChange({...draft, hero: {...draft.hero, description: e.target.value}})
                  }
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Primary Button Label</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.hero.primaryCtaLabel}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        hero: {...draft.hero, primaryCtaLabel: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Secondary WhatsApp Button Prefix</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.hero.secondaryCtaPrefix}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        hero: {...draft.hero, secondaryCtaPrefix: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Section 3: Services */}
          {activeSection === 'services' && (
            <div className="space-y-5">
              <div className={cardCls}>
                <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                  Services Section Heading
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Eyebrow</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.services.eyebrow}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          services: {...draft.services, eyebrow: e.target.value},
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Banner Subtitle (Last Card)</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.services.bannerSubtitle}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          services: {...draft.services, bannerSubtitle: e.target.value},
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Section Title</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.services.title}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        services: {...draft.services, title: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Section Description</label>
                  <textarea
                    rows={2}
                    disabled={readOnly}
                    value={draft.services.description}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        services: {...draft.services, description: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Banner CTA Button Label</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.services.bannerCtaLabel}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        services: {...draft.services, bannerCtaLabel: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className={cardCls}>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                    Services List ({draft.services.items.length})
                  </h2>
                  <button
                    type="button"
                    disabled={readOnly}
                    onClick={() =>
                      onDraftChange({
                        ...draft,
                        services: {
                          ...draft.services,
                          items: [
                            ...draft.services.items,
                            {
                              id: makeId('svc'),
                              title: 'New Logistics Service',
                              description: 'Describe scope and execution capabilities.',
                              iconName: 'Ship',
                              highlights: ['Scope Item'],
                            },
                          ],
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-[#0B1F3A] hover:bg-[#163258] disabled:opacity-45 rounded-md"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Service</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {draft.services.items.map((item, idx) => (
                    <div
                      key={item.id}
                      className="bg-[#F4F6F9] border border-[#E2E7EF] rounded-md p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#9B1B30]">
                          Service {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={readOnly || idx === 0}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                services: {
                                  ...draft.services,
                                  items: reorderList(draft.services.items, idx, -1),
                                },
                              })
                            }
                            aria-label="Move up"
                            className="p-1.5 text-slate-600 hover:text-[#0B1F3A] disabled:opacity-30"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={readOnly || idx === draft.services.items.length - 1}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                services: {
                                  ...draft.services,
                                  items: reorderList(draft.services.items, idx, 1),
                                },
                              })
                            }
                            aria-label="Move down"
                            className="p-1.5 text-slate-600 hover:text-[#0B1F3A] disabled:opacity-30"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={readOnly || draft.services.items.length <= 1}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                services: {
                                  ...draft.services,
                                  items: draft.services.items.filter((_, i) => i !== idx),
                                },
                              })
                            }
                            aria-label="Remove service"
                            className="p-1.5 text-slate-600 hover:text-[#9B1B30] disabled:opacity-30"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className={labelCls}>Title</label>
                          <input
                            type="text"
                            disabled={readOnly}
                            value={item.title}
                            onChange={(e) => {
                              const next = [...draft.services.items];
                              next[idx] = {...item, title: e.target.value};
                              onDraftChange({
                                ...draft,
                                services: {...draft.services, items: next},
                              });
                            }}
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Icon Name</label>
                          <select
                            disabled={readOnly}
                            value={item.iconName}
                            onChange={(e) => {
                              const next = [...draft.services.items];
                              next[idx] = {...item, iconName: e.target.value as IconName};
                              onDraftChange({
                                ...draft,
                                services: {...draft.services, items: next},
                              });
                            }}
                            className={inputCls}
                          >
                            {ICON_NAME_OPTIONS.map((icon) => (
                              <option key={icon} value={icon}>
                                {icon}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className={labelCls}>Description</label>
                        <textarea
                          rows={2}
                          disabled={readOnly}
                          value={item.description}
                          onChange={(e) => {
                            const next = [...draft.services.items];
                            next[idx] = {...item, description: e.target.value};
                            onDraftChange({
                              ...draft,
                              services: {...draft.services, items: next},
                            });
                          }}
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label className={labelCls}>Highlights (comma-separated)</label>
                        <input
                          type="text"
                          disabled={readOnly}
                          value={item.highlights.join(', ')}
                          onChange={(e) => {
                            const next = [...draft.services.items];
                            next[idx] = {
                              ...item,
                              highlights: e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            };
                            onDraftChange({
                              ...draft,
                              services: {...draft.services, items: next},
                            });
                          }}
                          className={inputCls}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Section 4: Why Us */}
          {activeSection === 'whyUs' && (
            <div className="space-y-5">
              <div className={cardCls}>
                <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                  Why Harborway Heading
                </h2>
                <div>
                  <label className={labelCls}>Eyebrow</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.whyUs.eyebrow}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        whyUs: {...draft.whyUs, eyebrow: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Title</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.whyUs.title}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        whyUs: {...draft.whyUs, title: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Description</label>
                  <textarea
                    rows={2}
                    disabled={readOnly}
                    value={draft.whyUs.description}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        whyUs: {...draft.whyUs, description: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className={cardCls}>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                    Why-Us Points ({draft.whyUs.pillars.length})
                  </h2>
                  <button
                    type="button"
                    disabled={readOnly}
                    onClick={() =>
                      onDraftChange({
                        ...draft,
                        whyUs: {
                          ...draft.whyUs,
                          pillars: [
                            ...draft.whyUs.pillars,
                            {
                              id: makeId('why'),
                              title: 'New Advantage',
                              description: 'Describe operational advantage.',
                              iconName: 'CheckCircle2',
                            },
                          ],
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-[#0B1F3A] hover:bg-[#163258] disabled:opacity-45 rounded-md"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Point</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {draft.whyUs.pillars.map((pillar, idx) => (
                    <div
                      key={pillar.id}
                      className="bg-[#F4F6F9] border border-[#E2E7EF] rounded-md p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-medium text-[#9B1B30]">
                          Point {idx + 1}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={readOnly || idx === 0}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                whyUs: {
                                  ...draft.whyUs,
                                  pillars: reorderList(draft.whyUs.pillars, idx, -1),
                                },
                              })
                            }
                            className="p-1 text-slate-600 hover:text-[#0B1F3A] disabled:opacity-30"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={readOnly || idx === draft.whyUs.pillars.length - 1}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                whyUs: {
                                  ...draft.whyUs,
                                  pillars: reorderList(draft.whyUs.pillars, idx, 1),
                                },
                              })
                            }
                            className="p-1 text-slate-600 hover:text-[#0B1F3A] disabled:opacity-30"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={readOnly || draft.whyUs.pillars.length <= 1}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                whyUs: {
                                  ...draft.whyUs,
                                  pillars: draft.whyUs.pillars.filter((_, i) => i !== idx),
                                },
                              })
                            }
                            className="p-1 text-slate-600 hover:text-[#9B1B30] disabled:opacity-30"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          disabled={readOnly}
                          value={pillar.title}
                          onChange={(e) => {
                            const next = [...draft.whyUs.pillars];
                            next[idx] = {...pillar, title: e.target.value};
                            onDraftChange({...draft, whyUs: {...draft.whyUs, pillars: next}});
                          }}
                          className={inputCls}
                        />
                        <select
                          disabled={readOnly}
                          value={pillar.iconName}
                          onChange={(e) => {
                            const next = [...draft.whyUs.pillars];
                            next[idx] = {...pillar, iconName: e.target.value as IconName};
                            onDraftChange({...draft, whyUs: {...draft.whyUs, pillars: next}});
                          }}
                          className={inputCls}
                        >
                          {ICON_NAME_OPTIONS.map((icon) => (
                            <option key={icon} value={icon}>
                              {icon}
                            </option>
                          ))}
                        </select>
                      </div>
                      <textarea
                        rows={2}
                        disabled={readOnly}
                        value={pillar.description}
                        onChange={(e) => {
                          const next = [...draft.whyUs.pillars];
                          next[idx] = {...pillar, description: e.target.value};
                          onDraftChange({...draft, whyUs: {...draft.whyUs, pillars: next}});
                        }}
                        className={inputCls}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className={cardCls}>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                    Key Stats Numbers ({draft.whyUs.stats.length})
                  </h2>
                  <button
                    type="button"
                    disabled={readOnly}
                    onClick={() =>
                      onDraftChange({
                        ...draft,
                        whyUs: {
                          ...draft.whyUs,
                          stats: [
                            ...draft.whyUs.stats,
                            {
                              id: makeId('stat'),
                              value: '01',
                              label: 'Stat Label',
                              detail: 'Supporting context',
                            },
                          ],
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-[#0B1F3A] hover:bg-[#163258] disabled:opacity-45 rounded-md"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Stat</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {draft.whyUs.stats.map((stat, idx) => (
                    <div
                      key={stat.id}
                      className="bg-[#F4F6F9] border border-[#E2E7EF] rounded-md p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-medium text-[#9B1B30]">
                          Stat {idx + 1}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={readOnly || idx === 0}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                whyUs: {
                                  ...draft.whyUs,
                                  stats: reorderList(draft.whyUs.stats, idx, -1),
                                },
                              })
                            }
                            className="p-1 text-slate-600 hover:text-[#0B1F3A] disabled:opacity-30"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={readOnly || idx === draft.whyUs.stats.length - 1}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                whyUs: {
                                  ...draft.whyUs,
                                  stats: reorderList(draft.whyUs.stats, idx, 1),
                                },
                              })
                            }
                            className="p-1 text-slate-600 hover:text-[#0B1F3A] disabled:opacity-30"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={readOnly || draft.whyUs.stats.length <= 1}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                whyUs: {
                                  ...draft.whyUs,
                                  stats: draft.whyUs.stats.filter((_, i) => i !== idx),
                                },
                              })
                            }
                            className="p-1 text-slate-600 hover:text-[#9B1B30] disabled:opacity-30"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <input
                          type="text"
                          disabled={readOnly}
                          value={stat.value}
                          placeholder="Value"
                          onChange={(e) => {
                            const next = [...draft.whyUs.stats];
                            next[idx] = {...stat, value: e.target.value};
                            onDraftChange({...draft, whyUs: {...draft.whyUs, stats: next}});
                          }}
                          className={inputCls}
                        />
                        <input
                          type="text"
                          disabled={readOnly}
                          value={stat.label}
                          placeholder="Label"
                          onChange={(e) => {
                            const next = [...draft.whyUs.stats];
                            next[idx] = {...stat, label: e.target.value};
                            onDraftChange({...draft, whyUs: {...draft.whyUs, stats: next}});
                          }}
                          className={inputCls}
                        />
                        <input
                          type="text"
                          disabled={readOnly}
                          value={stat.detail}
                          placeholder="Detail"
                          onChange={(e) => {
                            const next = [...draft.whyUs.stats];
                            next[idx] = {...stat, detail: e.target.value};
                            onDraftChange({...draft, whyUs: {...draft.whyUs, stats: next}});
                          }}
                          className={inputCls}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Section 5: Process */}
          {activeSection === 'process' && (
            <div className="space-y-5">
              <div className={cardCls}>
                <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                  Process Heading
                </h2>
                <div>
                  <label className={labelCls}>Eyebrow</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.process.eyebrow}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        process: {...draft.process, eyebrow: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Title</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.process.title}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        process: {...draft.process, title: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Description</label>
                  <textarea
                    rows={2}
                    disabled={readOnly}
                    value={draft.process.description}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        process: {...draft.process, description: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className={cardCls}>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                    Process Steps ({draft.process.steps.length})
                  </h2>
                  <button
                    type="button"
                    disabled={readOnly}
                    onClick={() =>
                      onDraftChange({
                        ...draft,
                        process: {
                          ...draft.process,
                          steps: [
                            ...draft.process.steps,
                            {
                              id: makeId('step'),
                              title: 'New Stage',
                              description: 'Describe what happens in this stage.',
                            },
                          ],
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-[#0B1F3A] hover:bg-[#163258] disabled:opacity-45 rounded-md"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Step</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {draft.process.steps.map((step, idx) => (
                    <div
                      key={step.id}
                      className="bg-[#F4F6F9] border border-[#E2E7EF] rounded-md p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-medium text-[#9B1B30]">
                          Step {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={readOnly || idx === 0}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                process: {
                                  ...draft.process,
                                  steps: reorderList(draft.process.steps, idx, -1),
                                },
                              })
                            }
                            className="p-1 text-slate-600 hover:text-[#0B1F3A] disabled:opacity-30"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={readOnly || idx === draft.process.steps.length - 1}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                process: {
                                  ...draft.process,
                                  steps: reorderList(draft.process.steps, idx, 1),
                                },
                              })
                            }
                            className="p-1 text-slate-600 hover:text-[#0B1F3A] disabled:opacity-30"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={readOnly || draft.process.steps.length <= 1}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                process: {
                                  ...draft.process,
                                  steps: draft.process.steps.filter((_, i) => i !== idx),
                                },
                              })
                            }
                            className="p-1 text-slate-600 hover:text-[#9B1B30] disabled:opacity-30"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        disabled={readOnly}
                        value={step.title}
                        onChange={(e) => {
                          const next = [...draft.process.steps];
                          next[idx] = {...step, title: e.target.value};
                          onDraftChange({...draft, process: {...draft.process, steps: next}});
                        }}
                        className={inputCls}
                      />
                      <textarea
                        rows={2}
                        disabled={readOnly}
                        value={step.description}
                        onChange={(e) => {
                          const next = [...draft.process.steps];
                          next[idx] = {...step, description: e.target.value};
                          onDraftChange({...draft, process: {...draft.process, steps: next}});
                        }}
                        className={inputCls}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Section 6: Industries */}
          {activeSection === 'industries' && (
            <div className="space-y-5">
              <div className={cardCls}>
                <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                  Industries Heading
                </h2>
                <div>
                  <label className={labelCls}>Eyebrow</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.industries.eyebrow}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        industries: {...draft.industries, eyebrow: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Title</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.industries.title}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        industries: {...draft.industries, title: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Description</label>
                  <textarea
                    rows={2}
                    disabled={readOnly}
                    value={draft.industries.description}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        industries: {...draft.industries, description: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className={cardCls}>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                    Industries List ({draft.industries.items.length})
                  </h2>
                  <button
                    type="button"
                    disabled={readOnly}
                    onClick={() =>
                      onDraftChange({
                        ...draft,
                        industries: {
                          ...draft.industries,
                          items: [
                            ...draft.industries.items,
                            {
                              id: makeId('ind'),
                              name: 'New Sector',
                              detail: 'Cargo profile and logistics handling summary.',
                              iconName: 'Package',
                            },
                          ],
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-[#0B1F3A] hover:bg-[#163258] disabled:opacity-45 rounded-md"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Industry</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {draft.industries.items.map((ind, idx) => (
                    <div
                      key={ind.id}
                      className="bg-[#F4F6F9] border border-[#E2E7EF] rounded-md p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-medium text-[#9B1B30]">
                          Sector {idx + 1}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={readOnly || idx === 0}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                industries: {
                                  ...draft.industries,
                                  items: reorderList(draft.industries.items, idx, -1),
                                },
                              })
                            }
                            className="p-1 text-slate-600 hover:text-[#0B1F3A] disabled:opacity-30"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={readOnly || idx === draft.industries.items.length - 1}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                industries: {
                                  ...draft.industries,
                                  items: reorderList(draft.industries.items, idx, 1),
                                },
                              })
                            }
                            className="p-1 text-slate-600 hover:text-[#0B1F3A] disabled:opacity-30"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={readOnly || draft.industries.items.length <= 1}
                            onClick={() =>
                              onDraftChange({
                                ...draft,
                                industries: {
                                  ...draft.industries,
                                  items: draft.industries.items.filter((_, i) => i !== idx),
                                },
                              })
                            }
                            className="p-1 text-slate-600 hover:text-[#9B1B30] disabled:opacity-30"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          disabled={readOnly}
                          value={ind.name}
                          onChange={(e) => {
                            const next = [...draft.industries.items];
                            next[idx] = {...ind, name: e.target.value};
                            onDraftChange({
                              ...draft,
                              industries: {...draft.industries, items: next},
                            });
                          }}
                          className={inputCls}
                        />
                        <select
                          disabled={readOnly}
                          value={ind.iconName}
                          onChange={(e) => {
                            const next = [...draft.industries.items];
                            next[idx] = {...ind, iconName: e.target.value as IconName};
                            onDraftChange({
                              ...draft,
                              industries: {...draft.industries, items: next},
                            });
                          }}
                          className={inputCls}
                        >
                          {ICON_NAME_OPTIONS.map((icon) => (
                            <option key={icon} value={icon}>
                              {icon}
                            </option>
                          ))}
                        </select>
                      </div>
                      <textarea
                        rows={2}
                        disabled={readOnly}
                        value={ind.detail}
                        onChange={(e) => {
                          const next = [...draft.industries.items];
                          next[idx] = {...ind, detail: e.target.value};
                          onDraftChange({
                            ...draft,
                            industries: {...draft.industries, items: next},
                          });
                        }}
                        className={inputCls}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Section 7: About */}
          {activeSection === 'about' && (
            <div className="space-y-5">
              <div className={cardCls}>
                <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                  About Section
                </h2>
                <div>
                  <label className={labelCls}>Eyebrow</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.about.eyebrow}
                    onChange={(e) =>
                      onDraftChange({...draft, about: {...draft.about, eyebrow: e.target.value}})
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Title</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.about.title}
                    onChange={(e) =>
                      onDraftChange({...draft, about: {...draft.about, title: e.target.value}})
                    }
                    className={inputCls}
                  />
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className={labelCls}>About Paragraphs</label>
                    <button
                      type="button"
                      disabled={readOnly}
                      onClick={() =>
                        onDraftChange({
                          ...draft,
                          about: {
                            ...draft.about,
                            paragraphs: [...draft.about.paragraphs, 'New company overview paragraph.'],
                          },
                        })
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-white bg-[#0B1F3A] hover:bg-[#163258] disabled:opacity-45 rounded"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add Paragraph</span>
                    </button>
                  </div>
                  {draft.about.paragraphs.map((p, idx) => (
                    <div key={`p-${idx}`} className="flex items-start gap-2">
                      <textarea
                        rows={3}
                        disabled={readOnly}
                        value={p}
                        onChange={(e) => {
                          const next = [...draft.about.paragraphs];
                          next[idx] = e.target.value;
                          onDraftChange({...draft, about: {...draft.about, paragraphs: next}});
                        }}
                        className={inputCls}
                      />
                      <button
                        type="button"
                        disabled={readOnly || draft.about.paragraphs.length <= 1}
                        onClick={() =>
                          onDraftChange({
                            ...draft,
                            about: {
                              ...draft.about,
                              paragraphs: draft.about.paragraphs.filter((_, i) => i !== idx),
                            },
                          })
                        }
                        className="p-2 text-slate-500 hover:text-[#9B1B30] disabled:opacity-30"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>HQ Card Title</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.about.hqTitle}
                      onChange={(e) =>
                        onDraftChange({...draft, about: {...draft.about, hqTitle: e.target.value}})
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>WhatsApp Desk Label</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.about.whatsappDeskLabel}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          about: {...draft.about, whatsappDeskLabel: e.target.value},
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>WhatsApp Desk Note</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.about.whatsappDeskNote}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          about: {...draft.about, whatsappDeskNote: e.target.value},
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>CTA Button Label</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.about.ctaLabel}
                      onChange={(e) =>
                        onDraftChange({...draft, about: {...draft.about, ctaLabel: e.target.value}})
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section 8: Contact */}
          {activeSection === 'contact' && (
            <div className="space-y-5">
              <div className={cardCls}>
                <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                  Contact Details &amp; WhatsApp Routing
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Eyebrow</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.contact.eyebrow}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          contact: {...draft.contact, eyebrow: e.target.value},
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Phone (Builds all wa.me links)</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.contact.phone}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          contact: {...draft.contact, phone: e.target.value},
                        })
                      }
                      className={inputCls}
                    />
                    <p className="mt-1 font-mono text-[11px] text-slate-500">
                      Live link: {formatWhatsAppUrl(draft.contact.phone)}
                    </p>
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Section Title</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.contact.title}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        contact: {...draft.contact, title: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>Section Description</label>
                  <textarea
                    rows={2}
                    disabled={readOnly}
                    value={draft.contact.description}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        contact: {...draft.contact, description: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Email Address</label>
                    <input
                      type="email"
                      disabled={readOnly}
                      value={draft.contact.email}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          contact: {...draft.contact, email: e.target.value},
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Working Hours</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.contact.workingHours}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          contact: {...draft.contact, workingHours: e.target.value},
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Office Address</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.contact.address}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        contact: {...draft.contact, address: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className={cardCls}>
                <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                  Contact Form Labels &amp; Confirmation Message
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className={labelCls}>Name Label</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.contact.formLabels.nameLabel}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          contact: {
                            ...draft.contact,
                            formLabels: {...draft.contact.formLabels, nameLabel: e.target.value},
                          },
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Company Label</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.contact.formLabels.companyLabel}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          contact: {
                            ...draft.contact,
                            formLabels: {...draft.contact.formLabels, companyLabel: e.target.value},
                          },
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Email Label</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.contact.formLabels.emailLabel}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          contact: {
                            ...draft.contact,
                            formLabels: {...draft.contact.formLabels, emailLabel: e.target.value},
                          },
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Phone Label</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.contact.formLabels.phoneLabel}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          contact: {
                            ...draft.contact,
                            formLabels: {...draft.contact.formLabels, phoneLabel: e.target.value},
                          },
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Service Select Label</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.contact.formLabels.serviceLabel}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          contact: {
                            ...draft.contact,
                            formLabels: {...draft.contact.formLabels, serviceLabel: e.target.value},
                          },
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Extra Service Option</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.contact.formLabels.extraServiceOption}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          contact: {
                            ...draft.contact,
                            formLabels: {
                              ...draft.contact.formLabels,
                              extraServiceOption: e.target.value,
                            },
                          },
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Message Label</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.contact.formLabels.messageLabel}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        contact: {
                          ...draft.contact,
                          formLabels: {...draft.contact.formLabels, messageLabel: e.target.value},
                        },
                      })
                    }
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>Submit Button Label</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.contact.formLabels.submitButtonLabel}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        contact: {
                          ...draft.contact,
                          formLabels: {
                            ...draft.contact.formLabels,
                            submitButtonLabel: e.target.value,
                          },
                        },
                      })
                    }
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>Success Title</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.contact.formLabels.successTitle}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        contact: {
                          ...draft.contact,
                          formLabels: {...draft.contact.formLabels, successTitle: e.target.value},
                        },
                      })
                    }
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>Success Message</label>
                  <textarea
                    rows={2}
                    disabled={readOnly}
                    value={draft.contact.formLabels.successMessage}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        contact: {
                          ...draft.contact,
                          formLabels: {...draft.contact.formLabels, successMessage: e.target.value},
                        },
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Section 9: Footer */}
          {activeSection === 'footer' && (
            <div className={cardCls}>
              <h2 className="font-display text-base font-semibold text-[#0B1F3A]">Footer</h2>
              <div>
                <label className={labelCls}>Company Summary</label>
                <textarea
                  rows={3}
                  disabled={readOnly}
                  value={draft.footer.description}
                  onChange={(e) =>
                    onDraftChange({
                      ...draft,
                      footer: {...draft.footer, description: e.target.value},
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Navigation Heading</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.footer.navigationTitle}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        footer: {...draft.footer, navigationTitle: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Office Heading</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.footer.officeTitle}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        footer: {...draft.footer, officeTitle: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>WhatsApp Label</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.footer.whatsappLabel}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        footer: {...draft.footer, whatsappLabel: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Location Line</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={draft.footer.locationLine}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        footer: {...draft.footer, locationLine: e.target.value},
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>Copyright Text</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={draft.footer.copyrightText}
                  onChange={(e) =>
                    onDraftChange({
                      ...draft,
                      footer: {...draft.footer, copyrightText: e.target.value},
                    })
                  }
                  className={inputCls}
                />
              </div>
            </div>
          )}

          {/* Section 10: Theme and SEO */}
          {activeSection === 'themeAndSeo' && (
            <div className={cardCls}>
              <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                Theme Colors &amp; SEO Metadata
              </h2>
              <div>
                <label className={labelCls}>Page Title (&lt;title&gt;)</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={draft.themeAndSeo.pageTitle}
                  onChange={(e) =>
                    onDraftChange({
                      ...draft,
                      themeAndSeo: {...draft.themeAndSeo, pageTitle: e.target.value},
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Meta Description</label>
                <textarea
                  rows={3}
                  disabled={readOnly}
                  value={draft.themeAndSeo.metaDescription}
                  onChange={(e) =>
                    onDraftChange({
                      ...draft,
                      themeAndSeo: {...draft.themeAndSeo, metaDescription: e.target.value},
                    })
                  }
                  className={inputCls}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Primary Color (Deep Navy)</label>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="color"
                      disabled={readOnly}
                      value={draft.themeAndSeo.primaryColor}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          themeAndSeo: {...draft.themeAndSeo, primaryColor: e.target.value},
                        })
                      }
                      className="h-9 w-12 rounded border border-[#E2E7EF] bg-white p-0.5 cursor-pointer disabled:cursor-not-allowed"
                    />
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.themeAndSeo.primaryColor}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          themeAndSeo: {...draft.themeAndSeo, primaryColor: e.target.value},
                        })
                      }
                      className={`${inputCls} font-mono`}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Accent Color (Crimson / Burgundy)</label>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="color"
                      disabled={readOnly}
                      value={draft.themeAndSeo.accentColor}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          themeAndSeo: {...draft.themeAndSeo, accentColor: e.target.value},
                        })
                      }
                      className="h-9 w-12 rounded border border-[#E2E7EF] bg-white p-0.5 cursor-pointer disabled:cursor-not-allowed"
                    />
                    <input
                      type="text"
                      disabled={readOnly}
                      value={draft.themeAndSeo.accentColor}
                      onChange={(e) =>
                        onDraftChange({
                          ...draft,
                          themeAndSeo: {...draft.themeAndSeo, accentColor: e.target.value},
                        })
                      }
                      className={`${inputCls} font-mono`}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className={labelCls}>Text Direction (RTL Support)</label>
                <div className="inline-flex items-center gap-1 p-1 bg-[#F4F6F9] border border-[#E2E7EF] rounded-md">
                  {(['ltr', 'rtl'] as const).map((dir) => (
                    <button
                      key={dir}
                      type="button"
                      disabled={readOnly}
                      onClick={() =>
                        onDraftChange({
                          ...draft,
                          themeAndSeo: {...draft.themeAndSeo, direction: dir},
                        })
                      }
                      className={`px-3 py-1.5 text-xs font-medium rounded transition-colors uppercase ${
                        draft.themeAndSeo.direction === dir
                          ? 'bg-[#0B1F3A] text-white'
                          : 'text-slate-600 hover:text-[#0B1F3A]'
                      } disabled:opacity-50`}
                    >
                      {dir}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Side-by-Side Live Preview Pane (Desktop xl+) */}
        {showSplitPreview && (
          <div className="hidden xl:flex flex-1 flex-col border-s border-[#E2E7EF] bg-slate-200 min-w-0 overflow-hidden">
            <div className="bg-white border-b border-[#E2E7EF] px-4 py-2 flex items-center justify-between text-xs text-slate-600 shrink-0">
              <span className="font-medium text-[#0B1F3A]">Live Preview (Updates as you type)</span>
              <span className="font-mono text-[11px] text-slate-500">
                {draft.themeAndSeo.direction.toUpperCase()} · {draft.themeAndSeo.primaryColor} /{' '}
                {draft.themeAndSeo.accentColor}
              </span>
            </div>
            <div className="flex-1 overflow-y-auto bg-white">
              <SiteView content={draft} previewMode />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Database, Inbox, MousePointerClick, Trash2, Users, X} from 'lucide-react';
import type {LocalAnalyticsState} from '../lib/analyticsStorage';

interface HiddenDashboardModalProps {
  isOpen: boolean;
  analytics: LocalAnalyticsState;
  onClose: () => void;
  onClearData: () => void;
}

function formatTimestamp(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return isoString;
  }
}

export function HiddenDashboardModal({
  isOpen,
  analytics,
  onClose,
  onClearData,
}: HiddenDashboardModalProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setConfirmClear(false);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="local-dashboard-title"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          onClick={(e) => {
            e.stopPropagation();
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 bg-[#071529]/75 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{opacity: 0, y: 12, scale: 0.99}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 8, scale: 0.99}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-white border border-[#E2E7EF] rounded-lg shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="bg-[#0B1F3A] text-white px-6 py-5 flex items-center justify-between gap-4 border-b border-white/10">
              <div>
                <h2 id="local-dashboard-title" className="font-display text-lg sm:text-xl font-semibold">
                  Harborway Local Activity &amp; Inquiries
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-white/75">
                  Browser-only diagnostic view · Stored in this browser&apos;s{' '}
                  <code className="font-mono text-xs text-white/90">localStorage</code> only
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dashboard"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 space-y-6 overflow-y-auto">
              {/* Browser-Only Notice */}
              <div className="bg-[#F4F6F9] border border-[#E2E7EF] rounded-md px-4 py-3 flex items-start gap-3">
                <Database className="w-4 h-4 text-[#9B1B30] mt-0.5 shrink-0" aria-hidden="true" />
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="font-semibold text-[#0B1F3A]">Stored in this browser only:</strong>{' '}
                  Visit counts, click counts, and submitted form inquiries are saved locally in this
                  browser&apos;s <code className="font-mono text-xs">localStorage</code>. Clearing
                  browser storage or opening a different device resets these figures.
                </p>
              </div>

              {/* KPI Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white border border-[#E2E7EF] rounded-lg p-5">
                  <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
                    <span>Total Page Visits</span>
                    <Users className="w-4 h-4 text-[#0B1F3A]" aria-hidden="true" />
                  </div>
                  <div className="font-mono text-3xl font-medium text-[#0B1F3A] tabular-nums">
                    {analytics.totalVisits}
                  </div>
                </div>

                <div className="bg-white border border-[#E2E7EF] rounded-lg p-5">
                  <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
                    <span>Total Page Clicks</span>
                    <MousePointerClick className="w-4 h-4 text-[#0B1F3A]" aria-hidden="true" />
                  </div>
                  <div className="font-mono text-3xl font-medium text-[#0B1F3A] tabular-nums">
                    {analytics.totalClicks}
                  </div>
                </div>

                <div className="bg-white border border-[#E2E7EF] rounded-lg p-5">
                  <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
                    <span>Form Inquiries Received</span>
                    <Inbox className="w-4 h-4 text-[#9B1B30]" aria-hidden="true" />
                  </div>
                  <div className="font-mono text-3xl font-medium text-[#0B1F3A] tabular-nums">
                    {analytics.inquiries.length}
                  </div>
                </div>
              </div>

              {/* Recent Inquiries Table */}
              <div className="border border-[#E2E7EF] rounded-lg overflow-hidden">
                <div className="bg-[#F4F6F9] px-5 py-3.5 border-b border-[#E2E7EF] flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">
                    Recent Inquiries ({analytics.inquiries.length})
                  </h3>

                  {!confirmClear ? (
                    <button
                      type="button"
                      onClick={() => setConfirmClear(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#9B1B30] transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Clear Local Data</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#9B1B30] font-medium">
                        Reset visits, clicks &amp; inquiries?
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onClearData();
                          setConfirmClear(false);
                        }}
                        className="px-2.5 py-1 text-xs font-medium text-white bg-[#9B1B30] hover:bg-[#7D1426] rounded transition-colors"
                      >
                        Confirm Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClear(false)}
                        className="px-2.5 py-1 text-xs font-medium text-slate-600 bg-white border border-[#E2E7EF] rounded hover:bg-slate-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                {analytics.inquiries.length === 0 ? (
                  <div className="p-10 text-center bg-white">
                    <p className="text-sm font-medium text-[#0B1F3A]">No form inquiries recorded yet</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Submissions made through the business inquiry form in this browser will appear
                      here.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto bg-white">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#E2E7EF] text-xs font-medium text-slate-500 bg-white">
                          <th className="py-3 px-4 whitespace-nowrap">Ref &amp; Date</th>
                          <th className="py-3 px-4 whitespace-nowrap">Contact</th>
                          <th className="py-3 px-4 whitespace-nowrap">Service</th>
                          <th className="py-3 px-4 whitespace-nowrap">Phone / Email</th>
                          <th className="py-3 px-4 min-w-[220px]">Message</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E7EF] text-xs sm:text-sm">
                        {analytics.inquiries.map((item) => (
                          <tr key={item.id} className="hover:bg-[#F4F6F9]/60 transition-colors align-top">
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <div className="font-mono text-xs font-medium text-[#0B1F3A] tabular-nums">
                                {item.id}
                              </div>
                              <div className="text-xs text-slate-500 tabular-nums mt-0.5">
                                {formatTimestamp(item.createdAt)}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <div className="font-medium text-[#0B1F3A]">{item.name}</div>
                              <div className="text-xs text-slate-500">{item.company}</div>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap text-slate-700">
                              {item.service}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <div className="font-mono text-xs text-[#0B1F3A] tabular-nums">
                                {item.phone}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">{item.email}</div>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-600 leading-relaxed max-w-xs">
                              {item.message}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

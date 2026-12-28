import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, CheckCircle2, Info, X, ShieldAlert, Trash2 } from 'lucide-react';

export interface ToastItem {
  id: string;
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
}

export interface TacticalConfirmOptions {
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'info';
}

interface PendingConfirm extends TacticalConfirmOptions {
  id: string;
  resolve: (confirmed: boolean) => void;
}

// Intercept window.alert safely to prevent iframe-freezing modal dialogs
if (typeof window !== 'undefined') {
  const originalAlert = window.alert;
  window.alert = (msg?: any) => {
    const text = typeof msg === 'string' ? msg : String(msg ?? '');
    try {
      window.dispatchEvent(new CustomEvent('intactics-toast', {
        detail: { message: text }
      }));
    } catch (_) {
      console.warn('[Tactical Dispatch]', text);
    }
  };
  (window as any).__originalAlert = originalAlert;
}

export const showTacticalToast = (message: string, type: ToastItem['type'] = 'info') => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('intactics-toast', {
      detail: { message, type }
    }));
  }
};

export const requestTacticalConfirm = (
  options: TacticalConfirmOptions | string
): Promise<boolean> => {
  const normalized: TacticalConfirmOptions =
    typeof options === 'string' ? { message: options } : options;

  return new Promise<boolean>((resolve) => {
    if (typeof window === 'undefined') {
      resolve(false);
      return;
    }
    const id = `${Date.now()}-${Math.random()}`;
    window.dispatchEvent(
      new CustomEvent('intactics-confirm', {
        detail: {
          ...normalized,
          id,
          resolve,
        },
      })
    );
  });
};

function detectToastType(msg: string): ToastItem['type'] {
  const lower = msg.toLowerCase();
  if (
    lower.includes('error') ||
    lower.includes('fehler') ||
    lower.includes('failed') ||
    lower.includes('fehlgeschlagen')
  ) {
    return 'error';
  }
  if (
    lower.includes('nicht') ||
    lower.includes('bitte') ||
    lower.includes('please') ||
    lower.includes('cannot') ||
    lower.includes('required') ||
    lower.includes('empty') ||
    lower.includes('already exists') ||
    lower.includes('existiert bereits') ||
    lower.includes('bereits vorhanden') ||
    lower.includes('mindestens')
  ) {
    return 'warning';
  }
  if (
    lower.includes('erfolgreich') ||
    lower.includes('success') ||
    lower.includes('saved') ||
    lower.includes('gespeichert') ||
    lower.includes('aktiv') ||
    lower.includes('active') ||
    lower.includes('secured') ||
    lower.includes('copied') ||
    lower.includes('updated') ||
    lower.includes('added') ||
    lower.includes('created') ||
    lower.includes('deleted') ||
    lower.includes('removed') ||
    lower.includes('registered') ||
    lower.includes('recorded') ||
    lower.includes('uploaded') ||
    lower.includes('spawned') ||
    lower.includes('hinterlegt') ||
    lower.includes('✓')
  ) {
    return 'success';
  }
  return 'info';
}

export const TacticalGlobalToast: React.FC = () => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [confirmQueue, setConfirmQueue] = useState<PendingConfirm[]>([]);

  const activeConfirm = confirmQueue[0] || null;

  const resolveActiveConfirm = useCallback((confirmed: boolean) => {
    setConfirmQueue((prev) => {
      if (prev.length === 0) return prev;
      const [current, ...rest] = prev;
      current.resolve(confirmed);
      return rest;
    });
  }, []);

  useEffect(() => {
    const handleToastEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ message?: string; type?: ToastItem['type'] }>;
      const msg = customEvent.detail?.message;
      if (!msg) return;

      const detectedType = customEvent.detail?.type || detectToastType(msg);
      const id = `${Date.now()}-${Math.random()}`;
      const newToast: ToastItem = {
        id,
        message: msg,
        type: detectedType,
      };

      setToasts((prev) => [...prev.slice(-3), newToast]);

      const timeoutMs = detectedType === 'error' ? 5600 : 4200;
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, timeoutMs);
    };

    const handleConfirmEvent = (e: Event) => {
      const customEvent = e as CustomEvent<PendingConfirm>;
      const payload = customEvent.detail;
      if (!payload || !payload.message || typeof payload.resolve !== 'function') return;
      setConfirmQueue((prev) => [...prev, payload]);
    };

    window.addEventListener('intactics-toast', handleToastEvent);
    window.addEventListener('intactics-confirm', handleConfirmEvent);
    return () => {
      window.removeEventListener('intactics-toast', handleToastEvent);
      window.removeEventListener('intactics-confirm', handleConfirmEvent);
    };
  }, []);

  useEffect(() => {
    if (!activeConfirm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        resolveActiveConfirm(false);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        resolveActiveConfirm(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeConfirm, resolveActiveConfirm]);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const confirmVariant = activeConfirm?.variant || 'danger';
  const confirmAccent =
    confirmVariant === 'danger'
      ? {
          bar: 'bg-red-500',
          border: 'border-red-500/35',
          iconWrap: 'bg-red-500/15 border-red-500/30 text-red-400',
          button: 'bg-red-600 hover:bg-red-500 text-white shadow-[0_0_20px_rgba(220,38,38,0.3)]',
          Icon: Trash2,
          defaultTitle: 'Confirm Deletion',
          defaultConfirm: 'Confirm',
        }
      : confirmVariant === 'warning'
      ? {
          bar: 'bg-amber-500',
          border: 'border-amber-500/35',
          iconWrap: 'bg-amber-500/15 border-amber-500/30 text-amber-400',
          button: 'bg-amber-500 hover:bg-amber-400 text-black shadow-[0_0_20px_rgba(245,158,11,0.3)]',
          Icon: AlertTriangle,
          defaultTitle: 'Confirm Action',
          defaultConfirm: 'Proceed',
        }
      : {
          bar: 'bg-blue-500',
          border: 'border-blue-500/35',
          iconWrap: 'bg-blue-500/15 border-blue-500/30 text-blue-400',
          button: 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]',
          Icon: ShieldAlert,
          defaultTitle: 'Confirmation Required',
          defaultConfirm: 'Confirm',
        };

  return (
    <>
      {/* Tactical Toast Stack */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[99999] pointer-events-none flex flex-col items-center gap-2 max-w-[92vw] sm:max-w-md w-full">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => {
            const isSuccess = toast.type === 'success';
            const isWarning = toast.type === 'warning';
            const isError = toast.type === 'error';

            const borderColor = isSuccess
              ? 'border-emerald-500/50'
              : isError
              ? 'border-red-500/55'
              : isWarning
              ? 'border-amber-500/50'
              : 'border-blue-500/50';

            const accentBg = isSuccess
              ? 'bg-[#061812]/90 text-emerald-300'
              : isError
              ? 'bg-[#1c080a]/90 text-red-300'
              : isWarning
              ? 'bg-[#1a1306]/90 text-amber-300'
              : 'bg-[#081220]/90 text-blue-300';

            const IconComponent = isSuccess
              ? CheckCircle2
              : isWarning || isError
              ? AlertTriangle
              : Info;

            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.95 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className={`pointer-events-auto w-full p-3.5 sm:p-4 rounded-2xl border ${borderColor} ${accentBg} backdrop-blur-2xl shadow-[0_12px_40px_rgba(0,0,0,0.85)] flex items-start gap-3 select-none`}
              >
                <div className="shrink-0 mt-0.5">
                  <IconComponent size={18} />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[9px] font-mono font-black uppercase tracking-widest opacity-70">
                      {isError ? 'Dispatch Alert' : isWarning ? 'Advisory' : isSuccess ? 'Confirmed' : 'Tactical Dispatch'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] font-medium text-white/95 leading-snug break-words">
                    {toast.message}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeToast(toast.id)}
                  className="shrink-0 p-1 text-white/40 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close Notification"
                >
                  <X size={14} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Tactical Confirm Modal */}
      <AnimatePresence>
        {activeConfirm && (
          <motion.div
            key={activeConfirm.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => resolveActiveConfirm(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-[100000]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tactical-confirm-title"
          >
            <motion.div
              initial={{ scale: 0.94, y: 14, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 10, opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-md bg-[#0a0b10]/95 border ${confirmAccent.border} rounded-3xl p-6 shadow-[0_24px_64px_rgba(0,0,0,0.9)] relative overflow-hidden text-left`}
            >
              <div className={`absolute top-0 inset-x-0 h-[2px] ${confirmAccent.bar}`} />

              <div className="flex items-start gap-3.5 mb-5">
                <div className={`shrink-0 p-2.5 rounded-2xl border ${confirmAccent.iconWrap}`}>
                  <confirmAccent.Icon size={20} />
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <h4
                    id="tactical-confirm-title"
                    className="text-sm font-black uppercase tracking-wider text-white font-sans"
                  >
                    {activeConfirm.title || confirmAccent.defaultTitle}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-white/75 mt-1.5 leading-relaxed break-words">
                    {activeConfirm.message}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => resolveActiveConfirm(false)}
                  className="shrink-0 p-1 text-white/40 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Cancel"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => resolveActiveConfirm(false)}
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold uppercase tracking-wider text-white/80 hover:text-white transition-all cursor-pointer font-mono"
                >
                  {activeConfirm.cancelLabel || 'Cancel'}
                </button>
                <button
                  type="button"
                  autoFocus
                  onClick={() => resolveActiveConfirm(true)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer font-mono ${confirmAccent.button}`}
                >
                  {activeConfirm.confirmLabel || confirmAccent.defaultConfirm}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

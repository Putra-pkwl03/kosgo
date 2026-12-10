'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle2, Check, X } from 'lucide-react';

export default function SuccessNotificationCard({
  open = false,
  title = 'Berhasil',
  message = '',
  durationMs = 4000,
  position = 'top-right', // 'top-right' | 'center'
  onClose,
  onAgree,
  onCancel,
  agreeLabel = 'Setuju',
  cancelLabel = 'Batal',
  showActions = false,
  actionHref = '',
  actionLabel = '',
}) {
  useEffect(() => {
    if (!open || !durationMs || showActions) return;
    const timer = setTimeout(() => {
      onClose?.();
    }, durationMs);

    return () => clearTimeout(timer);
  }, [open, durationMs, showActions, onClose]);

  if (!open) return null;

  const isCenter = position === 'center';

  const wrapperClass = isCenter
    ? 'fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-xs p-4'
    : 'fixed top-4 right-4 z-50 w-[calc(100%-2rem)] max-w-sm';

  const cardClass = isCenter
    ? 'relative overflow-hidden w-full max-w-md rounded-3xl border border-emerald-200/90 bg-white/95 backdrop-blur-md shadow-xl shadow-emerald-950/10 p-5 animate-in fade-in zoom-in-95 duration-200'
    : 'relative overflow-hidden rounded-2xl border border-emerald-200/90 bg-white/95 backdrop-blur-md shadow-xl shadow-emerald-950/10 p-4 animate-in fade-in slide-in-from-top-3 duration-300';

  return (
    <div
      role={isCenter ? 'dialog' : 'status'}
      aria-modal={isCenter ? 'true' : undefined}
      className={wrapperClass}
    >
      <div className={cardClass}>
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/12 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>

          <div className="flex-1 min-w-0 pr-1">
            <p className="text-sm font-bold text-emerald-950 leading-snug">
              {title}
            </p>
            {message && (
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                {message}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onCancel?.();
              onClose?.();
            }}
            aria-label="Tutup notifikasi sukses"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {(showActions || actionHref) && (
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
            {showActions && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onCancel?.();
                    onClose?.();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5 text-rose-500" />
                  <span>{cancelLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onAgree?.();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{agreeLabel}</span>
                </button>
              </>
            )}

            {!showActions && actionHref && actionLabel && (
              <Link
                href={actionHref}
                onClick={() => onClose?.()}
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
              >
                <span>{actionLabel}</span>
              </Link>
            )}
          </div>
        )}

        {!showActions && durationMs > 0 && (
          <div
            className="absolute bottom-0 left-0 h-1 w-full origin-left bg-emerald-500"
            style={{
              animation: `shrinkSuccessBar ${durationMs}ms linear forwards`,
            }}
          />
        )}

        <style jsx>{`
          @keyframes shrinkSuccessBar {
            from {
              transform: scaleX(1);
            }
            to {
              transform: scaleX(0);
            }
          }
        `}</style>
      </div>
    </div>
  );
}
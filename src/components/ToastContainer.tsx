import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useChurch } from '../context/ChurchContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useChurch();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-20 left-4 right-4 z-[80] flex flex-col items-end gap-2.5 sm:bottom-6 sm:left-auto sm:right-6 sm:w-96"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex w-full animate-slide-up items-start gap-3 rounded-2xl border border-amber-500/30 bg-[#0F172A] p-4 text-white shadow-elevated dark:bg-slate-800"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">{toast.title}</p>
            {toast.description && (
              <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{toast.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

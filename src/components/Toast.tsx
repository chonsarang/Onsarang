import { Check, Info, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface ToastMessage {
  id: number;
  message: string;
  type?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export function Toast({ toast, onClose }: ToastProps) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 border border-white/20 bg-neutral-950/95 px-5 py-3 text-sm text-white shadow-2xl backdrop-blur-md"
        >
          {toast.type === 'info' ? (
            <Info className="h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
          ) : (
            <Check className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
          )}
          <span className="whitespace-nowrap">{toast.message}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="알림 닫기"
            className="ml-1 p-1 text-white/60 transition-colors hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

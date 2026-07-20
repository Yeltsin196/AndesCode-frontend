import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children?: ReactNode;
}

export default function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-[rgba(3,6,5,0.72)] backdrop-blur-[4px] flex items-center justify-center p-6 z-[200] animate-overlay-fade-in"
      onClick={onClose}
    >
      <div
        className="relative bg-panel border border-glass-border rounded-lg shadow-[var(--shadow-glow-green),0_20px_60px_rgba(0,0,0,0.5)] p-[30px_26px] max-w-[420px] w-full flex flex-col items-center gap-[18px] animate-box-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="absolute top-3 right-3 inline-flex items-center justify-center w-[30px] h-[30px] rounded-sm border border-glass-border bg-[rgba(255,255,255,0.04)] text-text-dim cursor-pointer hover:text-text hover:border-[rgba(57,255,126,0.4)]"
          onClick={onClose}
          aria-label="Cerrar"
        >
          <X size={18} strokeWidth={2} />
        </button>
        {title && <h3 className="font-display text-lg text-[#f2fff7] text-center">{title}</h3>}
        {children}
      </div>
    </div>
  );
}

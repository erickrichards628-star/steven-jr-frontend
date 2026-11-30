'use client';

import { useEffect, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Loader2, X } from 'lucide-react';

interface AdminModalProps {
  open: boolean;
  title: string;
  description?: string;
  busy?: boolean;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

export function AdminModal({ open, title, description, busy = false, onClose, children, footer }: AdminModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape' && !busy) onClose(); };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [busy, onClose, open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="admin-modal-title">
      <button type="button" aria-label="Close modal" className="absolute inset-0 bg-black/50" onClick={() => !busy && onClose()} />
      <div className="relative z-10 flex max-h-[min(90dvh,720px)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-gray-100 px-5 py-4">
          <div><h2 id="admin-modal-title" className="font-serif text-2xl font-semibold">{title}</h2>{description && <p className="mt-1 text-sm text-gray-500">{description}</p>}</div>
          <button type="button" disabled={busy} onClick={onClose} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-50" aria-label="Close"><X className="h-5 w-5" /></button>
        </div>
        <div className="overflow-y-auto px-5 py-5">{children}</div>
        {footer && <div className="flex justify-end gap-3 border-t border-gray-100 px-5 py-4">{busy && <Loader2 className="mr-auto h-5 w-5 animate-spin self-center text-[#C89B3C]" />}{footer}</div>}
      </div>
    </div>
  );
}

export function ModalButton({ children, variant = 'secondary', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' }) {
  const styles = { primary: 'bg-[#C89B3C] text-white hover:bg-[#A07828]', secondary: 'border border-gray-200 text-gray-700 hover:bg-gray-50', danger: 'bg-red-600 text-white hover:bg-red-700' };
  return <button type="button" {...props} className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${props.className ?? ''}`}>{children}</button>;
}

export function ConfirmModal({ open, title, message, busy = false, onClose, onConfirm }: { open: boolean; title: string; message: string; busy?: boolean; onClose: () => void; onConfirm: () => void }) {
  return <AdminModal open={open} title={title} busy={busy} onClose={onClose} footer={<><ModalButton onClick={onClose} disabled={busy}>Cancel</ModalButton><ModalButton variant="danger" onClick={onConfirm} disabled={busy}>Delete</ModalButton></>}><p className="text-sm text-gray-600">{message}</p></AdminModal>;
}

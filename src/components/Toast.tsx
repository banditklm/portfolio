'use client';

import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export default function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl border theme-border theme-surface shadow-xl text-xs font-medium flex items-center gap-2"
    >
      <CheckCircle2 className="w-4 h-4 accent-text" />
      <span>{message}</span>
    </div>
  );
}

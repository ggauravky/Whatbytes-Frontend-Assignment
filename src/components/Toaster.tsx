"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { useToastStore } from "@/store/toastStore";

export function Toaster() {
  const toast = useToastStore((state) => state.toast);
  const dismiss = useToastStore((state) => state.dismiss);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(dismiss, 2800);
    return () => window.clearTimeout(timer);
  }, [toast, dismiss]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-md bg-[#14171A] px-4 py-3 text-sm text-white shadow-lg"
    >
      <Check className="h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2} aria-hidden="true" />
      <span>{toast.message}</span>
      {toast.actionHref && toast.actionLabel && (
        <Link
          href={toast.actionHref}
          onClick={dismiss}
          className="ml-1 font-medium text-blue-300 underline-offset-4 hover:underline"
        >
          {toast.actionLabel}
        </Link>
      )}
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss notification"
        className="ml-1 cursor-pointer text-white/60 hover:text-white"
      >
        <X className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, Info, X } from "lucide-react";

type ToastVariant = "success" | "info";

const VARIANT_STYLES: Record<
  ToastVariant,
  { border: string; bg: string; iconColor: string; icon: React.ReactNode }
> = {
  success: {
    border: "border-emerald-500/20",
    bg: "bg-[#0f1e17]",
    iconColor: "text-emerald-400",
    icon: <CheckCircle2 size={20} />,
  },
  info: {
    border: "border-cyan-500/20",
    bg: "bg-[#0d1b2a]",
    iconColor: "text-cyan-400",
    icon: <Info size={20} />,
  },
};

export function Toast({
  message,
  onDismiss,
  duration = 4000,
  variant = "success",
}: {
  message: string;
  onDismiss: () => void;
  duration?: number;
  variant?: ToastVariant;
}) {
  const [visible, setVisible] = useState(false);
  const styles = VARIANT_STYLES[variant];

  // Mount animation
  useEffect(() => {
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Auto-dismiss
  useEffect(() => {
    const timeout = setTimeout(() => {
      setVisible(false);
      setTimeout(onDismiss, 200); // let the exit transition finish first
    }, duration);
    return () => clearTimeout(timeout);
  }, [duration, onDismiss]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onDismiss, 200);
  };

  return createPortal(
    <div className="fixed top-4 inset-x-0 z-[200] flex justify-center px-4 pointer-events-none">
      <div
        className={`pointer-events-auto flex items-center gap-3 rounded-xl border ${styles.border} ${styles.bg} shadow-2xl px-4 py-3 max-w-md w-full sm:w-auto transition-all duration-200 ${
          visible ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
        }`}
        role="status"
      >
        <span className={`${styles.iconColor} shrink-0`}>{styles.icon}</span>
        <span className="text-sm font-medium text-slate-100 flex-1">{message}</span>
        <button
          onClick={handleClose}
          className="text-slate-500 hover:text-white transition shrink-0"
          aria-label="Dismiss"
        >
          <X size={15} />
        </button>
      </div>
    </div>,
    document.body
  );
}
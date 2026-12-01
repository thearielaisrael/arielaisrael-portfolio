"use client";

import { useEffect, useState } from "react";

import { CheckCircle2, Info, AlertTriangle, AlertCircle, X } from "lucide-react";

import type { StudioToastRecord } from "./types";

type StudioToastProps = {
  toast: StudioToastRecord;
  onDismiss: (id: string) => void;
};

const toneIcons = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  error: AlertCircle,
};

export default function StudioToast({ toast, onDismiss }: StudioToastProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const Icon = toneIcons[toast.type];

  const paused = hovered || focused;

  useEffect(() => {
    if (paused || toast.duration <= 0) {
      return;
    }

    const timeout = window.setTimeout(() => {
      onDismiss(toast.id);
    }, toast.duration);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [toast.id, toast.duration, paused, onDismiss]);

  return (
    <div
      className="studio-feedback-toast"
      data-tone={toast.type}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >
      <div className="studio-feedback-toast-inner">
        <div className="studio-feedback-symbol" data-tone={toast.type}>
          <Icon size={19} aria-hidden="true" />
        </div>

        <div
          className="studio-feedback-toast-content"
          role={toast.type === "error" ? "alert" : "status"}
        >
          <strong>{toast.title}</strong>

          {toast.description && <p>{toast.description}</p>}
        </div>

        <button
          type="button"
          className="studio-feedback-icon-button"
          aria-label={`Dismiss ${toast.title}`}
          onClick={() => onDismiss(toast.id)}
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="studio-feedback-toast-accent" aria-hidden="true" />
    </div>
  );
}

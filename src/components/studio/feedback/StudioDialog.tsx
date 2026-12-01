"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

import { X, Info, CheckCircle2, AlertTriangle, AlertCircle } from "lucide-react";

import type { StudioFeedbackTone } from "./types";

type StudioDialogProps = {
  title: string;
  description?: string;
  tone?: StudioFeedbackTone;
  busy?: boolean;
  dismissOnBackdrop?: boolean;
  className?: string;
  onClose: () => void;
  children: ReactNode;
};

const toneIcons = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  error: AlertCircle,
};

export default function StudioDialog({
  title,
  description,
  tone,
  busy = false,
  dismissOnBackdrop = false,
  className = "",
  onClose,
  children,
}: StudioDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const titleId = useId();
  const descriptionId = useId();

  const Icon = tone ? toneIcons[tone] : null;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      if (previousFocus?.isConnected) {
        previousFocus.focus({
          preventScroll: true,
        });
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={`studio-feedback-dialog ${className}`}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      aria-busy={busy}
      data-studio-export-ignore="true"
      onCancel={(event) => {
        event.preventDefault();

        if (!busy) {
          onClose();
        }
      }}
      onClick={(event) => {
        if (dismissOnBackdrop && !busy && event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="studio-feedback-dialog-inner">
        <div className="studio-feedback-dialog-top">
          <span className="studio-feedback-eyebrow">Social Design Studio</span>

          <button
            type="button"
            className="studio-feedback-icon-button"
            aria-label="Close dialog"
            disabled={busy}
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <header className="studio-feedback-dialog-header">
          {Icon && (
            <div className="studio-feedback-symbol" data-tone={tone}>
              <Icon size={23} aria-hidden="true" />
            </div>
          )}

          <div className="studio-feedback-heading">
            <h2 id={titleId}>{title}</h2>

            {description && <p id={descriptionId}>{description}</p>}
          </div>
        </header>

        {children}
      </div>
    </dialog>
  );
}

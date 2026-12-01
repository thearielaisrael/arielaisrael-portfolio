"use client";

import type { ReactNode } from "react";

import StudioDialog from "../feedback/StudioDialog";

type StudioLibraryDialogProps = {
  title: string;
  description?: string;
  busy?: boolean;
  onClose: () => void;
  children: ReactNode;
};

export default function StudioLibraryDialog({
  title,
  description,
  busy = false,
  onClose,
  children,
}: StudioLibraryDialogProps) {
  return (
    <StudioDialog
      title={title}
      description={description}
      busy={busy}
      dismissOnBackdrop={true}
      className="studio-feedback-library-dialog"
      onClose={onClose}
    >
      <div className="studio-feedback-library-content">{children}</div>
    </StudioDialog>
  );
}

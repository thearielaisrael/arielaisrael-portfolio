export type StudioFeedbackTone = "success" | "info" | "warning" | "error";

export type StudioDialogVariant = "default" | "primary" | "danger";

export type StudioDialogAction = {
  id: string;
  label: string;
  variant?: StudioDialogVariant;
};

export type StudioDialogOptions = {
  title: string;
  description?: string;
  tone?: StudioFeedbackTone;
  actions: StudioDialogAction[];
  cancelActionId?: string;
};

export type StudioConfirmOptions = {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: StudioDialogVariant;
  tone?: StudioFeedbackTone;
};

export type StudioPromptOptions = {
  title: string;
  description?: string;
  label?: string;
  defaultValue?: string;
  placeholder?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  required?: boolean;
  maxLength?: number;
};

export type StudioToastOptions = {
  title: string;
  description?: string;
  type?: StudioFeedbackTone;
  duration?: number;
  dedupeKey?: string;
};

export type StudioToastRecord = StudioToastOptions & {
  id: string;
  type: StudioFeedbackTone;
  duration: number;
};

export type StudioFeedbackApi = {
  confirm: (options: StudioConfirmOptions) => Promise<boolean>;

  prompt: (options: StudioPromptOptions) => Promise<string | null>;

  dialog: (options: StudioDialogOptions) => Promise<string | null>;

  notify: (options: StudioToastOptions) => string;

  dismiss: (id: string) => void;
};

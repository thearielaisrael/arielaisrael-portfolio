"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import StudioDialog from "./StudioDialog";
import StudioToast from "./StudioToast";

import type {
  StudioFeedbackApi,
  StudioDialogOptions,
  StudioConfirmOptions,
  StudioPromptOptions,
  StudioToastOptions,
  StudioToastRecord,
} from "./types";

import "./StudioFeedback.css";

type PendingDialog = {
  id: number;
  options: StudioDialogOptions;
  prompt?: StudioPromptOptions;
  resolve: (value: string | null) => void;
};

const StudioFeedbackContext = createContext<StudioFeedbackApi | null>(null);

const defaultDurations = {
  success: 4000,
  info: 5000,
  warning: 8000,
  error: 0,
};

export function useStudioFeedback() {
  const feedback = useContext(StudioFeedbackContext);

  if (!feedback) {
    throw new Error("useStudioFeedback must be used within StudioFeedbackProvider.");
  }

  return feedback;
}

export default function StudioFeedbackProvider({ children }: { children: ReactNode }) {
  const nextIdRef = useRef(0);

  const pendingRef = useRef<PendingDialog | null>(null);

  const [pending, setPending] = useState<PendingDialog | null>(null);

  const [promptValue, setPromptValue] = useState("");

  const [toasts, setToasts] = useState<StudioToastRecord[]>([]);

  const requestDialog = useCallback(
    (options: StudioDialogOptions, prompt?: StudioPromptOptions): Promise<string | null> => {
      // Do not overwrite an unresolved decision.
      // A simultaneous request is safely cancelled.
      if (pendingRef.current) {
        return Promise.resolve(null);
      }

      return new Promise((resolve) => {
        const request: PendingDialog = {
          id: ++nextIdRef.current,
          options,
          prompt,
          resolve,
        };

        pendingRef.current = request;

        setPromptValue(prompt?.defaultValue ?? "");

        setPending(request);
      });
    },
    [],
  );

  const settleDialog = useCallback((value: string | null) => {
    const request = pendingRef.current;

    if (!request) return;

    pendingRef.current = null;

    setPending(null);

    request.resolve(value);
  }, []);

  useEffect(() => {
    return () => {
      const request = pendingRef.current;

      pendingRef.current = null;

      request?.resolve(null);
    };
  }, []);

  const dialog = useCallback(
    (options: StudioDialogOptions) => requestDialog(options),
    [requestDialog],
  );

  const confirm = useCallback(
    async (options: StudioConfirmOptions) => {
      const result = await requestDialog({
        title: options.title,
        description: options.description,
        tone: options.tone ?? (options.variant === "danger" ? "warning" : "info"),
        cancelActionId: "cancel",
        actions: [
          {
            id: "cancel",
            label: options.cancelLabel ?? "Cancel",
            variant: "default",
          },
          {
            id: "confirm",
            label: options.confirmLabel ?? "Continue",
            variant: options.variant ?? "primary",
          },
        ],
      });

      return result === "confirm";
    },
    [requestDialog],
  );

  const prompt = useCallback(
    (options: StudioPromptOptions) =>
      requestDialog(
        {
          title: options.title,
          description: options.description,
          tone: "info",
          cancelActionId: "cancel",
          actions: [
            {
              id: "cancel",
              label: options.cancelLabel ?? "Cancel",
              variant: "default",
            },
            {
              id: "submit",
              label: options.confirmLabel ?? "Continue",
              variant: "primary",
            },
          ],
        },
        options,
      ),
    [requestDialog],
  );

  const dismiss = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback((options: StudioToastOptions) => {
    const type = options.type ?? "info";

    const id = options.dedupeKey ?? `studio-toast-${++nextIdRef.current}`;

    const toast: StudioToastRecord = {
      ...options,
      id,
      type,
      duration: options.duration ?? defaultDurations[type],
    };

    setToasts((current) => {
      const remaining = current.filter((item) => item.id !== id);

      const next = [...remaining, toast];

      // Persistent errors take precedence over
      // routine informational messages.
      while (next.length > 3) {
        const disposableIndex = next.findIndex((item) => item.duration > 0);

        next.splice(disposableIndex >= 0 ? disposableIndex : 0, 1);
      }

      return next;
    });

    return id;
  }, []);

  const promptInvalid = Boolean(
    pending?.prompt?.required !== false && pending?.prompt && !promptValue.trim(),
  );

  function handleAction(actionId: string) {
    if (!pending) return;

    if (actionId === pending.options.cancelActionId) {
      settleDialog(null);
      return;
    }

    if (pending.prompt && actionId === "submit") {
      if (promptInvalid) return;

      settleDialog(promptValue.trim());
      return;
    }

    settleDialog(actionId);
  }

  return (
    <StudioFeedbackContext.Provider
      value={{
        confirm,
        prompt,
        dialog,
        notify,
        dismiss,
      }}
    >
      {children}

      {pending && (
        <StudioDialog
          key={pending.id}
          title={pending.options.title}
          description={pending.options.description}
          tone={pending.options.tone}
          onClose={() => settleDialog(null)}
        >
          <form
            className="studio-feedback-dialog-body"
            onSubmit={(event) => {
              event.preventDefault();

              if (pending.prompt) {
                handleAction("submit");
              }
            }}
          >
            {pending.prompt && (
              <label className="studio-feedback-field">
                <span>{pending.prompt.label ?? "Name"}</span>

                <input
                  className="studio-feedback-input"
                  type="text"
                  autoFocus
                  value={promptValue}
                  placeholder={pending.prompt.placeholder}
                  maxLength={pending.prompt.maxLength ?? 200}
                  onChange={(event) => setPromptValue(event.target.value)}
                />
              </label>
            )}

            <div
              className="studio-feedback-actions"
              data-stacked={pending.options.actions.length > 2 ? "true" : "false"}
            >
              {pending.options.actions.map((action) => {
                const isPromptSubmit = Boolean(pending.prompt) && action.id === "submit";

                return (
                  <button
                    key={action.id}
                    type={isPromptSubmit ? "submit" : "button"}
                    autoFocus={!pending.prompt && action.id === pending.options.cancelActionId}
                    disabled={isPromptSubmit && promptInvalid}
                    className="studio-feedback-button"
                    data-variant={action.variant ?? "default"}
                    onClick={isPromptSubmit ? undefined : () => handleAction(action.id)}
                  >
                    {action.label}
                  </button>
                );
              })}
            </div>
          </form>
        </StudioDialog>
      )}

      <div
        className="studio-feedback-toast-host"
        aria-label="Studio notifications"
        data-studio-export-ignore="true"
      >
        {toasts.map((toast) => (
          <StudioToast key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </div>
    </StudioFeedbackContext.Provider>
  );
}

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils.js";

let nextId = 0;
const listeners = new Set();
const timers = new Map();
let toasts = [];

function notify() {
  listeners.forEach((listener) => listener(toasts));
}

function dismissToast(id) {
  if (timers.has(id)) {
    clearTimeout(timers.get(id));
    timers.delete(id);
  }

  toasts = toasts.filter((toast) => toast.id !== id);
  notify();
}

function pushToast({ title, description, variant = "default" }) {
  const id = String(++nextId);
  const toast = { id, title, description, variant };

  toasts = [toast, ...toasts].slice(0, 4);
  notify();

  const timer = setTimeout(() => dismissToast(id), 4000);
  timers.set(id, timer);

  return id;
}

export const toast = Object.assign(
  (message, options = {}) => {
    if (typeof message === "string") {
      return pushToast({ title: message, ...options });
    }

    return pushToast(message || options);
  },
  {
    success(message, options = {}) {
      return pushToast({
        title: typeof message === "string" ? message : message?.title,
        description:
          typeof message === "object" ? message?.description : options.description,
        variant: "success",
      });
    },
    error(message, options = {}) {
      return pushToast({
        title: typeof message === "string" ? message : message?.title,
        description:
          typeof message === "object" ? message?.description : options.description,
        variant: "error",
      });
    },
    info(message, options = {}) {
      return pushToast({
        title: typeof message === "string" ? message : message?.title,
        description:
          typeof message === "object" ? message?.description : options.description,
        variant: "info",
      });
    },
  }
);

export function Toaster() {
  const [items, setItems] = useState(toasts);

  useEffect(() => {
    const listener = (next) => setItems([...next]);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3 sm:right-6 sm:top-6"
    >
      {items.map((item) => {
        const palette =
          item.variant === "success"
            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-100"
            : item.variant === "error"
            ? "border-red-500/30 bg-red-500/10 text-red-100"
            : item.variant === "info"
            ? "border-sky-500/30 bg-sky-500/10 text-sky-100"
            : "border-border bg-card text-foreground";

        return (
          <div
            key={item.id}
            className={cn(
              "pointer-events-auto rounded-2xl border px-4 py-3 shadow-elegant backdrop-blur-xl",
              palette
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium">{item.title}</p>
                {item.description ? (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(item.id)}
                className="text-xs text-muted-foreground transition-smooth hover:text-foreground"
                aria-label="Dismiss notification"
              >
                Close
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

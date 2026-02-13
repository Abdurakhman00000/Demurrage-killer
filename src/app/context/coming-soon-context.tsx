"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { Sparkles, X } from "lucide-react";

type ComingSoonOptions = {
  title?: string;
  description?: string;
};

const defaultOptions: ComingSoonOptions = {
  title: "Coming Soon",
  description:
    "We are building this feature to make your demurrage control even smarter. Stay tuned — it will be available in a future update.",
};

const ComingSoonContext = createContext<((options?: ComingSoonOptions) => void) | null>(null);

export function useComingSoon() {
  const open = useContext(ComingSoonContext);
  if (!open) throw new Error("useComingSoon must be used within ComingSoonProvider");
  return open;
}

export function ComingSoonProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<ComingSoonOptions>(defaultOptions);

  const openComingSoon = useCallback((overrides?: ComingSoonOptions) => {
    setOptions({ ...defaultOptions, ...overrides });
    setOpen(true);
  }, []);

  return (
    <ComingSoonContext.Provider value={openComingSoon}>
      {children}
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="coming-soon-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-amber-200 bg-amber-50">
                <Sparkles className="h-7 w-7 text-amber-600" />
              </div>
              <h2 id="coming-soon-title" className="text-xl font-semibold text-slate-900">
                {options.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {options.description}
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-6 rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </ComingSoonContext.Provider>
  );
}

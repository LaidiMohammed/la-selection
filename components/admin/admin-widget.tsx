"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, EyeOff, Loader2, Lock, X } from "lucide-react";
import { useAdmin } from "@/components/providers/admin-provider";

export function AdminWidget() {
  const { widgetOpen, closeWidget, unlock } = useAdmin();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState(false);
  const [attempting, setAttempting] = useState(false);

  useEffect(() => {
    if (widgetOpen) {
      setPassword("");
      setError(false);
      setShow(false);
      setAttempting(false);
    }
  }, [widgetOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (attempting || !password) return;
    setAttempting(true);
    setTimeout(() => {
      const ok = unlock(password);
      if (!ok) {
        setError(true);
        setPassword("");
        setAttempting(false);
      }
    }, 450);
  };

  return (
    <AnimatePresence>
      {widgetOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink-950/85 p-5 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Admin access"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-sm"
          >
            <motion.div
              animate={error ? { x: [0, -10, 10, -8, 8, -4, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900 p-8 shadow-lift"
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/10 blur-3xl"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={closeWidget}
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/5 hover:text-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/10 text-gold-light">
                <Lock className="h-6 w-6" />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-gold">
                La Sélection
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold uppercase tracking-wide text-white">
                Admin Access
              </h2>
              <p className="mt-2 text-sm text-white/45">
                Restricted area. Enter the secret passphrase to continue.
              </p>

              <form onSubmit={handleSubmit} className="mt-6">
                <div className="relative">
                  <input
                    type={show ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError(false);
                    }}
                    placeholder="••••••"
                    autoFocus
                    className="w-full rounded-2xl border border-white/10 bg-ink-950/80 py-3.5 pl-5 pr-12 text-sm tracking-widest text-white placeholder-white/25 outline-none transition-colors focus:border-gold/50"
                    aria-label="Admin password"
                    aria-invalid={error}
                  />
                  <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-xl text-white/40 transition-colors hover:text-white"
                    aria-label={show ? "Hide password" : "Show password"}
                  >
                    {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {error && (
                  <p className="mt-2 text-xs text-red-400" role="alert">
                    Wrong passphrase — try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={attempting || !password}
                  className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-xs font-semibold uppercase tracking-[0.25em] text-ink-950 transition-colors hover:bg-gold-light disabled:opacity-50"
                >
                  {attempting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Checking…
                    </>
                  ) : (
                    <>Unlock Dashboard</>
                  )}
                </button>
              </form>

              <button
                type="button"
                onClick={closeWidget}
                className="mt-4 w-full text-center text-[10px] uppercase tracking-[0.3em] text-white/35 transition-colors hover:text-white/70"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
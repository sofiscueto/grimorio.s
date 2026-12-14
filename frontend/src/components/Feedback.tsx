"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FLASH_COOKIE } from "@/lib/constants";
import { AlertTriangle, CheckCircle2, Info, LogOut, Sparkles, Trash2, X, XCircle, type LucideIcon } from "lucide-react";

/*
 * Avisos (canto da tela) e janelas de confirmação do site inteiro, no mesmo padrão da Locadora.
 * Use `const { toast, confirm } = useFeedback()`:
 *   toast("success", "Mapa salvo", "As posições da Sofia foram atualizadas.")
 *   if (await confirm({ title: "Excluir a Sofia?", tone: "danger" })) { ... }
 */

export type ToastTone = "success" | "error" | "info" | "magic";

interface ToastItem {
  id: number;
  tone: ToastTone;
  title: string;
  message?: string;
}

const TOAST_MS = 4500;

const TONES: Record<ToastTone, { icon: LucideIcon; color: string }> = {
  success: { icon: CheckCircle2, color: "#6ee7b7" },
  error: { icon: XCircle, color: "#ff8a8a" },
  info: { icon: Info, color: "#9fc3ff" },
  magic: { icon: Sparkles, color: "#c9b2ff" },
};

/* ---------------------------------------------------------------- aviso que atravessa um redirecionamento */

/**
 * As ações do servidor (entrar, criar conta, sair) deixam um aviso no cookie FLASH_COOKIE antes de redirecionar.
 * Ao chegar na nova tela, o site mostra o aviso e apaga o cookie.
 */
function takeFlash(): Omit<ToastItem, "id"> | null {
  const raw = document.cookie.split("; ").find((c) => c.startsWith(`${FLASH_COOKIE}=`));
  if (!raw) return null;
  document.cookie = `${FLASH_COOKIE}=; path=/; max-age=0`;
  try {
    return JSON.parse(decodeURIComponent(raw.slice(FLASH_COOKIE.length + 1)));
  } catch {
    return null;
  }
}

/* ---------------------------------------------------------------- confirmação */

export interface ConfirmOptions {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "danger" | "default";
  icon?: "delete" | "logout" | "alert";
}

const CONFIRM_ICONS: Record<NonNullable<ConfirmOptions["icon"]>, LucideIcon> = {
  delete: Trash2,
  logout: LogOut,
  alert: AlertTriangle,
};

/* ---------------------------------------------------------------- contexto */

interface FeedbackContext {
  toast: (tone: ToastTone, title: string, message?: string) => void;
  confirm: (options: ConfirmOptions) => Promise<boolean>;
}

const Ctx = createContext<FeedbackContext | null>(null);

export function useFeedback() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useFeedback precisa estar dentro do FeedbackProvider");
  return ctx;
}

/** Mensagem de erro legível a partir do que a API devolveu. */
export function errorText(error: unknown, fallback = "Tente de novo em alguns instantes.") {
  return error instanceof Error && error.message ? error.message : fallback;
}

function ToastCard({ toast, onClose }: { toast: ToastItem; onClose: () => void }) {
  const tone = TONES[toast.tone];
  const Icon = tone.icon;

  useEffect(() => {
    const timer = setTimeout(onClose, TOAST_MS);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -14, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40, scale: 0.96, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      role={toast.tone === "error" ? "alert" : "status"}
      className="pointer-events-auto relative w-[22rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-[#100c1d]/92 text-white ring-1 ring-white/10 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.9)] backdrop-blur-xl"
    >
      {/* brilho suave da cor do aviso */}
      <span
        aria-hidden
        className="pointer-events-none absolute -left-10 -top-12 h-32 w-32 rounded-full opacity-25 blur-2xl"
        style={{ background: tone.color }}
      />
      <div className="relative flex items-start gap-3 p-4 pr-11">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
          style={{ color: tone.color, background: `color-mix(in srgb, ${tone.color} 14%, transparent)`, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${tone.color} 25%, transparent)` }}
        >
          <Icon className="h-[18px] w-[18px]" />
        </span>
        <div className="min-w-0 pt-0.5">
          <p className="text-[0.9375rem] font-semibold leading-snug">{toast.title}</p>
          {toast.message && <p className="mt-0.5 text-sm leading-snug text-white/60">{toast.message}</p>}
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar aviso"
        className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full text-white/40 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
      <motion.span
        aria-hidden
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: TOAST_MS / 1000, ease: "linear" }}
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left"
        style={{ background: tone.color }}
      />
    </motion.div>
  );
}

export default function FeedbackProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [dialog, setDialog] = useState<ConfirmOptions | null>(null);
  const resolver = useRef<((ok: boolean) => void) | null>(null);
  const nextId = useRef(0);
  const pathname = usePathname();

  const toast = useCallback((tone: ToastTone, title: string, message?: string) => {
    const id = ++nextId.current;
    setToasts((list) => [...list.slice(-3), { id, tone, title, message }]);
  }, []);

  const dismiss = useCallback((id: number) => setToasts((list) => list.filter((t) => t.id !== id)), []);

  const confirm = useCallback((options: ConfirmOptions) => {
    resolver.current?.(false);
    setDialog(options);
    return new Promise<boolean>((resolve) => {
      resolver.current = resolve;
    });
  }, []);

  const answer = useCallback((ok: boolean) => {
    resolver.current?.(ok);
    resolver.current = null;
    setDialog(null);
  }, []);

  // Mostra o aviso guardado antes de um redirecionamento, ao chegar na nova tela
  useEffect(() => {
    const flash = takeFlash();
    if (flash) toast(flash.tone, flash.title, flash.message);
  }, [pathname, toast]);

  useEffect(() => {
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && answer(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dialog, answer]);

  const danger = dialog?.tone === "danger";
  const DialogIcon = CONFIRM_ICONS[dialog?.icon ?? (danger ? "delete" : "alert")];
  const accent = danger ? "#ff8a8a" : "#c9b2ff";

  return (
    <Ctx.Provider value={{ toast, confirm }}>
      {children}

      <div className="pointer-events-none fixed inset-x-4 top-4 z-[100] flex flex-col items-center gap-3 sm:inset-x-auto sm:right-5 sm:top-20 sm:items-end">
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <ToastCard key={t.id} toast={t} onClose={() => dismiss(t.id)} />
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {dialog && (
          <motion.div
            key="confirm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-end justify-center bg-[#05030b]/60 p-4 backdrop-blur-sm sm:items-center"
            onClick={() => answer(false)}
          >
            <motion.div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="confirm-title"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-3xl bg-[#100c1d] p-7 text-center text-white ring-1 ring-white/10 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
                style={{ background: accent }}
              />
              <motion.span
                initial={{ scale: 0.6, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.05 }}
                className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
                style={{ color: accent, background: `color-mix(in srgb, ${accent} 14%, transparent)`, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${accent} 30%, transparent)` }}
              >
                <DialogIcon className="h-7 w-7" />
              </motion.span>
              <h2 id="confirm-title" className="relative font-serif text-[1.75rem] font-medium leading-tight">
                {dialog.title}
              </h2>
              {dialog.description && <p className="relative mt-2 text-sm leading-relaxed text-white/60">{dialog.description}</p>}
              <div className="relative mt-7 flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => answer(false)}
                  className="flex-1 rounded-full px-5 py-3 text-sm font-semibold text-white/85 ring-1 ring-white/15 transition-colors hover:bg-white/10 cursor-pointer"
                >
                  {dialog.cancelLabel ?? "Cancelar"}
                </button>
                <button
                  type="button"
                  autoFocus
                  onClick={() => answer(true)}
                  className={`flex-1 rounded-full px-5 py-3 text-sm font-bold transition-[filter] hover:brightness-110 cursor-pointer ${
                    danger ? "bg-[#e5484d] text-white" : "bg-[#b79bff] text-[#140d26]"
                  }`}
                >
                  {dialog.confirmLabel ?? "Confirmar"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

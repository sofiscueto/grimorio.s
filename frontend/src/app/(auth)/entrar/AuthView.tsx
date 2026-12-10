"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react";
import HeroBackground from "@/components/HeroBackground";
import Wordmark from "@/components/Wordmark";
import { SITE_TAGLINE } from "@/lib/brand";
import { loginAction, registerAction, type AuthState } from "../actions";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Fundo da tela de entrar: o grimório ainda fechado, prestes a abrir (na página inicial ele aparece aberto).
 * No computador o livro fica à esquerda e o lado direito é vazio para o formulário; no celular, o livro fica em cima.
 */
const LOGIN_BG = { desktop: "/images/login-bg.webp", mobile: "/images/login-bg-mobile.webp" };

type Mode = "entrar" | "criar";

const FIELD =
  "h-12 w-full rounded-2xl border border-white/15 bg-white/[0.05] pl-11 pr-4 text-[15px] text-white placeholder:text-white/40 outline-none transition-[border-color,box-shadow] hover:border-white/25 focus:border-[#a98bff] focus:bg-white/[0.07] focus:shadow-[0_0_0_3px_rgb(169_139_255/0.25)]";

/** Regras de senha mostradas ao vivo (mesmo padrão do FAS; o backend confere as mesmas). */
const PASSWORD_RULES = [
  { label: "8 caracteres ou mais", test: (s: string) => s.length >= 8 },
  { label: "Uma letra maiúscula", test: (s: string) => /[A-Z]/.test(s) },
  { label: "Uma letra minúscula", test: (s: string) => /[a-z]/.test(s) },
  { label: "Um número ou símbolo", test: (s: string) => /[^A-Za-z]/.test(s) },
];

/**
 * `useActionState` sem o reset automático do React 19 (igual ao useActionForm da Locadora): o envio passa por
 * onSubmit + preventDefault, então o formulário mantém o que foi digitado quando o servidor devolve erro.
 */
function useAuthForm(action: (state: AuthState, formData: FormData) => Promise<AuthState>) {
  const [state, dispatch, isPending] = useActionState(action, {});
  const formRef = useRef<HTMLFormElement>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => dispatch(formData));
  }

  // Depois de um erro, limpa só as senhas e põe o foco no primeiro campo com problema
  useEffect(() => {
    const form = formRef.current;
    if (!form || !state.error) return;
    form.querySelectorAll<HTMLInputElement>('input[type="password"], input[data-password]').forEach((input) => (input.value = ""));
    const firstInvalid = state.errors ? Object.keys(state.errors)[0] : undefined;
    const target = (firstInvalid && form.elements.namedItem(firstInvalid)) || form.elements.namedItem("password");
    if (target instanceof HTMLInputElement) target.focus();
  }, [state]);

  return { state, formRef, onSubmit, isPending };
}

/** `voltar`: página para onde a pessoa volta depois de entrar (ex.: o teste que ela quis fazer). */
export default function AuthView({ initialMode, voltar }: { initialMode: Mode; voltar?: string }) {
  const [mode, setMode] = useState<Mode>(initialMode);

  return (
    <main className="dark relative min-h-svh overflow-hidden bg-[#08070f] text-white">
      {/* Fundo preso à tela (fixed): não muda de tamanho quando o formulário cresce, então nada "pula" */}
      <div aria-hidden className="fixed inset-0">
        {/* a imagem já deixa o lado do formulário vazio: ocupa a tela toda, presa à esquerda (o livro nunca é cortado) */}
        <div className="absolute inset-0">
          <HeroBackground desktop={LOGIN_BG.desktop} mobile={LOGIN_BG.mobile} desktopPosition="object-left" mobilePosition="object-top" />
        </div>
        {/* no computador, um leve escurecimento atrás do formulário */}
        <div className="absolute inset-0 hidden bg-linear-to-l from-[#07040f]/70 via-transparent via-45% to-transparent lg:block" />
        {/* no celular/tablet escurece embaixo, onde fica o formulário */}
        <div className="absolute inset-0 bg-linear-to-t from-[#07040f] via-[#07040f]/70 via-35% to-transparent lg:hidden" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-svh max-w-7xl flex-col px-5 py-6 md:px-10">
        <Link href={voltar ?? "/"} className="inline-flex w-fit items-center gap-1.5 rounded-full bg-black/30 px-4 py-2 text-sm font-semibold text-white/85 ring-1 ring-white/15 backdrop-blur hover:bg-black/45 hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Voltar ao site
        </Link>
        <div className="flex flex-1 items-end justify-end py-10 lg:items-start lg:pt-[14vh]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="w-full max-w-md"
          >
            <Wordmark className="text-[26px] text-[#c9b2ff]" />
            <h1 className="mt-3 font-serif text-5xl font-medium leading-[1.02] sm:text-6xl">
              {SITE_TAGLINE.replace(/ mundo$/, "")} <em className="text-[#b79bff]">mundo</em>
            </h1>
            <p className="mt-4 text-white/75">Descubra quem você e seus amigos são em cada universo, guarde tudo num lugar só e compare quando quiser.</p>

            <div className="relative mt-7 rounded-[28px] bg-[#120a24]/80 p-6 ring-1 ring-white/12 backdrop-blur-2xl shadow-[0_40px_90px_-40px_rgb(0_0_0/0.9)] sm:p-7">
              {/* Abas Entrar / Criar conta */}
              <div role="tablist" className="mb-6 grid grid-cols-2 rounded-full bg-white/[0.06] p-1 ring-1 ring-white/10">
                {(["entrar", "criar"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={mode === m}
                    onClick={() => setMode(m)}
                    className={`relative rounded-full py-2.5 text-sm font-semibold transition-colors cursor-pointer ${mode === m ? "text-[#160b2c]" : "text-white/75 hover:text-white"}`}
                  >
                    {mode === m && (
                      <motion.span layoutId="auth-tab" className="absolute inset-0 rounded-full bg-[#b79bff]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    )}
                    <span className="relative">{m === "entrar" ? "Entrar" : "Criar conta"}</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, x: mode === "criar" ? 24 : -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: mode === "criar" ? -24 : 24 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  {mode === "entrar" ? <LoginForm voltar={voltar} onSwitch={() => setMode("criar")} /> : <RegisterForm voltar={voltar} onSwitch={() => setMode("entrar")} />}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

function LoginForm({ onSwitch, voltar }: { onSwitch: () => void; voltar?: string }) {
  const { state, formRef, onSubmit, isPending } = useAuthForm(loginAction);
  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-4" noValidate>
      {voltar && <input type="hidden" name="voltar" value={voltar} />}
      <Field label="E-mail" icon={<Mail className="h-4 w-4" />} name="email" type="email" autoComplete="username" required error={state.errors?.email} />
      <PasswordField label="Senha" name="password" autoComplete="current-password" required error={state.errors?.password} />
      <FormAlert message={state.error} />
      <Submit pending={isPending} label="Entrar" pendingLabel="Entrando…" />
      <p className="text-center text-sm text-white/70">
        Primeira vez por aqui?{" "}
        <button type="button" onClick={onSwitch} className="font-semibold text-[#c9b2ff] underline-offset-4 hover:underline cursor-pointer">
          Criar uma conta
        </button>
      </p>
    </form>
  );
}

function RegisterForm({ onSwitch, voltar }: { onSwitch: () => void; voltar?: string }) {
  const { state, formRef, onSubmit, isPending } = useAuthForm(registerAction);
  const [password, setPassword] = useState("");
  const strong = PASSWORD_RULES.every((r) => r.test(password));

  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-4" noValidate>
      {voltar && <input type="hidden" name="voltar" value={voltar} />}
      <Field label="Nome" icon={<User className="h-4 w-4" />} name="name" autoComplete="name" required maxLength={80} error={state.errors?.name} />
      <Field label="E-mail" icon={<Mail className="h-4 w-4" />} name="email" type="email" autoComplete="email" required error={state.errors?.email} />
      <PasswordField
        label="Senha"
        name="password"
        autoComplete="new-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={state.errors?.password}
      />
      <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs" aria-label="Regras da senha">
        {PASSWORD_RULES.map((rule) => {
          const ok = rule.test(password);
          return (
            <li key={rule.label} className={`flex items-center gap-1.5 transition-colors ${ok ? "text-[#9fe0a8]" : "text-white/60"}`}>
              <span className={`flex h-4 w-4 items-center justify-center rounded-full ${ok ? "bg-[#9fe0a8]/20" : "bg-white/10"}`}>
                {ok && <Check className="h-3 w-3" strokeWidth={3} />}
              </span>
              {rule.label}
            </li>
          );
        })}
      </ul>
      <PasswordField label="Confirme a senha" name="confirm" autoComplete="new-password" required error={state.errors?.confirm} />
      <FormAlert message={state.error} />
      <Submit pending={isPending} disabled={!strong} label="Criar minha conta" pendingLabel="Criando…" />
      <p className="text-center text-sm text-white/70">
        Já tem conta?{" "}
        <button type="button" onClick={onSwitch} className="font-semibold text-[#c9b2ff] underline-offset-4 hover:underline cursor-pointer">
          Entrar
        </button>
      </p>
    </form>
  );
}

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: ReactNode;
  error?: string;
}

function Field({ label, icon, error, name, ...props }: FieldProps) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium text-white/85">{label}</span>
      <span className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/55">{icon}</span>
        <input name={name} id={name} aria-invalid={error ? true : undefined} className={`${FIELD} ${error ? "border-[#ff8a6b]" : ""}`} {...props} />
      </span>
      {error && <FieldError text={error} />}
    </label>
  );
}

/** Campo de senha com o "olhinho" para mostrar o que foi digitado (mesmo componente da Locadora). */
function PasswordField({ label, error, name, ...props }: Omit<FieldProps, "icon" | "type">) {
  const [visible, setVisible] = useState(false);
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium text-white/85">{label}</span>
      <span className="relative">
        <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/55" />
        <input
          name={name}
          id={name}
          data-password
          type={visible ? "text" : "password"}
          aria-invalid={error ? true : undefined}
          className={`${FIELD} pr-12 ${error ? "border-[#ff8a6b]" : ""}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Esconder senha" : "Mostrar senha"}
          className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </span>
      {error && <FieldError text={error} />}
    </label>
  );
}

/** Mensagem curta embaixo do campo (tira o prefixo "Senha: " que o backend coloca). */
function FieldError({ text }: { text: string }) {
  const i = text.indexOf(": ");
  const message = i >= 0 ? text.slice(i + 2) : text;
  return <span className="text-xs font-medium text-[#ffb199]">{message.charAt(0).toUpperCase() + message.slice(1)}</span>;
}

function FormAlert({ message }: { message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          role="alert"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="rounded-xl bg-[#ff8a6b]/12 px-3.5 py-2.5 text-sm text-[#ffb199] ring-1 ring-[#ff8a6b]/30"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function Submit({ pending, disabled, label, pendingLabel }: { pending: boolean; disabled?: boolean; label: string; pendingLabel: string }) {
  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="group mt-1 flex h-12 items-center justify-center gap-2 rounded-full bg-[#b79bff] text-[15px] font-semibold text-[#160b2c] transition-colors hover:bg-[#cbb6ff] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
    >
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      <span>{pending ? pendingLabel : label}</span>
      {!pending && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
    </button>
  );
}

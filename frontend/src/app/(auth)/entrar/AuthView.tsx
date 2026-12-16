"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight, AtSign, Check, Eye, EyeOff, Loader2, Lock, Mail, MailCheck, User } from "lucide-react";
import Starfield from "@/components/Starfield";
import Wordmark from "@/components/Wordmark";
import GrimoireMark from "@/components/GrimoireMark";
import WaveText from "@/components/WaveText";
import { SITE_TAGLINE } from "@/lib/brand";
import { usernameDisponivel } from "@/lib/api";
import { limparUsername, regraUsername } from "@/lib/username";
import { forgotAction, loginAction, registerAction, resetAction, type AuthState } from "../actions";

const EASE = [0.22, 1, 0.36, 1] as const;

export type Mode = "entrar" | "criar" | "esqueci";

const FIELD =
  "h-12 w-full rounded-2xl border border-white/15 bg-white/[0.05] pl-11 pr-4 text-[0.9375rem] text-white placeholder:text-white/40 outline-none transition-[border-color,box-shadow] hover:border-white/25 focus:border-[#a98bff] focus:bg-white/[0.07] focus:shadow-[0_0_0_3px_rgb(169_139_255/0.25)]";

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
    <AuthShell voltar={voltar}>
      {mode === "esqueci" ? (
        <EsqueciForm onVoltar={() => setMode("entrar")} />
      ) : (
        <>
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
              {mode === "entrar" ? (
                <LoginForm voltar={voltar} onSwitch={() => setMode("criar")} onForgot={() => setMode("esqueci")} />
              ) : (
                <RegisterForm voltar={voltar} onSwitch={() => setMode("entrar")} />
              )}
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </AuthShell>
  );
}

/** O céu, a marca do Grimório e o cartão do formulário: a mesma moldura para entrar, criar conta e trocar a senha. */
export function AuthShell({ voltar, children }: { voltar?: string; children: ReactNode }) {
  return (
    <main className="dark sky relative min-h-svh overflow-hidden text-white">
      {/* Mesmo céu estrelado da página inicial, preso à tela (fixed): não muda quando o formulário cresce */}
      <div aria-hidden className="fixed inset-0">
        <Starfield />
      </div>

      <div className="relative z-10 mx-auto flex min-h-svh max-w-7xl flex-col px-5 py-6 md:px-10">
        <Link href={voltar ?? "/"} className="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-white/65 transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Voltar ao site
        </Link>
        <div className="flex flex-1 items-center justify-center py-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="w-full max-w-sm"
          >
            <div className="flex flex-col items-center text-center">
              <GrimoireMark className="h-32 w-32 sm:h-36 sm:w-36" girar glow={11} />
              <Wordmark className="mt-3 text-[2.75rem] text-[#e2cbff] sm:text-[3.25rem]" />
              <h1 className="mt-3 font-serif text-2xl font-medium leading-[1.1] text-white/80">
                <WaveText trechos={[{ texto: SITE_TAGLINE.replace(/ mundo$/, "") }, { texto: "mundo", className: "italic text-[#b79bff]" }]} />
              </h1>
            </div>

            <div className="relative mt-8 rounded-[28px] bg-white/[0.03] p-6 ring-1 ring-white/10 backdrop-blur-xl sm:p-7">{children}</div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

function LoginForm({ onSwitch, onForgot, voltar }: { onSwitch: () => void; onForgot: () => void; voltar?: string }) {
  const { state, formRef, onSubmit, isPending } = useAuthForm(loginAction);
  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-4" noValidate>
      {voltar && <input type="hidden" name="voltar" value={voltar} />}
      <Field label="E-mail" icon={<Mail className="h-4 w-4" />} name="email" type="email" autoComplete="username" required error={state.errors?.email} />
      <PasswordField label="Senha" name="password" autoComplete="current-password" required error={state.errors?.password} />
      <button type="button" onClick={onForgot} className="-mt-2 w-fit justify-self-end text-sm font-semibold text-[#c9b2ff] underline-offset-4 hover:underline cursor-pointer">
        Esqueci minha senha
      </button>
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
      <UsernameField error={state.errors?.username} />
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
      <RegrasSenha password={password} />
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

/** Pede o link de nova senha. Depois de enviar, a mensagem é a mesma para qualquer e-mail (não entrega quem tem conta). */
function EsqueciForm({ onVoltar }: { onVoltar: () => void }) {
  const { state, formRef, onSubmit, isPending } = useAuthForm(forgotAction);
  return (
    <div>
      <button type="button" onClick={onVoltar} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white/70 hover:text-white cursor-pointer">
        <ArrowLeft className="h-4 w-4" />
        Voltar para entrar
      </button>
      {state.enviado ? (
        <div role="status" className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#b79bff]/15 text-[#c9b2ff]">
            <MailCheck className="h-7 w-7" />
          </span>
          <h2 className="mt-4 font-serif text-2xl text-white">Confira o seu e-mail</h2>
          <p className="mt-2 text-sm text-white/70">
            Se existir uma conta com <strong className="break-all font-semibold text-white">{state.enviado}</strong>, mandamos um link para escolher uma senha nova.
          </p>
          <p className="mt-3 text-xs text-white/55">O link vale por 1 hora e só funciona uma vez. Não chegou? Olhe o spam ou peça de novo daqui a pouco.</p>
        </div>
      ) : (
        <form ref={formRef} onSubmit={onSubmit} className="grid gap-4" noValidate>
          <div>
            <h2 className="font-serif text-2xl text-white">Esqueci minha senha</h2>
            <p className="mt-1 text-sm text-white/70">Digite o e-mail da sua conta e mandamos um link para você escolher uma senha nova.</p>
          </div>
          <Field label="E-mail" icon={<Mail className="h-4 w-4" />} name="email" type="email" autoComplete="email" required error={state.errors?.email} />
          <FormAlert message={state.error} />
          <Submit pending={isPending} label="Mandar o link" pendingLabel="Mandando…" />
        </form>
      )}
    </div>
  );
}

/** Senha nova pelo link do e-mail (página /entrar/nova-senha). */
export function NovaSenhaForm({ token }: { token: string }) {
  const { state, formRef, onSubmit, isPending } = useAuthForm(resetAction);
  const [password, setPassword] = useState("");
  const strong = PASSWORD_RULES.every((r) => r.test(password));
  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-4" noValidate>
      <input type="hidden" name="token" value={token} />
      <div>
        <h2 className="font-serif text-2xl text-white">Escolha uma senha nova</h2>
        <p className="mt-1 text-sm text-white/70">Depois de salvar, você já entra com ela. Nos outros aparelhos, a sessão antiga se encerra.</p>
      </div>
      <PasswordField label="Senha nova" name="password" autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)} error={state.errors?.password} />
      <RegrasSenha password={password} />
      <PasswordField label="Confirme a senha nova" name="confirm" autoComplete="new-password" required error={state.errors?.confirm} />
      <FormAlert message={state.error} />
      <Submit pending={isPending} disabled={!strong} label="Salvar a senha nova" pendingLabel="Salvando…" />
    </form>
  );
}

function RegrasSenha({ password }: { password: string }) {
  return (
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
  );
}

/** Nome de usuário com "@" na frente e aviso ao vivo se já tem alguém com ele. */
function UsernameField({ error }: { error?: string }) {
  const [valor, setValor] = useState("");
  const [status, setStatus] = useState<{ para: string; ok: boolean; texto: string } | null>(null);
  const u = limparUsername(valor);
  const regra = u ? regraUsername(u) : null;

  useEffect(() => {
    if (!u || regra) return;
    let vivo = true;
    const t = setTimeout(async () => {
      try {
        const r = await usernameDisponivel(u);
        if (vivo) setStatus({ para: u, ok: r.disponivel, texto: r.disponivel ? `@${u} está livre` : (r.motivo ?? `Já tem alguém com @${u}`) });
      } catch {
        if (vivo) setStatus(null);
      }
    }, 350);
    return () => {
      vivo = false;
      clearTimeout(t);
    };
  }, [u, regra]);

  const aviso = error ?? regra ?? (status?.para === u ? status.texto : null);
  const ok = !error && !regra && status?.para === u && status.ok;
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium text-white/85">Nome de usuário</span>
      <span className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/50">
          <AtSign className="h-4 w-4" />
        </span>
        <input
          name="username"
          id="username"
          value={valor}
          onChange={(e) => setValor(e.target.value.replace(/\s/g, ""))}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={21}
          required
          placeholder="como seus amigos vão te achar"
          aria-invalid={error || regra || (status?.para === u && !status.ok) ? true : undefined}
          className={`${FIELD} ${error ? "border-[#ff8a6b]" : ""}`}
        />
      </span>
      {u && aviso && <span className={`text-xs ${ok ? "text-[#9fe0a8]" : "text-[#ffb59f]"}`}>{aviso}</span>}
    </label>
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
      className="group mt-1 flex h-12 items-center justify-center gap-2 rounded-full bg-[#b79bff] text-[0.9375rem] font-semibold text-[#160b2c] transition-colors hover:bg-[#cbb6ff] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
    >
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      <span>{pending ? pendingLabel : label}</span>
      {!pending && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
    </button>
  );
}

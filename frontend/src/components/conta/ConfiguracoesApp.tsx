"use client";

import { useActionState, useCallback, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { AtSign, Bell, Camera, Check, KeyRound, Loader2, LogOut, Mail, Pencil, Shield, UserRound } from "lucide-react";
import type { Person, PersonInput, User } from "@/types";
import * as api from "@/lib/api";
import { PASSWORD_RULES } from "@/lib/senha";
import { mascaraData } from "@/lib/mistico/data";
import { logoutAction, mudarSenhaAction, type SenhaState } from "@/app/(auth)/actions";
import Starfield from "../Starfield";
import Reveal from "../Reveal";
import Avatar from "../Avatar";
import PersonEditor from "../PersonEditor";
import FotoPerfil from "../amigos/FotoPerfil";
import { errorText, useFeedback } from "../Feedback";
import { avisarNotificacoes } from "../Notificacoes";
import EscolherUsername from "./EscolherUsername";

const CAMPO =
  "h-11 w-full rounded-xl border border-line bg-bg/70 px-3.5 text-base text-ink outline-none transition-shadow focus:border-violet focus:shadow-[0_0_0_4px_rgb(90_59_194/0.15)]";

/** Página Configurações: tudo que é da conta, num lugar só. */
export default function ConfiguracoesApp({ user, eu: euInicial }: { user: User; eu: Person | null }) {
  const [conta, setConta] = useState(user);
  const [eu, setEu] = useState(euInicial);
  const [fotoAberta, setFotoAberta] = useState(false);
  const [editandoDados, setEditandoDados] = useState(false);
  const [editandoUsername, setEditandoUsername] = useState(!user.username);
  const [salvandoAvisos, setSalvandoAvisos] = useState(false);
  const router = useRouter();
  const { toast } = useFeedback();
  const fecharFoto = useCallback(() => setFotoAberta(false), []);
  const fecharDados = useCallback(() => setEditandoDados(false), []);

  // a conta mudou (foto, nome, @): o cabeçalho também mostra, então busca de novo no servidor
  function atualizar(u: User) {
    setConta(u);
    router.refresh();
  }

  async function trocarAvisos() {
    setSalvandoAvisos(true);
    try {
      const u = await api.setEmailAvisos(!conta.email_avisos);
      setConta(u);
      toast("success", u.email_avisos ? "E-mails de aviso ligados" : "E-mails de aviso desligados");
    } catch (error) {
      toast("error", "Não deu para salvar", errorText(error));
    } finally {
      setSalvandoAvisos(false);
    }
  }

  async function salvarDados(input: PersonInput) {
    // conta sem a pessoa "você" ainda: cria e já marca como você
    const atualizada = eu ? await api.updatePerson(eu.id, input) : await api.markSelf((await api.createPerson(input)).id);
    setEu(atualizada);
    if (!eu) avisarNotificacoes();
    setEditandoDados(false);
    toast("success", "Seus dados foram salvos");
  }

  return (
    <main className="sky relative flex-grow overflow-hidden text-ink">
      <Starfield />
      <div className="relative mx-auto max-w-3xl px-5 pb-20 pt-28 md:px-8 md:pt-32">
        <Reveal className="text-center">
          <h1 className="font-serif text-5xl font-medium leading-[1.05] sm:text-6xl">Configurações</h1>
          <p className="mx-auto mt-4 max-w-xl text-mute">Tudo da sua conta, num lugar só.</p>
        </Reveal>

        {/* Perfil: foto, nome e @ */}
        <Secao id="perfil" titulo="Perfil">
          {/* só a foto aqui em cima: nome e @ vêm logo abaixo, cada um com o seu botão */}
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => setFotoAberta(true)} aria-label="Trocar a foto de perfil" className="group relative flex-none rounded-full cursor-pointer">
              <Avatar url={conta.avatar_url} nome={conta.name} px={72} />
              <span className="absolute -bottom-0.5 -right-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-violet text-white ring-2 ring-surface transition-transform group-hover:scale-110">
                <Camera className="h-3.5 w-3.5" />
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-ink">Foto de perfil</p>
              <p className="text-sm text-mute">{conta.avatar_url ? "Uma foto sua ou uma imagem do site." : "Ainda sem foto."}</p>
            </div>
            {/* no celular, tocar na foto já abre; o botão só aparece onde sobra espaço */}
            <span className="hidden sm:block">
              <BotaoEditar rotulo={conta.avatar_url ? "Trocar" : "Colocar"} onClick={() => setFotoAberta(true)} />
            </span>
          </div>

          <Linha>
            <NomeDaConta conta={conta} onSalvo={atualizar} />
          </Linha>

          <Linha>
            {editandoUsername ? (
              <EscolherUsername
                atual={conta.username}
                onCancelar={conta.username ? () => setEditandoUsername(false) : undefined}
                onSalvo={(u) => {
                  const trocou = Boolean(conta.username);
                  atualizar({ ...conta, username: u });
                  setEditandoUsername(false);
                  avisarNotificacoes();
                  toast("success", `Agora você é @${u}`, trocou ? "Avise os seus amigos: o @ antigo não acha mais você." : "Passe esse nome para os seus amigos te adicionarem.");
                }}
              />
            ) : (
              <Item icone={<AtSign className="h-4 w-4" />} rotulo="Nome de usuário" valor={`@${conta.username}`}>
                <BotaoEditar onClick={() => setEditandoUsername(true)} />
              </Item>
            )}
          </Linha>
        </Secao>

        {/* Seus dados: a pessoa "você" (nascimento, nome completo, mapa) */}
        <Secao id="dados" titulo="Seus dados" texto="Nascimento, nome completo e mapa astral. É o que os testes do Místico e dos Astros usam.">
          {eu ? (
            <Item icone={<UserRound className="h-4 w-4" />} rotulo="Nascimento" valor={eu.birth_info ? mascaraData(eu.birth_info) : "Ainda sem data de nascimento"}>
              <BotaoEditar onClick={() => setEditandoDados(true)} />
            </Item>
          ) : (
            <Item icone={<UserRound className="h-4 w-4" />} rotulo="Nascimento" valor="Ainda sem os seus dados">
              <BotaoEditar rotulo="Preencher" onClick={() => setEditandoDados(true)} />
            </Item>
          )}
        </Secao>

        {/* Só para quem cuida do site: os times adicionados pelas pessoas esperando aprovação */}
        {conta.admin && (
          <Secao id="times" titulo="Times adicionados" texto="Times de futebol e basquete que as pessoas adicionaram. Só entram na lista de todo mundo depois que você aprovar.">
            <Item icone={<Shield className="h-4 w-4" />} rotulo="Aprovar times" valor="Veja o nome e o brasão de cada um antes de aprovar.">
              <Link href="/configuracoes/times" className="inline-flex h-9 flex-none items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-violet ring-1 ring-violet/40 hover:bg-violet/10">
                Abrir
              </Link>
            </Item>
          </Secao>
        )}

        {/* Avisos por e-mail */}
        <Secao id="avisos" titulo="Avisos por e-mail" texto="Pedidos de amizade, amizades aceitas e quando um amigo faz um teste que você também fez.">
          <Item icone={<Bell className="h-4 w-4" />} rotulo="Receber e-mails de aviso" valor={conta.email_avisos ? "Ligado: os avisos chegam no seu e-mail." : "Desligado: nenhum aviso chega."}>
            <button
              type="button"
              role="switch"
              aria-checked={conta.email_avisos}
              aria-label="Receber e-mails de aviso"
              disabled={salvandoAvisos}
              onClick={trocarAvisos}
              className={`relative h-7 w-12 flex-none rounded-full transition-colors disabled:opacity-60 cursor-pointer ${conta.email_avisos ? "bg-violet" : "bg-ink/20"}`}
            >
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${conta.email_avisos ? "left-6" : "left-1"}`} />
            </button>
          </Item>
        </Secao>

        {/* Conta: e-mail, senha e sair */}
        <Secao id="conta" titulo="Conta e senha">
          <Item icone={<Mail className="h-4 w-4" />} rotulo="E-mail da conta" valor={conta.email} />
          <Linha>
            <TrocarSenha />
          </Linha>
          <Linha>
            <form action={logoutAction}>
              <button type="submit" className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-mute ring-1 ring-line hover:text-ink cursor-pointer">
                <LogOut className="h-4 w-4" />
                Sair da conta
              </button>
            </form>
          </Linha>
        </Secao>
      </div>

      <AnimatePresence>
        {fotoAberta && <FotoPerfil user={conta} onClose={fecharFoto} onSalvo={atualizar} />}
      </AnimatePresence>
      <AnimatePresence>
        {editandoDados && (
          <PersonEditor person={eu} novo={{ nome: conta.name, eu: true }} onClose={fecharDados} onSave={salvarDados} onDelete={async () => undefined} />
        )}
      </AnimatePresence>
    </main>
  );
}

/** Nome que aparece no menu e para os amigos. */
function NomeDaConta({ conta, onSalvo }: { conta: User; onSalvo: (u: User) => void }) {
  const [editando, setEditando] = useState(false);
  const [valor, setValor] = useState(conta.name);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function salvar(e: FormEvent) {
    e.preventDefault();
    const nome = valor.trim();
    if (!nome) return setErro("Coloque um nome.");
    if (nome === conta.name) return setEditando(false);
    setSalvando(true);
    setErro(null);
    try {
      onSalvo(await api.setNome(nome));
      setEditando(false);
    } catch (error) {
      setErro(errorText(error));
    } finally {
      setSalvando(false);
    }
  }

  if (!editando) {
    return (
      <Item icone={<UserRound className="h-4 w-4" />} rotulo="Nome" valor={conta.name}>
        <BotaoEditar
          onClick={() => {
            setValor(conta.name);
            setEditando(true);
          }}
        />
      </Item>
    );
  }
  return (
    <form onSubmit={salvar} noValidate>
      <label htmlFor="nome-conta" className="text-sm font-semibold text-ink">
        Seu nome
      </label>
      <p className="mt-1 text-sm text-mute">Aparece no menu e para os seus amigos.</p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input id="nome-conta" value={valor} onChange={(e) => setValor(e.target.value)} maxLength={80} autoComplete="name" className={`${CAMPO} sm:flex-1`} />
        <button type="submit" disabled={salvando} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-violet px-5 text-sm font-semibold text-white disabled:opacity-50 cursor-pointer">
          {salvando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
          Salvar
        </button>
        <button type="button" onClick={() => setEditando(false)} className="inline-flex h-11 items-center justify-center rounded-full px-4 text-sm font-semibold text-mute hover:bg-surface-2 cursor-pointer">
          Cancelar
        </button>
      </div>
      {erro && (
        <p role="alert" className="mt-2 text-sm text-coral">
          {erro}
        </p>
      )}
    </form>
  );
}

/** Trocar a senha sabendo a atual. Os outros aparelhos saem da conta; este continua. */
function TrocarSenha() {
  const [state, action, pendente] = useActionState(mudarSenhaAction, {} as SenhaState);
  // o formulário fica aberto desde o clique em "Trocar" até o servidor responder que deu certo
  const [abertoEm, setAbertoEm] = useState<SenhaState | null>(null);
  const aberto = abertoEm !== null && (state === abertoEm || !state.ok);
  const [nova, setNova] = useState("");
  const forte = PASSWORD_RULES.every((r) => r.test(nova));

  if (!aberto) {
    return (
      <Item icone={<KeyRound className="h-4 w-4" />} rotulo="Senha" valor={state.ok ? "Trocada agora. Nos outros aparelhos, é só entrar de novo." : "••••••••"}>
        <BotaoEditar
          rotulo="Trocar"
          onClick={() => {
            setNova("");
            setAbertoEm(state);
          }}
        />
      </Item>
    );
  }
  return (
    <form action={action} noValidate className="grid gap-3">
      <p className="text-sm font-semibold text-ink">Trocar a senha</p>
      <label className="grid gap-1.5">
        <span className="text-[0.8125rem] text-mute">Senha atual</span>
        <input name="atual" type="password" autoComplete="current-password" required className={CAMPO} />
        {state.errors?.atual && <span className="text-sm text-coral">{state.errors.atual}</span>}
      </label>
      <label className="grid gap-1.5">
        <span className="text-[0.8125rem] text-mute">Senha nova</span>
        <input name="password" type="password" autoComplete="new-password" required value={nova} onChange={(e) => setNova(e.target.value)} className={CAMPO} />
      </label>
      <ul className="grid grid-cols-1 gap-x-3 gap-y-1 text-xs sm:grid-cols-2" aria-label="Regras da senha">
        {PASSWORD_RULES.map((r) => {
          const ok = r.test(nova);
          return (
            <li key={r.label} className={`flex items-center gap-1.5 ${ok ? "text-[#2f9a5a] dark:text-[#9fe0a8]" : "text-mute"}`}>
              <Check className={`h-3.5 w-3.5 ${ok ? "" : "opacity-30"}`} strokeWidth={3} />
              {r.label}
            </li>
          );
        })}
      </ul>
      <label className="grid gap-1.5">
        <span className="text-[0.8125rem] text-mute">Confirme a senha nova</span>
        <input name="confirm" type="password" autoComplete="new-password" required className={CAMPO} />
      </label>
      {!state.ok && state.error && (
        <p role="alert" className="rounded-xl bg-coral/10 px-3.5 py-2.5 text-sm text-coral ring-1 ring-coral/30">
          {state.error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={pendente || !forte} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-violet px-5 text-sm font-semibold text-white disabled:opacity-50 cursor-pointer">
          {pendente && <Loader2 className="h-4 w-4 animate-spin" />}
          Salvar a senha nova
        </button>
        <button type="button" onClick={() => setAbertoEm(null)} className="inline-flex h-11 items-center justify-center rounded-full px-4 text-sm font-semibold text-mute hover:bg-surface-2 cursor-pointer">
          Cancelar
        </button>
      </div>
      <p className="text-xs text-mute">Os outros aparelhos saem da conta. Este continua.</p>
    </form>
  );
}

function Secao({ id, titulo, texto, children }: { id: string; titulo: string; texto?: string; children: ReactNode }) {
  return (
    <Reveal className="mt-10">
      <section id={id} className="scroll-mt-28">
        <h2 className="font-serif text-2xl text-ink">{titulo}</h2>
        {texto && <p className="mt-1 text-sm text-mute">{texto}</p>}
        <div className="mt-4 rounded-3xl bg-glass p-5 ring-1 ring-glass-line backdrop-blur-xl sm:p-6">{children}</div>
      </section>
    </Reveal>
  );
}

function Linha({ children }: { children: ReactNode }) {
  return <div className="mt-5 border-t border-line pt-5">{children}</div>;
}

function Item({ icone, rotulo, valor, children }: { icone: ReactNode; rotulo: string; valor: string; children?: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-violet/15 text-violet">
        {icone}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-ink">{rotulo}</p>
        <p className="break-words text-sm text-mute">{valor}</p>
      </div>
      {children}
    </div>
  );
}

function BotaoEditar({ onClick, rotulo = "Editar" }: { onClick: () => void; rotulo?: string }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex h-9 flex-none items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-violet ring-1 ring-violet/40 hover:bg-violet/10 cursor-pointer">
      <Pencil className="h-3.5 w-3.5" />
      {rotulo}
    </button>
  );
}

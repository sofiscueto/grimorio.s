"use client";

import { useCallback, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
import { AtSign, Check, Loader2, Pencil, Send, UserPlus, X } from "lucide-react";
import { limparUsername, regraUsername } from "@/lib/username";
import type { Amizades, Contato, Person, PersonInput, User } from "@/types";
import * as api from "@/lib/api";
import PersonEditor from "../PersonEditor";
import Starfield from "../Starfield";
import Reveal from "../Reveal";
import { SectionTitle } from "../Ornament";
import { errorText, useFeedback } from "../Feedback";

type Editor = "novo" | "eu" | number | null;

/**
 * Página Amigos: quem é você, as pessoas que você cuida na sua conta e os amigos.
 * Cada conta faz os próprios testes; o amigo aparece nos testes de quem é amigo dele, só para ver.
 */
export default function AmigosApp({ user, initialPeople, initialAmizades }: { user: User; initialPeople: Person[]; initialAmizades: Amizades }) {
  const [people, setPeople] = useState(initialPeople);
  const [amizades, setAmizades] = useState(initialAmizades);
  const [editor, setEditor] = useState<Editor>(null);
  const [username, setUsername] = useState(user.username);
  const { toast, confirm } = useFeedback();

  const minhas = people.filter((p) => p.owner === "me");
  const eu = minhas.find((p) => p.is_self) ?? null;
  const outras = minhas.filter((p) => !p.is_self);
  const fechar = useCallback(() => setEditor(null), []);

  async function recarregarAmizades() {
    try {
      setAmizades(await api.getFriends());
    } catch {
      /* fica a lista que já estava na tela */
    }
  }

  async function salvarPessoa(input: PersonInput) {
    if (editor === "novo" || editor === "eu") {
      let criada = await api.createPerson(input);
      if (editor === "eu") criada = await api.markSelf(criada.id);
      setPeople((lista) => (editor === "eu" ? [criada, ...lista] : [...lista, criada]));
      toast("magic", editor === "eu" ? "Prontinho, essa é você" : `${criada.name} entrou na sua conta`);
    } else if (typeof editor === "number") {
      const atualizada = await api.updatePerson(editor, input);
      setPeople((lista) => lista.map((p) => (p.id === atualizada.id ? atualizada : p)));
      toast("success", "Salvo", `Os dados de ${atualizada.name} foram atualizados.`);
    }
    setEditor(null);
  }

  async function excluirPessoa() {
    if (typeof editor !== "number") return;
    const p = people.find((x) => x.id === editor);
    const ok = await confirm({
      title: `Excluir ${p?.name ?? "esta pessoa"}?`,
      description: "O mapa, as leituras e os resultados dos testes dessa pessoa somem para sempre.",
      confirmLabel: "Excluir",
      tone: "danger",
    });
    if (!ok) return;
    try {
      await api.deletePerson(editor);
      setPeople((lista) => lista.filter((x) => x.id !== editor));
      setEditor(null);
      toast("success", `${p?.name ?? "A pessoa"} saiu da sua conta`);
    } catch (error) {
      toast("error", "Não deu para excluir", errorText(error));
    }
  }

  async function souEu(p: Person) {
    try {
      const marcada = await api.markSelf(p.id);
      setPeople((lista) => lista.map((x) => (x.owner === "me" ? { ...x, is_self: x.id === marcada.id } : x)));
      toast("magic", `Prontinho: ${marcada.name} é você`, "É essa pessoa que seus amigos vão ver.");
    } catch (error) {
      toast("error", "Não deu para marcar", errorText(error));
    }
  }

  async function aceitar(c: Contato) {
    try {
      await api.acceptFriend(c.id);
      toast("magic", `Você e ${c.name} agora são amigos`, "Os resultados de cada um já aparecem nos testes do outro.");
      await recarregarAmizades();
      // a pessoa do amigo passa a aparecer nos testes: recarrega a página para buscar
      window.location.reload();
    } catch (error) {
      toast("error", "Não deu para aceitar", errorText(error));
    }
  }

  async function remover(c: Contato, tipo: "recusar" | "cancelar" | "desfazer") {
    if (tipo === "desfazer") {
      const ok = await confirm({
        title: `Desfazer a amizade com ${c.name}?`,
        description: "Vocês param de ver os resultados um do outro. Dá para pedir de novo depois.",
        confirmLabel: "Desfazer",
        tone: "danger",
      });
      if (!ok) return;
    }
    try {
      await api.removeFriend(c.id);
      if (tipo === "desfazer") setPeople((lista) => lista.filter((p) => !(p.owner === "friend" && p.id === c.person_id)));
      await recarregarAmizades();
      toast("success", tipo === "recusar" ? "Pedido recusado" : tipo === "cancelar" ? "Pedido cancelado" : "Amizade desfeita");
    } catch (error) {
      toast("error", "Não deu certo", errorText(error));
    }
  }

  return (
    <main className="sky relative flex-grow overflow-hidden text-ink">
      <Starfield />
      <div className="relative mx-auto max-w-4xl px-5 pb-20 pt-28 md:px-8 md:pt-32">
        <Reveal className="text-center">
          <h1 className="font-serif text-5xl font-medium leading-[1.05] sm:text-6xl">
            Amigos e <em className="text-violet">pessoas</em>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-mute">
            Cada um faz os próprios testes. Quando vocês viram amigos, os resultados de um aparecem para o outro, só para ver.
          </p>
        </Reveal>

        {/* Nome de usuário: é por ele que os amigos te acham */}
        {!username && (
          <Reveal className="mt-14">
            <Cartao>
              <EscolherUsername
                onSalvo={(u) => {
                  setUsername(u);
                  toast("success", `Agora você é @${u}`, "Passe esse nome para os seus amigos te adicionarem.");
                }}
              />
            </Cartao>
          </Reveal>
        )}

        {/* Você */}
        <Reveal className="mt-14">
          <SectionTitle title="Você" subtitle="É essa pessoa que faz os seus testes e que os seus amigos veem." />
          {eu ? (
            <Cartao>
              <PessoaLinha p={eu} detalhe={username ? `@${username}` : eu.relation}>
                <BotaoIcone rotulo={`Editar ${eu.name}`} onClick={() => setEditor(eu.id)}>
                  <Pencil className="h-4 w-4" />
                </BotaoIcone>
              </PessoaLinha>
            </Cartao>
          ) : (
            <Cartao>
              <p className="text-ink">Sua conta ainda não tem uma pessoa marcada como você.</p>
              <p className="mt-1 text-sm text-mute">Crie a sua, ou, se você já está na lista de baixo, toque em &quot;Sou eu&quot;.</p>
              <button
                type="button"
                onClick={() => setEditor("eu")}
                className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-violet px-5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <UserPlus className="h-4 w-4" />
                Criar a minha pessoa
              </button>
            </Cartao>
          )}
        </Reveal>

        {/* Pessoas da conta */}
        <Reveal className="mt-14">
          <SectionTitle title="Pessoas na sua conta" subtitle="Quem não tem conta no Grimório (ex.: alguém da família). Você faz os testes por elas." />
          <Cartao>
            {outras.length ? (
              <ul className="divide-y divide-line">
                {outras.map((p) => (
                  <li key={p.id} className="py-3 first:pt-0">
                    <PessoaLinha p={p} detalhe={p.relation}>
                      {!eu && (
                        <button type="button" onClick={() => souEu(p)} className="h-9 rounded-full px-3 text-sm font-semibold text-violet hover:bg-violet/10 cursor-pointer">
                          Sou eu
                        </button>
                      )}
                      <BotaoIcone rotulo={`Editar ${p.name}`} onClick={() => setEditor(p.id)}>
                        <Pencil className="h-4 w-4" />
                      </BotaoIcone>
                    </PessoaLinha>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-mute">Ninguém por aqui ainda.</p>
            )}
            <button
              type="button"
              onClick={() => setEditor("novo")}
              className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-surface-2 px-5 text-sm font-semibold text-ink ring-1 ring-line transition-colors hover:ring-violet/50 cursor-pointer"
            >
              <UserPlus className="h-4 w-4" />
              Adicionar pessoa
            </button>
          </Cartao>
        </Reveal>

        {/* Amigos */}
        <Reveal className="mt-14">
          <SectionTitle title="Amigos" subtitle="Contas do Grimório ligadas à sua. Cada um faz o seu, e vocês veem os resultados um do outro." />
          <Cartao>
            {username && (
              <p className="mb-5 text-sm text-mute">
                Seu nome de usuário é <strong className="font-semibold text-ink">@{username}</strong>. Passe para os seus amigos te adicionarem.
              </p>
            )}
            <PedirAmizade
              onEnviado={async (status, alvo) => {
                toast(
                  "magic",
                  status === "accepted" ? "Vocês agora são amigos" : "Pedido enviado",
                  status === "accepted" ? "Essa pessoa já tinha te pedido, então a amizade foi aceita na hora." : `Quando @${alvo} aceitar, vocês passam a ver os resultados um do outro.`
                );
                await recarregarAmizades();
                if (status === "accepted") window.location.reload();
              }}
            />

            {amizades.incoming.length > 0 && (
              <Grupo titulo="Pedidos para você">
                {amizades.incoming.map((c) => (
                  <ContatoLinha key={c.id} c={c}>
                    <button
                      type="button"
                      onClick={() => aceitar(c)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-violet px-4 text-sm font-semibold text-white cursor-pointer"
                    >
                      <Check className="h-4 w-4" />
                      Aceitar
                    </button>
                    <BotaoIcone rotulo={`Recusar o pedido de ${c.name}`} onClick={() => remover(c, "recusar")}>
                      <X className="h-4 w-4" />
                    </BotaoIcone>
                  </ContatoLinha>
                ))}
              </Grupo>
            )}

            <Grupo titulo={amizades.friends.length ? `Seus amigos (${amizades.friends.length})` : "Seus amigos"}>
              {amizades.friends.length ? (
                amizades.friends.map((c) => (
                  <ContatoLinha key={c.id} c={c} aviso={c.person_id ? undefined : "Ainda não marcou quem é na conta dela"}>
                    <button type="button" onClick={() => remover(c, "desfazer")} className="h-9 rounded-full px-3 text-sm font-semibold text-mute hover:bg-coral/10 hover:text-coral cursor-pointer">
                      Desfazer
                    </button>
                  </ContatoLinha>
                ))
              ) : (
                <p className="text-sm text-mute">Nenhum amigo ainda. Peça para a pessoa o nome de usuário dela (o @) e mande um pedido.</p>
              )}
            </Grupo>

            {amizades.outgoing.length > 0 && (
              <Grupo titulo="Esperando aceitar">
                {amizades.outgoing.map((c) => (
                  <ContatoLinha key={c.id} c={c}>
                    <button type="button" onClick={() => remover(c, "cancelar")} className="h-9 rounded-full px-3 text-sm font-semibold text-mute hover:bg-surface-2 cursor-pointer">
                      Cancelar
                    </button>
                  </ContatoLinha>
                ))}
              </Grupo>
            )}
          </Cartao>
        </Reveal>
      </div>

      <AnimatePresence>
        {editor !== null && (
          <PersonEditor
            key={String(editor)}
            person={typeof editor === "number" ? (people.find((p) => p.id === editor) ?? null) : null}
            novo={editor === "eu" ? { nome: user.name, titulo: "Você" } : undefined}
            onClose={fechar}
            onSave={salvarPessoa}
            onDelete={excluirPessoa}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

/** Para quem criou a conta antes dos nomes de usuário: escolher um agora. */
function EscolherUsername({ onSalvo }: { onSalvo: (u: string) => void }) {
  const [valor, setValor] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const u = limparUsername(valor);

  async function salvar(e: FormEvent) {
    e.preventDefault();
    const regra = regraUsername(u);
    if (regra) return setErro(regra);
    setSalvando(true);
    setErro(null);
    try {
      const conta = await api.setUsername(u);
      onSalvo(conta.username ?? u);
    } catch (error) {
      setErro(errorText(error));
    } finally {
      setSalvando(false);
    }
  }

  return (
    <form onSubmit={salvar} noValidate>
      <label htmlFor="meu-username" className="text-sm font-semibold text-ink">
        Escolha o seu nome de usuário
      </label>
      <p className="mt-1 text-sm text-mute">É por ele que os seus amigos te acham. Ninguém mais pode ter o mesmo.</p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <span className="relative flex-1">
          <AtSign className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" />
          <input
            id="meu-username"
            value={valor}
            onChange={(e) => setValor(e.target.value.replace(/\s/g, ""))}
            placeholder="seu.nome"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={21}
            className="h-11 w-full rounded-full border border-line bg-bg/70 pl-10 pr-4 text-[0.9375rem] text-ink outline-none transition-shadow focus:border-violet focus:shadow-[0_0_0_4px_rgb(90_59_194/0.15)]"
          />
        </span>
        <button
          type="submit"
          disabled={salvando || !u}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-violet px-5 text-sm font-semibold text-white disabled:opacity-50 cursor-pointer"
        >
          {salvando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
          Salvar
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

function PedirAmizade({ onEnviado }: { onEnviado: (status: "pending" | "accepted", username: string) => Promise<void> }) {
  const [valor, setValor] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function enviar(e: FormEvent) {
    e.preventDefault();
    const alvo = limparUsername(valor);
    if (!alvo) return;
    setEnviando(true);
    setErro(null);
    try {
      const { status } = await api.requestFriend(alvo);
      setValor("");
      await onEnviado(status, alvo);
    } catch (error) {
      setErro(errorText(error));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} noValidate>
      <label htmlFor="usuario-amigo" className="text-sm font-semibold text-ink">
        Adicionar amigo
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <span className="relative flex-1">
          <AtSign className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" />
          <input
            id="usuario-amigo"
            value={valor}
            onChange={(e) => setValor(e.target.value.replace(/\s/g, ""))}
            placeholder="Nome de usuário da pessoa"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            className="h-11 w-full rounded-full border border-line bg-bg/70 pl-10 pr-4 text-[0.9375rem] text-ink outline-none transition-shadow focus:border-violet focus:shadow-[0_0_0_4px_rgb(90_59_194/0.15)]"
          />
        </span>
        <button
          type="submit"
          disabled={enviando || !limparUsername(valor)}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-violet px-5 text-sm font-semibold text-white disabled:opacity-50 cursor-pointer"
        >
          {enviando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          Pedir amizade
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

function Cartao({ children }: { children: ReactNode }) {
  return <div className="rounded-3xl bg-glass p-5 ring-1 ring-glass-line backdrop-blur-xl sm:p-6">{children}</div>;
}

function Grupo({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="mt-6 border-t border-line pt-5">
      <p className="mb-2 text-[0.6875rem] font-semibold uppercase tracking-[0.25em] text-mute">{titulo}</p>
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-2">{children}</ul>
    </div>
  );
}

function Inicial({ nome }: { nome: string }) {
  return (
    <span aria-hidden className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-violet/15 font-serif text-lg text-violet">
      {nome.trim().charAt(0).toUpperCase() || "?"}
    </span>
  );
}

function PessoaLinha({ p, detalhe, children }: { p: Person; detalhe?: string | null; children?: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <Inicial nome={p.name} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-ink">{p.name}</p>
        {detalhe && <p className="truncate text-sm text-mute">{detalhe}</p>}
      </div>
      <div className="flex flex-none items-center gap-1">{children}</div>
    </div>
  );
}

function ContatoLinha({ c, aviso, children }: { c: Contato; aviso?: string; children?: ReactNode }) {
  return (
    <li className="flex min-w-0 items-center gap-3">
      <Inicial nome={c.name} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-ink">{c.name}</p>
        <p className="truncate text-sm text-mute">{aviso ?? (c.username ? `@${c.username}` : "")}</p>
      </div>
      <div className="flex flex-none items-center gap-1">{children}</div>
    </li>
  );
}

function BotaoIcone({ rotulo, onClick, children }: { rotulo: string; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-label={rotulo} title={rotulo} className="flex h-9 w-9 items-center justify-center rounded-full text-mute hover:bg-surface-2 hover:text-ink cursor-pointer">
      {children}
    </button>
  );
}

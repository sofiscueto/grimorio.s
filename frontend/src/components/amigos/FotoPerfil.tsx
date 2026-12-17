"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ImagePlus, Loader2, Search, Trash2, Upload, X } from "lucide-react";
import type { User } from "@/types";
import * as api from "@/lib/api";
import { galeriaDeFotos, type GrupoGaleria } from "@/app/(site)/amigos/actions";
import Avatar from "../Avatar";
import { errorText, useFeedback } from "../Feedback";

const MAX_MB = 2;
const TIPOS = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/heic", "image/heif"];

/** Para buscar sem ligar para acento nem maiúscula ("grifi" acha "Grifinória"). */
const simples = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/**
 * Janela da foto de perfil: enviar uma foto do aparelho (até 2 MB; o servidor recorta em 400x400), escolher uma
 * imagem do site (Harry Potter, deuses, signos e os medalhões dos testes, com busca e abas) ou tirar a foto.
 */
export default function FotoPerfil({ user, onClose, onSalvo }: { user: User; onClose: () => void; onSalvo: (u: User) => void }) {
  const [galeria, setGaleria] = useState<GrupoGaleria[] | null>(null);
  const [grupo, setGrupo] = useState<string | null>(null); // null = tudo
  const [busca, setBusca] = useState("");
  const [ocupado, setOcupado] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const arquivo = useRef<HTMLInputElement>(null);
  const { toast } = useFeedback();

  useEffect(() => {
    let vivo = true;
    galeriaDeFotos().then(
      (g) => vivo && setGaleria(g),
      () => vivo && setErro("Não deu para carregar a galeria agora.")
    );
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      vivo = false;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  async function salvar(acao: string, fazer: () => Promise<User>, aviso: string) {
    setOcupado(acao);
    setErro(null);
    try {
      const u = await fazer();
      onSalvo(u);
      toast("success", aviso);
      onClose();
    } catch (error) {
      setErro(errorText(error));
    } finally {
      setOcupado(null);
    }
  }

  function escolherArquivo(f: File | undefined) {
    if (!f) return;
    if (!TIPOS.includes(f.type)) return setErro("Escolha uma imagem (JPG, PNG, WebP, GIF ou HEIC).");
    if (f.size > MAX_MB * 1024 * 1024) return setErro(`A foto é grande demais. O máximo é ${MAX_MB} MB.`);
    salvar("enviar", () => api.enviarAvatar(f), "Foto nova no perfil");
  }

  // o que aparece: os grupos da aba escolhida, e só as imagens que batem com a busca (no nome ou no título do grupo)
  const visiveis = useMemo(() => {
    if (!galeria) return [];
    const q = simples(busca.trim());
    return galeria
      .filter((g) => !grupo || g.titulo === grupo)
      .map((g) => (!q || simples(g.titulo).includes(q) ? g : { ...g, imagens: g.imagens.filter((i) => simples(i.nome).includes(q)) }))
      .filter((g) => g.imagens.length > 0);
  }, [galeria, grupo, busca]);

  return (
    <motion.div
      className="fixed inset-0 z-[55] flex items-end justify-center bg-[rgb(12_6_22/0.6)] backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="foto-titulo"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[28px] bg-surface shadow-2xl ring-1 ring-line sm:rounded-[28px]"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-7">
          <h2 id="foto-titulo" className="font-serif text-2xl text-ink">
            Foto de perfil
          </h2>
          <button type="button" onClick={onClose} aria-label="Fechar" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface-2 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-7">
          {/* foto atual e as ações principais */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
            <Avatar url={user.avatar_url} nome={user.name} px={96} />
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-1">
              <input ref={arquivo} type="file" accept={TIPOS.join(",")} className="hidden" onChange={(e) => escolherArquivo(e.target.files?.[0])} />
              <button
                type="button"
                disabled={!!ocupado}
                onClick={() => arquivo.current?.click()}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-violet px-5 text-sm font-semibold text-white disabled:opacity-60 cursor-pointer"
              >
                {ocupado === "enviar" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                {ocupado === "enviar" ? "Enviando…" : "Enviar uma foto"}
              </button>
              {user.avatar_url && (
                <button
                  type="button"
                  disabled={!!ocupado}
                  onClick={() => salvar("tirar", () => api.setAvatarDoSite(null), "Foto tirada do perfil")}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-mute hover:text-coral disabled:opacity-60 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                  Tirar a foto
                </button>
              )}
              <p className="text-center text-xs text-mute sm:text-left">JPG, PNG, WebP, GIF ou HEIC, até {MAX_MB} MB. Ela fica quadrada, em 400x400.</p>
            </div>
          </div>

          {erro && (
            <p role="alert" className="mt-4 rounded-xl bg-coral/10 px-3.5 py-2.5 text-sm text-coral ring-1 ring-coral/30">
              {erro}
            </p>
          )}

          {/* galeria: os medalhões dos testes */}
          <div className="mt-6 border-t border-line pt-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink">
              <ImagePlus className="h-4 w-4 text-violet" />
              Ou escolha uma imagem do site
            </p>
            {!galeria ? (
              <p className="mt-4 flex items-center gap-2 text-sm text-mute">
                <Loader2 className="h-4 w-4 animate-spin" />
                Carregando a galeria…
              </p>
            ) : (
              <>
                <label className="relative mt-3 block">
                  <span className="sr-only">Buscar imagem</span>
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" />
                  <input
                    type="search"
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                    placeholder="Buscar: Grifinória, Atena, Leão, Bella…"
                    className="h-11 w-full rounded-xl border border-line bg-bg/70 pl-10 pr-3 text-base text-ink outline-none placeholder:text-mute/70 focus:border-violet"
                  />
                </label>
                {/* abas: rolam de lado no celular, quebram linha no computador */}
                <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:max-h-[7.25rem] sm:flex-wrap sm:overflow-y-auto sm:px-0 sm:pb-2 sm:pt-0.5">
                  {[null, ...galeria.map((g) => g.titulo)].map((t) => {
                    const ativo = grupo === t;
                    return (
                      <button
                        key={t ?? "tudo"}
                        type="button"
                        onClick={() => setGrupo(t)}
                        aria-pressed={ativo}
                        className={`h-8 flex-none whitespace-nowrap rounded-full px-3.5 text-[0.8125rem] font-medium ring-1 transition-colors cursor-pointer ${
                          ativo ? "bg-violet text-white ring-violet" : "text-ink/80 ring-line hover:ring-violet/60"
                        }`}
                      >
                        {t ?? "Tudo"}
                      </button>
                    );
                  })}
                </div>
                {visiveis.length === 0 && <p className="mt-5 text-sm text-mute">Nenhuma imagem com “{busca.trim()}”.</p>}
                {visiveis.map((g) => (
                  <section key={g.titulo} className="mt-5">
                    <h3 className="mb-2 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-mute">{g.titulo}</h3>
                    <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                      {g.imagens.map((img) => {
                        const escolhida = user.avatar_url === img.src;
                        return (
                          <li key={img.src} className="min-w-0">
                            <button
                              type="button"
                              disabled={!!ocupado}
                              onClick={() => salvar(img.src, () => api.setAvatarDoSite(img.src), `${img.nome} é a sua foto agora`)}
                              title={img.nome}
                              aria-label={`Usar ${img.nome} como foto`}
                              aria-pressed={escolhida}
                              className={`group relative block aspect-square w-full overflow-hidden rounded-full bg-violet/10 ring-2 transition-all hover:ring-violet disabled:opacity-60 cursor-pointer ${escolhida ? "ring-violet" : "ring-transparent"}`}
                            >
                              <Image src={img.src} alt="" fill sizes="96px" className="object-cover" />
                              {ocupado === img.src && (
                                <span className="absolute inset-0 flex items-center justify-center bg-black/40">
                                  <Loader2 className="h-5 w-5 animate-spin text-white" />
                                </span>
                              )}
                            </button>
                            <p className="mt-1 truncate text-center text-[0.6875rem] text-mute">{img.nome}</p>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

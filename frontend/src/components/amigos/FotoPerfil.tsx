"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ImagePlus, Loader2, Trash2, Upload, X } from "lucide-react";
import type { User } from "@/types";
import * as api from "@/lib/api";
import { galeriaDeFotos, type GrupoGaleria } from "@/app/(site)/amigos/actions";
import Avatar from "../Avatar";
import { errorText, useFeedback } from "../Feedback";

const MAX_MB = 2;
const TIPOS = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/heic", "image/heif"];

/**
 * Janela da foto de perfil: enviar uma foto do aparelho (até 2 MB; o servidor recorta em 400x400), escolher uma
 * imagem do site (os medalhões dos testes, por teste) ou tirar a foto.
 */
export default function FotoPerfil({ user, onClose, onSalvo }: { user: User; onClose: () => void; onSalvo: (u: User) => void }) {
  const [galeria, setGaleria] = useState<GrupoGaleria[] | null>(null);
  const [grupo, setGrupo] = useState(0);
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

  const atual = galeria?.[grupo];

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
                <label className="mt-3 grid gap-1.5">
                  <span className="text-[0.8125rem] text-mute">Teste</span>
                  <select
                    value={grupo}
                    onChange={(e) => setGrupo(Number(e.target.value))}
                    className="h-11 w-full rounded-xl border border-line bg-bg/70 px-3 text-base text-ink outline-none focus:border-violet"
                  >
                    {galeria.map((g, i) => (
                      <option key={g.titulo} value={i}>
                        {g.titulo} ({g.imagens.length})
                      </option>
                    ))}
                  </select>
                </label>
                <ul className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6">
                  {atual?.imagens.map((img) => {
                    const escolhida = user.avatar_url === img.src;
                    return (
                      <li key={img.src}>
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
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

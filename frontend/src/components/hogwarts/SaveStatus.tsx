"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Loader2, RotateCcw, TriangleAlert } from "lucide-react";

type State = { status: "salvando" } | { status: "salvo" } | { status: "erro"; message: string };

/** Salva assim que a cerimônia termina e deixa a pessoa tentar de novo se der erro. */
export function useAutoSave(save: () => Promise<void>) {
  const [state, setState] = useState<State>({ status: "salvando" });
  const started = useRef(false);

  const run = useCallback(async () => {
    setState({ status: "salvando" });
    try {
      await save();
      setState({ status: "salvo" });
    } catch (error) {
      setState({ status: "erro", message: error instanceof Error ? error.message : "Não deu para salvar." });
    }
  }, [save]);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    // salva uma única vez ao abrir a revelação
    queueMicrotask(run);
  }, [run]);

  return { state, retry: run };
}

export default function SaveStatus({ state, retry }: ReturnType<typeof useAutoSave>) {
  if (state.status === "salvando") {
    return (
      <p className="inline-flex items-center gap-2 text-sm text-[#cdb995]">
        <Loader2 className="h-4 w-4 animate-spin" />
        Guardando no seu perfil…
      </p>
    );
  }
  if (state.status === "salvo") {
    return (
      <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#9fe0a8]">
        <Check className="h-4 w-4" />
        Guardado no seu perfil
      </p>
    );
  }
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff9b8a]">
        <TriangleAlert className="h-4 w-4" />
        Não foi salvo: {state.message}
      </p>
      <button
        type="button"
        onClick={retry}
        className="inline-flex h-9 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/15 cursor-pointer"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Tentar de novo
      </button>
    </div>
  );
}

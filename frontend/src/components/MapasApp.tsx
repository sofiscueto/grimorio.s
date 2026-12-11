"use client";

import { pessoaInicial } from "@/lib/pessoas";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { Person, PersonInput, Reading } from "@/types";
import * as api from "@/lib/api";
import { rememberPerson } from "@/lib/constants";
import PersonHero from "./PersonHero";
import AskClaude, { type AskResult } from "./AskClaude";
import { LUNA_DISPONIVEL } from "@/lib/luna";
import Positions from "./Positions";
import Readings from "./Readings";
import PersonEditor from "./PersonEditor";
import Starfield from "./Starfield";
import PerfilMistico from "./mistico/PerfilMistico";
import { errorText, useFeedback } from "./Feedback";


/** Editor fechado, criando pessoa nova ("new") ou editando uma existente (id). */
type EditorState = null | "new" | number;

interface Props {
  initialPeople: Person[];
  initialReadings: Reading[];
  initialCurrentId: number | null;
}

export default function MapasApp({ initialPeople, initialReadings, initialCurrentId }: Props) {
  const firstId = pessoaInicial(initialPeople, initialCurrentId);
  const [people, setPeople] = useState(initialPeople);
  const [readings, setReadings] = useState(initialReadings);
  const [currentId, setCurrentId] = useState<number | null>(firstId);
  const [selected, setSelected] = useState<Set<number>>(() => new Set(firstId ? [firstId] : []));
  const [editor, setEditor] = useState<EditorState>(null);
  const askInput = useRef<HTMLTextAreaElement>(null);
  const { toast, confirm } = useFeedback();

  const current = people.find((p) => p.id === currentId) ?? null;

  const select = useCallback((id: number) => {
    setCurrentId(id);
    rememberPerson(id);
    // Se só havia uma pessoa marcada para perguntar, acompanha a troca
    setSelected((s) => (s.size <= 1 ? new Set([id]) : s));
  }, []);

  const toggleSelected = useCallback((id: number) => {
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const closeEditor = useCallback(() => setEditor(null), []);

  async function savePerson(input: PersonInput) {
    if (editor === "new") {
      const created = await api.createPerson(input);
      setPeople((list) => [...list, created]);
      select(created.id);
      setSelected(new Set([created.id]));
      toast("magic", `${created.name} entrou no caderno`, "O mapa já está na roda.");
    } else if (typeof editor === "number") {
      const updated = await api.updatePerson(editor, input);
      setPeople((list) => list.map((p) => (p.id === updated.id ? updated : p)));
      toast("success", "Mapa salvo", `As posições de ${updated.name} foram atualizadas.`);
    }
    setEditor(null);
  }

  async function removePerson() {
    if (typeof editor !== "number") return;
    const id = editor;
    const name = people.find((p) => p.id === id)?.name ?? "esta pessoa";
    const ok = await confirm({
      title: `Excluir ${name}?`,
      description: "O mapa, as leituras e os resultados de Hogwarts e do Meio-Sangue dessa pessoa somem para sempre.",
      confirmLabel: "Excluir",
      tone: "danger",
    });
    if (!ok) return;
    try {
      await api.deletePerson(id);
    } catch (error) {
      toast("error", "Não deu para excluir", errorText(error));
      return;
    }
    const rest = people.filter((p) => p.id !== id);
    setPeople(rest);
    setReadings((list) => list.filter((r) => !r.person_ids.includes(id)));
    setSelected((s) => {
      const next = new Set(s);
      next.delete(id);
      return next.size ? next : new Set(rest[0] ? [rest[0].id] : []);
    });
    if (currentId === id) setCurrentId(rest[0]?.id ?? null);
    setEditor(null);
    toast("success", `${name} saiu do caderno`);
  }

  async function saveReading(result: AskResult) {
    const reading = await api.createReading(result);
    setReadings((list) => [reading, ...list]);
    toast("success", "Leitura guardada", "Ela fica salva lá embaixo, em Leituras.");
  }

  async function removeReading(id: number) {
    const ok = await confirm({ title: "Apagar esta leitura?", description: "A pergunta e a resposta saem do caderno.", confirmLabel: "Apagar", tone: "danger" });
    if (!ok) return;
    try {
      await api.deleteReading(id);
      setReadings((list) => list.filter((r) => r.id !== id));
      toast("success", "Leitura apagada");
    } catch (error) {
      toast("error", "Não deu para apagar", errorText(error));
    }
  }

  function askAboutCurrent() {
    if (!current) return;
    setSelected(new Set([current.id]));
    document.getElementById("perguntar")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => askInput.current?.focus({ preventScroll: true }), 500);
  }

  return (
    <>
      <main className="sky relative flex-grow overflow-hidden">
        <Starfield />
        <div className="relative">
          <PersonHero
            people={people}
            current={current}
            onSelect={select}
            onAdd={() => setEditor("new")}
            onEdit={() => current && setEditor(current.id)}
            onAsk={askAboutCurrent}
          />
          {/* A Lunar vai ficar no botão do canto, em todas as páginas; aqui só volta quando estiver pronta */}
          {LUNA_DISPONIVEL && people.length > 0 && (
            <AskClaude ref={askInput} people={people} selected={selected} onToggle={toggleSelected} onSave={saveReading} />
          )}
          <Positions person={current} />
          {current && <PerfilMistico person={current} />}
          {current && <Readings person={current} people={people} readings={readings} onDelete={removeReading} />}
        </div>
      </main>

      <AnimatePresence>
        {editor !== null && (
          <PersonEditor
            key={String(editor)}
            person={typeof editor === "number" ? people.find((p) => p.id === editor) ?? null : null}
            onClose={closeEditor}
            onSave={savePerson}
            onDelete={removePerson}
          />
        )}
      </AnimatePresence>
    </>
  );
}

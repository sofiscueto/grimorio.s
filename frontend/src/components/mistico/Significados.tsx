import type { MisticoId } from "@/lib/mistico";
import { NUMEROS_ANGELICAIS } from "@/lib/mistico/angelicais";
import { ANIMAIS, ELEMENTOS } from "@/lib/mistico/chines";
import { HORAS_ESPECIAIS, TIPOS_HORA } from "@/lib/mistico/horas";
import { NUMEROS } from "@/lib/mistico/numerologia";
import { TESTES } from "@/lib/testes";
import ResultadosGuia from "../testes/ResultadosGuia";
import Medalhao from "./Medalhao";

/** Todos os resultados possíveis de um cálculo do grupo Místico (o Arcano usa as páginas das cartas do Tarot). */
export default function Significados({ id }: { id: MisticoId }) {
  if (id === "arcano") return <ResultadosGuia def={TESTES.tarot} />;

  if (id === "numerologia")
    return (
      <div className="grid gap-10">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {NUMEROS.map((n) => (
          <div key={n.numero} className="rounded-2xl bg-glass p-5 ring-1 ring-glass-line backdrop-blur-xl" style={{ boxShadow: `inset 0 3px 0 ${n.cor}` }}>
            <p className="flex items-baseline gap-3">
              <span className="font-serif text-4xl font-semibold" style={{ color: n.cor }}>
                {n.numero}
              </span>
              <span className="font-serif text-xl text-ink">{n.titulo}</span>
            </p>
            <p className="mt-1 text-xs font-semibold text-mute">{n.palavras.join(" · ")}</p>
            <p className="mt-2 text-sm text-ink/85">{n.texto}</p>
          </div>
        ))}
      </div>
      <div>
        <h3 className="mb-1 font-serif text-2xl text-ink">Números angelicais</h3>
        <p className="mb-4 text-sm text-mute">Sequências repetidas que aparecem no dia a dia e o recado que a numerologia popular vê em cada uma.</p>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {NUMEROS_ANGELICAIS.map((a) => (
            <li key={a.numero} className="rounded-2xl bg-glass px-4 py-3 ring-1 ring-glass-line backdrop-blur-xl">
              <p className="flex items-baseline gap-3">
                <span className="flex-none font-serif text-xl font-semibold tabular-nums text-(--tc)">{a.numero}</span>
                <span className="font-serif text-lg text-ink">{a.titulo}</span>
              </p>
              <p className="mt-1 text-sm text-ink/85">{a.texto}</p>
            </li>
          ))}
        </ul>
      </div>
      </div>
    );

  if (id === "chines")
    return (
      <div className="grid gap-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ANIMAIS.map((a) => (
            <div key={a.key} className="rounded-2xl bg-glass p-5 text-center ring-1 ring-glass-line backdrop-blur-xl" style={{ boxShadow: `inset 0 3px 0 ${a.color}` }}>
              <Medalhao de={a} px={128} className="mx-auto mb-3" />
              <p className="font-serif text-2xl font-semibold" style={{ color: a.color }}>
                {a.name}
              </p>
              <p className="mt-1 text-xs font-semibold text-mute">{a.palavras.join(" · ")}</p>
              <p className="mt-2 text-sm text-ink/85">{a.description}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {ELEMENTOS.map((e) => (
            <div key={e.key} className="rounded-2xl sm:last:col-span-2 lg:last:col-span-1 bg-glass p-4 text-center ring-1 ring-glass-line backdrop-blur-xl" style={{ boxShadow: `inset 0 3px 0 ${e.color}` }}>
              <Medalhao de={e} px={104} className="mx-auto mb-3" />
              <p className="font-serif text-xl font-semibold" style={{ color: e.color }}>
                {e.name}
              </p>
              <p className="mt-1 text-sm text-ink/85">{e.description}</p>
            </div>
          ))}
        </div>
      </div>
    );

  return (
    <div className="grid gap-8">
      {TIPOS_HORA.map((t) => (
        <div key={t.tipo}>
          <h3 className="mb-3 font-serif text-2xl text-ink">{t.titulo}</h3>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {HORAS_ESPECIAIS.filter((h) => h.tipo === t.tipo).map((h) => (
              <li key={h.valor} className="flex items-baseline gap-3 rounded-2xl bg-glass px-4 py-3 ring-1 ring-glass-line backdrop-blur-xl">
                <span className="flex-none font-serif text-xl font-semibold tabular-nums text-[#5a9ae0]">{h.valor}</span>
                <span className="text-sm text-ink/85">{h.frase}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

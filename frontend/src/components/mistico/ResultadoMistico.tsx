import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { genderizeAmbos } from "@/lib/semideuses";
import type { MisticoId } from "@/lib/mistico";
import { arcanoDeNascimento } from "@/lib/mistico/arcano";
import { signoChines } from "@/lib/mistico/chines";
import type { DataNascimento, HoraNascimento } from "@/lib/mistico/data";
import { destaquesDoNascimento } from "@/lib/mistico/horas";
import { POSICOES, caminhoDeVida, numerosDoNome, significadoDe, type Posicao } from "@/lib/mistico/numerologia";
import Simbolo from "../testes/Simbolo";
import Medalhao from "./Medalhao";

interface Props {
  id: MisticoId;
  data: DataNascimento;
  hora?: HoraNascimento | null;
  /** Nome completo de nascimento (Numerologia). */
  nome?: string | null;
  /** Versão curta, para o perfil no Astros. */
  compacto?: boolean;
}

/** O resultado de um cálculo do grupo Místico para uma data (e nome/hora). Sem estado: serve no servidor e no navegador. */
export default function ResultadoMistico({ id, data, hora, nome, compacto }: Props) {
  if (id === "arcano") return <Arcano data={data} compacto={compacto} />;
  if (id === "numerologia") return <Numerologia data={data} nome={nome} compacto={compacto} />;
  if (id === "chines") return <Chines data={data} compacto={compacto} />;
  return <Horas data={data} hora={hora} compacto={compacto} />;
}

function Arcano({ data, compacto }: { data: DataNascimento; compacto?: boolean }) {
  const { carta, conta } = arcanoDeNascimento(data);
  return (
    <div className="text-center">
      <span className="mx-auto flex items-center justify-center rounded-full" style={{ width: compacto ? 64 : 112, height: compacto ? 64 : 112, background: `${carta.color}22`, boxShadow: `inset 0 0 0 2px ${carta.color}66` }}>
        <Simbolo c={carta} px={compacto ? 64 : 112} />
      </span>
      <p className={`mt-3 font-serif font-semibold ${compacto ? "text-2xl" : "text-4xl"}`} style={{ color: carta.color }}>
        {carta.name}
      </p>
      {carta.sub && <p className="font-serif italic text-ink/80">{carta.sub}</p>}
      {!compacto && <p className="mx-auto mt-3 max-w-md text-ink/85">{genderizeAmbos(carta.description)}</p>}
      <p className="mt-3 text-xs text-mute tabular-nums">{conta}</p>
      {!compacto && (
        <Link href={`/testes/tarot/${carta.key}`} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline" style={{ color: carta.color }}>
          Tudo sobre {carta.name}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

function Numero({ posicao, numero, conta, compacto }: { posicao: Posicao; numero: number; conta?: string; compacto?: boolean }) {
  const s = significadoDe(numero);
  if (!s) return null;
  return (
    <div className="rounded-2xl bg-surface/60 p-4 text-center ring-1 ring-line">
      <p className={`font-semibold uppercase text-mute ${compacto ? "-mx-2 text-[0.625rem] tracking-[0.08em]" : "text-xs tracking-[0.2em]"}`}>{POSICOES[posicao].titulo}</p>
      <p className={`font-serif font-semibold leading-none ${compacto ? "mt-1 text-4xl" : "mt-2 text-6xl"}`} style={{ color: s.cor }}>
        {numero}
      </p>
      <p className="mt-1 font-serif text-lg text-ink">{s.titulo}</p>
      {!compacto && (
        <>
          <p className="mt-1 text-xs text-mute">{POSICOES[posicao].texto}</p>
          <p className="mt-3 text-sm text-ink/85">{s.texto}</p>
        </>
      )}
      {conta && !compacto && <p className="mt-2 text-xs text-mute tabular-nums">{conta}</p>}
    </div>
  );
}

function Numerologia({ data, nome, compacto }: { data: DataNascimento; nome?: string | null; compacto?: boolean }) {
  const caminho = caminhoDeVida(data);
  const doNome = numerosDoNome(nome);
  return (
    <div>
      <div className={`grid gap-3 ${doNome ? (compacto ? "grid-cols-2" : "sm:grid-cols-2") : ""}`}>
        <Numero posicao="caminho" numero={caminho.numero} conta={caminho.conta} compacto={compacto} />
        {doNome && (
          <>
            <Numero posicao="expressao" numero={doNome.expressao} compacto={compacto} />
            <Numero posicao="alma" numero={doNome.alma} compacto={compacto} />
            <Numero posicao="personalidade" numero={doNome.personalidade} compacto={compacto} />
          </>
        )}
      </div>
      {!doNome && <p className="mt-3 text-center text-sm text-mute">Com o nome completo de nascimento aparecem também Expressão, Alma e Personalidade.</p>}
    </div>
  );
}

function Chines({ data, compacto }: { data: DataNascimento; compacto?: boolean }) {
  const { animal, elemento, nome, anoLunar } = signoChines(data);
  return (
    <div className="text-center">
      {/* o elemento, menor, encosta na borda do medalhão do animal */}
      <span className="relative mx-auto mb-4 block w-fit">
        <Medalhao de={animal} px={compacto ? 88 : 176} />
        <Medalhao de={elemento} px={compacto ? 36 : 68} className="absolute -bottom-1 -right-3 ring-2 ring-bg" />
      </span>
      <p className={`font-serif font-semibold ${compacto ? "text-2xl" : "text-5xl"}`} style={{ color: animal.color }}>
        {nome}
      </p>
      <p className="mt-1 text-sm text-mute">Ano lunar de {anoLunar}</p>
      <div className="mt-3 flex flex-wrap justify-center gap-1.5">
        {animal.palavras.map((p) => (
          <span key={p} className="rounded-full px-2.5 py-0.5 text-xs font-semibold" style={{ background: `${animal.color}22`, color: animal.color }}>
            {p}
          </span>
        ))}
        <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold" style={{ background: `${elemento.color}22`, color: elemento.color }}>
          {elemento.name}
        </span>
      </div>
      {!compacto && (
        <div className="mx-auto mt-4 grid grid-cols-1 max-w-xl gap-3 text-left sm:grid-cols-2">
          <p className="text-sm text-ink/85">
            <strong className="text-ink">{animal.name}: </strong>
            {animal.description}
          </p>
          <p className="text-sm text-ink/85">
            <strong className="text-ink">{elemento.name}: </strong>
            {elemento.description}
          </p>
        </div>
      )}
    </div>
  );
}

function Horas({ data, hora, compacto }: { data: DataNascimento; hora?: HoraNascimento | null; compacto?: boolean }) {
  const destaques = destaquesDoNascimento(data, hora);
  if (!destaques.length) return <p className="text-center text-sm text-mute">Nada repetido ou espelhado nessa data{hora ? " e hora" : ""}.</p>;
  return (
    <ul className="grid gap-2">
      {destaques.map((d) => (
        <li key={d.titulo} className="rounded-2xl bg-surface/60 px-4 py-3 ring-1 ring-line">
          <p className="font-semibold text-ink">{d.titulo}</p>
          {!compacto && <p className="text-sm text-mute">{d.texto}</p>}
        </li>
      ))}
    </ul>
  );
}

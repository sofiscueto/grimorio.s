import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuiaPagina, { Bloco, Lado, EntreAmigos } from "@/components/guia/GuiaPagina";
import { GUIA_PATRONOS } from "@/lib/guia/hogwarts";
import { patronoSlug, amigosHogwarts } from "@/lib/guia/hogwarts-amigos";
import { TRAIT_NOMES } from "@/lib/guia/hogwarts-nomes";
import { PATRONUSES, patronusImage, slug } from "@/lib/hogwarts";
import { PATRONO_FORMAS } from "@/lib/patronos";

interface Props {
  params: Promise<{ patrono: string }>;
}

const COR = "#8fb3ff";
const FORMAS = [...PATRONO_FORMAS].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
const achar = (k: string) => FORMAS.find((f) => slug(f.name) === k);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = achar((await params).patrono);
  return { title: f ? `Patrono: ${f.name} · Hogwarts` : "Hogwarts" };
}

/** Uma forma de patrono: o que ela diz sobre quem a conjura, quem a tem nos livros e entre os seus amigos. */
export default async function PatronoPage({ params }: Props) {
  const { patrono } = await params;
  const f = achar(patrono);
  if (!f) notFound();
  const i = FORMAS.indexOf(f);
  const anterior = FORMAS[(i - 1 + FORMAS.length) % FORMAS.length];
  const proximo = FORMAS[(i + 1) % FORMAS.length];
  const doTeste = PATRONUSES.find((p) => slug(p.name) === patrono);
  const irmas = FORMAS.filter((o) => o.image === f.image && o !== f);
  const deLivro = f.de && !f.de.startsWith("só");

  const etiquetas = [
    f.oficial ? "Aparece no teste oficial" : doTeste ? "Teste do Grimório" : "Dos livros",
    ...(doTeste ? doTeste.traits.map((t) => TRAIT_NOMES[t]) : []),
  ];
  const amigos = await amigosHogwarts((r) => patronoSlug(r.patronus) === patrono && "");

  return (
    <GuiaPagina
      voltar={{ href: "/hogwarts/patronos", texto: "Todos os patronos" }}
      eyebrow="Hogwarts · Patronos"
      titulo={f.name}
      subtitulo={doTeste ? `${doTeste.hint[0].toUpperCase()}${doTeste.hint.slice(1)}.` : f.en ? `Em inglês: ${f.en}` : undefined}
      imagem={patronusImage(f.name)}
      cor={COR}
      etiquetas={etiquetas}
      anterior={{ href: `/hogwarts/patronos/${slug(anterior.name)}`, texto: anterior.name }}
      proximo={{ href: `/hogwarts/patronos/${slug(proximo.name)}`, texto: proximo.name }}
    >
      <Bloco titulo="O que esse patrono diz sobre você" cor={COR}>
        <p>{GUIA_PATRONOS[f.image]}</p>
      </Bloco>
      <Lado>
        <Bloco titulo="O que é um patrono" cor={COR}>
          <p>
            O Feitiço do Patrono conjura uma forma prateada feita de memórias felizes, que protege contra dementadores. A forma costuma ser um
            animal ligado à personalidade de quem conjura, e pode mudar depois de uma grande mudança na vida (como um amor).
          </p>
        </Bloco>
        <Bloco titulo={deLivro ? "Nos livros" : "Onde aparece"} cor={COR}>
          <p>
            {deLivro
              ? `É o patrono de ${f.de}.`
              : f.oficial
                ? "É uma das formas que o teste oficial do Wizarding World pode dar."
                : "Aparece na cerimônia do patrono do Grimório."}
          </p>
          {irmas.length > 0 && (
            <p className="mt-3 text-sm text-mute">
              Formas parecidas:{" "}
              {irmas.map((o, j) => (
                <span key={o.name}>
                  {j > 0 && ", "}
                  <Link href={`/hogwarts/patronos/${slug(o.name)}`} className="underline decoration-dotted underline-offset-4 hover:text-ink">
                    {o.name}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </Bloco>
      </Lado>
      {!patronusImage(f.name) && <p className="text-sm text-mute">A ilustração dessa forma ainda vai chegar.</p>}
      <EntreAmigos titulo="Entre você e seus amigos" pessoas={amigos} vazio="Ninguém entre você e seus amigos conjurou esse patrono ainda." voltarPara={`/hogwarts/patronos/${patrono}`} cor={COR} />
    </GuiaPagina>
  );
}

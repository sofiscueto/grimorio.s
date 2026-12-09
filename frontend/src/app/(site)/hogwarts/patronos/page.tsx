import type { Metadata } from "next";
import GuiaIndice from "@/components/guia/GuiaIndice";
import ListaPatronos from "@/components/guia/ListaPatronos";
import { PATRONO_FORMAS } from "@/lib/patronos";

export const metadata: Metadata = { title: "Patronos · Hogwarts" };

export default function PatronosPage() {
  return (
    <GuiaIndice
      voltar={{ href: "/hogwarts", texto: "Hogwarts" }}
      titulo="Os patronos"
      texto={`São ${PATRONO_FORMAS.length} formas: as do teste oficial, as dos personagens dos livros e as da cerimônia do Grimório. Clique em uma para ver o que ela diz sobre quem a conjura.`}
    >
      <ListaPatronos />
    </GuiaIndice>
  );
}

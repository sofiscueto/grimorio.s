import type { Metadata } from "next";
import GuiaIndice from "@/components/guia/GuiaIndice";
import { GradeVarinhas } from "@/components/guia/GradeHogwarts";

export const metadata: Metadata = { title: "Varinhas · Hogwarts" };

export default function VarinhasPage() {
  return (
    <GuiaIndice voltar={{ href: "/hogwarts", texto: "Hogwarts" }} titulo="Madeiras e núcleos" texto="Uma varinha é feita de uma madeira e de um núcleo mágico. Os dois juntos dizem muito sobre quem ela escolheu.">
      <GradeVarinhas />
    </GuiaIndice>
  );
}

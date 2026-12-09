import type { Metadata } from "next";
import GuiaIndice from "@/components/guia/GuiaIndice";
import { GradeCasas } from "@/components/guia/GradeHogwarts";

export const metadata: Metadata = { title: "Casas · Hogwarts" };

export default function CasasPage() {
  return (
    <GuiaIndice voltar={{ href: "/hogwarts", texto: "Hogwarts" }} titulo="As quatro casas" texto="O Chapéu Seletor olha o que você valoriza, não só o que você sabe fazer. Conheça cada casa.">
      <GradeCasas comTitulo={false} />
    </GuiaIndice>
  );
}

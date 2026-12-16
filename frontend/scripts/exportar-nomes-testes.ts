/**
 * Gera backend/src/data/nomes-testes.json: o título de cada teste e o nome de cada resultado, para os e-mails
 * de aviso do backend ("Fulano tirou Dragão no teste Criatura mitológica"). Rode depois de criar ou renomear
 * um teste ou resultado:  npm run nomes-testes
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { TESTES } from "../src/lib/testes";
import { HOUSES } from "../src/lib/hogwarts";
import { GODS, genderizeAmbos } from "../src/lib/semideuses";

type Nomes = Record<string, { titulo: string; caminho: string; resultados: Record<string, string> }>;

const nomes: Nomes = {
  hogwarts: { titulo: "Seleção de Hogwarts", caminho: "/hogwarts", resultados: Object.fromEntries(Object.values(HOUSES).map((h) => [h.key, h.name])) },
  semideus: { titulo: "Parente divino", caminho: "/meio-sangue", resultados: Object.fromEntries(GODS.map((g) => [g.key, g.name])) },
};
for (const t of Object.values(TESTES)) {
  const todas = [...t.categorias, ...(t.especiais ?? [])];
  nomes[t.id] = { titulo: t.titulo, caminho: `/testes/${t.id}`, resultados: Object.fromEntries(todas.map((c) => [c.key, genderizeAmbos(c.name)])) };
}
const destino = resolve(__dirname, "../../backend/src/data/nomes-testes.json");
writeFileSync(destino, JSON.stringify(nomes, null, 1) + "\n");
console.log(`${Object.keys(nomes).length} testes gravados em ${destino}`);

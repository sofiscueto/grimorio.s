/**
 * Lê a data (e a hora, se tiver) do campo "Nascimento" das pessoas, que é texto livre
 * (ex.: "12/03/1998, 14:30, São Paulo" ou "12 de março de 1998 às 14h30").
 */

export interface DataNascimento {
  dia: number;
  mes: number;
  ano: number;
}

export interface HoraNascimento {
  hora: number;
  minuto: number;
}

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

function valida(dia: number, mes: number, ano: number): DataNascimento | null {
  if (ano < 1900 || ano > 2100 || mes < 1 || mes > 12 || dia < 1) return null;
  const ultimo = new Date(Date.UTC(ano, mes, 0)).getUTCDate();
  return dia <= ultimo ? { dia, mes, ano } : null;
}

/** A data de nascimento escrita no texto, ou null se não der para ler. Aceita dd/mm/aaaa (com / . ou -), ddmmaaaa, aaaa-mm-dd e "12 de março de 1998". */
export function dataDeNascimento(texto: string | null | undefined): DataNascimento | null {
  if (!texto) return null;
  const t = texto.toLowerCase();
  const iso = t.match(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/);
  if (iso) return valida(+iso[3], +iso[2], +iso[1]);
  const num = t.match(/\b(\d{1,2})\s*[/.-]\s*(\d{1,2})\s*[/.-]\s*(\d{4})\b/);
  if (num) return valida(+num[1], +num[2], +num[3]);
  // só os números, sem barras: 06072006
  const junto = t.match(/(?:^|[^\d])(\d{2})(\d{2})(\d{4})(?![\d])/);
  if (junto) return valida(+junto[1], +junto[2], +junto[3]);
  const ext = t.match(/\b(\d{1,2})\s*(?:º|o)?\s+de\s+([a-zç]+)\s+(?:de\s+)?(\d{4})\b/);
  if (ext) {
    const mes = MESES.findIndex((m) => m === ext[2] || m.normalize("NFD").replace(/[̀-ͯ]/g, "") === ext[2]);
    if (mes >= 0) return valida(+ext[1], mes + 1, +ext[3]);
  }
  return null;
}

/** A hora de nascimento escrita no texto (14:30, 14h30 ou 14h), ou null. */
export function horaDeNascimento(texto: string | null | undefined): HoraNascimento | null {
  if (!texto) return null;
  const m = texto.toLowerCase().match(/\b(\d{1,2})\s*(?::|h)\s*(\d{2})?\b/);
  if (!m) return null;
  const hora = +m[1], minuto = m[2] ? +m[2] : 0;
  return hora <= 23 && minuto <= 59 ? { hora, minuto } : null;
}

const dois = (n: number) => String(n).padStart(2, "0");

export const formatarData = (d: DataNascimento) => `${dois(d.dia)}/${dois(d.mes)}/${d.ano}`;
export const formatarHora = (h: HoraNascimento) => `${dois(h.hora)}:${dois(h.minuto)}`;

/**
 * Põe as barras enquanto a pessoa digita a data: "06072006" vira "06/07/2006". Só mexe enquanto o campo tem
 * apenas números e barras; depois da data (", 14:30, São Paulo") fica como a pessoa escreveu.
 */
export function mascaraData(valor: string): string {
  if (!/^[\d/]*$/.test(valor)) return valor;
  const d = valor.replace(/\D/g, "").slice(0, 8);
  if (d.length <= 2) return d + (valor.endsWith("/") && d.length === 2 ? "/" : "");
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}

/** Lê "dd/mm/aaaa" de um campo de data do navegador (aaaa-mm-dd). */
export const dataDoCampo = (valor: string) => dataDeNascimento(valor);

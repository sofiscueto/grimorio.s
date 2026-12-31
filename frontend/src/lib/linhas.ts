/** Nomes compridos vão em duas linhas, o mais parecidas possível (o nome gigante atrás do personagem). */
export function emLinhas(titulo: string): string[] {
  const palavras = titulo.split(" ");
  if (titulo.length <= 10 || palavras.length < 2) return [titulo];
  const cortes = palavras.slice(1).map((_, i) => [palavras.slice(0, i + 1).join(" "), palavras.slice(i + 1).join(" ")]);
  const maior = (l: string[]) => Math.max(...l.map((t) => t.length));
  return cortes.sort((a, b) => maior(a) - maior(b))[0];
}

/** Tamanho do nome gigante: quanto mais letras na linha mais longa, menor (em cqw, a largura da caixa). */
export function tamanhoGigante(linhas: string[], teto = "13rem", fator = 140): string {
  const letras = Math.max(5, ...linhas.map((l) => l.length));
  return `min(${teto}, ${Math.floor(fator / letras)}cqw)`;
}

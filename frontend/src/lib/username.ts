/** Nome de usuário: as mesmas regras do backend (3 a 20, minúsculas, números, ponto e _, começando por letra ou número). */
export function limparUsername(v: string) {
  return v.trim().replace(/^@+/, "").toLowerCase();
}

/** O que está errado no nome (ou null se estiver dentro das regras). */
export function regraUsername(u: string): string | null {
  if (u.length < 3) return "Use pelo menos 3 caracteres";
  if (u.length > 20) return "Use no máximo 20 caracteres";
  if (!/^[a-z0-9][a-z0-9._]*$/.test(u)) return "Só letras sem acento, números, ponto e _ (começando por letra ou número)";
  return null;
}

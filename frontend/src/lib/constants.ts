/** Cookie com a última pessoa vista: o servidor lê e já abre cada aba nela. */
export const CURRENT_COOKIE = "grimorio-pessoa";

/** Cookie httpOnly com o token da sessão (o navegador não consegue ler; só o servidor do site). */
export const SESSION_COOKIE = "grimorio-sessao";

/** Cookie de vida curta com um aviso para a próxima tela (ex.: "Bem-vinda de volta"). O site lê e apaga na hora. */
export const FLASH_COOKIE = "grimorio-aviso";

/** Duração da sessão no navegador (igual ao JWT_EXPIRES_IN padrão do backend: 30 dias). */
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

/** Endereço do backend, usado só pelo servidor do site (o navegador fala com /api, que repassa). */
export const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3334/api";

/** Guarda a pessoa escolhida para as outras abas abrirem nela também. */
export function rememberPerson(id: number) {
  document.cookie = `${CURRENT_COOKIE}=${id}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

/** Endereço para voltar depois do login: só caminhos do próprio site (evita redirecionar para fora). */
export function safeReturnPath(value: unknown): string | null {
  // "/\site.com" e "/\t/site.com" também viram endereço de fora no navegador: nada de barra invertida nem caracteres de controle
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || /[\\\x00-\x1f]/.test(value) || value.startsWith("/entrar")) return null;
  return value;
}

/** Link para a tela de entrar que, depois do login, volta para `path`. */
export function loginHref(path: string, mode?: "criar") {
  const query = new URLSearchParams({ ...(mode ? { modo: mode } : {}), ...(path && path !== "/" ? { voltar: path } : {}) }).toString();
  return query ? `/entrar?${query}` : "/entrar";
}

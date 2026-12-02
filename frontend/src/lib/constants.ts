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

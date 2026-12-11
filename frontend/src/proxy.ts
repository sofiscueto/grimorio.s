import { NextResponse, type NextRequest } from "next/server";
import { BACKEND_URL, FLASH_COOKIE, SESSION_COOKIE, safeReturnPath } from "@/lib/constants";

const EXPIRED_NOTICE = { tone: "info", title: "Sua sessão expirou", message: "Entre de novo para continuar de onde parou." };

function base64UrlDecode(input: string): string {
  const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  return atob(base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "="));
}

/** Checagem leve da validade do token (sem conferir a assinatura): só evita loop com cookie vencido.
 *  Quem valida de verdade é o backend, a cada pedido (ver lib/session.ts). Mesmo padrão da Locadora. */
function looksValid(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const payload = JSON.parse(base64UrlDecode(token.split(".")[1] ?? ""));
    return typeof payload.exp !== "number" || payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

/**
 * O site é aberto: visitantes veem a página inicial e a apresentação de cada mundo e teste.
 * O login é pedido só para usar o caderno (cada página decide o que mostrar, ver lib/session.ts).
 * Aqui só cuidamos da tela de entrar e de apagar cookies vencidos.
 */
export async function proxy(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const valid = looksValid(token);
  const { pathname, searchParams } = request.nextUrl;

  if (pathname === "/entrar") {
    // Veio para cá porque o backend recusou a sessão: apaga o cookie, deixa um aviso e limpa o endereço
    if (searchParams.has("expirou")) {
      const url = new URL("/entrar", request.url);
      const back = safeReturnPath(searchParams.get("voltar"));
      if (back) url.searchParams.set("voltar", back);
      const response = NextResponse.redirect(url);
      if (token) response.cookies.delete(SESSION_COOKIE);
      response.cookies.set(FLASH_COOKIE, JSON.stringify(EXPIRED_NOTICE), { path: "/", maxAge: 60, sameSite: "lax" });
      return response;
    }
    // Já tem sessão: segue para onde ia. Antes confere no backend, porque um token dentro da validade
    // pode ter sido recusado (ex.: JWT_SECRET trocado). Sem essa conferência, a home mostrava "Entrar"
    // e esta tela devolvia para a home, num vai e volta sem fim.
    if (valid) {
      const res = await fetch(`${BACKEND_URL}/auth/me`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }).catch(() => null);
      if (res?.ok) return NextResponse.redirect(new URL(safeReturnPath(searchParams.get("voltar")) ?? "/", request.url));
      // recusado: apaga o cookie e mostra a tela de entrar (backend fora do ar: só mostra a tela)
      const response = NextResponse.next();
      if (res && (res.status === 401 || res.status === 403)) response.cookies.delete(SESSION_COOKIE);
      return response;
    }
  }

  const response = NextResponse.next();
  if (token && !valid) response.cookies.delete(SESSION_COOKIE);
  return response;
}

export const config = {
  // Tudo menos a ponte /api, arquivos do Next e imagens/ícones públicos
  matcher: ["/((?!api|_next/static|_next/image|images|icon.svg|favicon.ico).*)"],
};

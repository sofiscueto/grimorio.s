import { NextResponse, type NextRequest } from "next/server";
import { FLASH_COOKIE, SESSION_COOKIE } from "@/lib/constants";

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

export function proxy(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const valid = looksValid(token);
  const { pathname, searchParams } = request.nextUrl;

  if (pathname === "/entrar") {
    // Veio para cá porque o backend recusou a sessão: apaga o cookie, deixa um aviso e limpa o endereço
    if (searchParams.has("expirou")) {
      const response = NextResponse.redirect(new URL("/entrar", request.url));
      if (token) response.cookies.delete(SESSION_COOKIE);
      response.cookies.set(FLASH_COOKIE, JSON.stringify(EXPIRED_NOTICE), { path: "/", maxAge: 60, sameSite: "lax" });
      return response;
    }
    if (valid) return NextResponse.redirect(new URL("/", request.url));
    const response = NextResponse.next();
    if (token) response.cookies.delete(SESSION_COOKIE);
    return response;
  }

  // Páginas do caderno: sem sessão, vai para o login
  if (!valid) {
    const response = NextResponse.redirect(new URL("/entrar", request.url));
    if (token) response.cookies.delete(SESSION_COOKIE);
    return response;
  }
  return NextResponse.next();
}

export const config = {
  // Tudo menos a ponte /api, arquivos do Next e imagens/ícones públicos
  matcher: ["/((?!api|_next/static|_next/image|images|icon.svg|favicon.ico).*)"],
};

import { cookies } from "next/headers";
import { BACKEND_URL, SESSION_COOKIE } from "@/lib/constants";

/**
 * Ponte entre o navegador e o backend: pega o token do cookie httpOnly da sessão, repassa a requisição
 * com "Authorization: Bearer" e devolve a resposta como veio (inclusive em streaming, para o Claude,
 * e multipart, para os prints). Assim o token nunca fica exposto ao JavaScript da página.
 */
async function forward(req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const { path } = await ctx.params;
  // Única rota aberta sem conta: ver se um nome de usuário está livre (usada no cadastro)
  const publica = req.method === "GET" && path.length === 3 && path[0] === "auth" && path[1] === "username";
  if (!token && !publica) return Response.json({ success: false, message: "Faça login para continuar." }, { status: 401 });

  const search = new URL(req.url).search;
  const target = `${BACKEND_URL}/${path.map(encodeURIComponent).join("/")}${search}`;

  const headers = new Headers(token ? { Authorization: `Bearer ${token}` } : {});
  const contentType = req.headers.get("content-type");
  if (contentType) headers.set("Content-Type", contentType);
  const clientIp = req.headers.get("x-forwarded-for");
  if (clientIp) headers.set("X-Forwarded-For", clientIp);

  const hasBody = req.method !== "GET" && req.method !== "HEAD";
  let upstream: Response;
  try {
    upstream = await fetch(target, {
      method: req.method,
      headers,
      body: hasBody ? req.body : undefined,
      // necessário para repassar o corpo em streaming (uploads)
      duplex: hasBody ? "half" : undefined,
      signal: req.signal,
      cache: "no-store",
    } as RequestInit & { duplex?: "half" });
  } catch {
    return Response.json({ success: false, message: "Não consegui falar com o servidor agora. Tente de novo." }, { status: 502 });
  }

  const out = new Headers();
  for (const name of ["content-type", "cache-control"]) {
    const value = upstream.headers.get(name);
    if (value) out.set(name, value);
  }
  return new Response(upstream.status === 204 ? null : upstream.body, { status: upstream.status, headers: out });
}

export { forward as GET, forward as POST, forward as PUT, forward as DELETE };

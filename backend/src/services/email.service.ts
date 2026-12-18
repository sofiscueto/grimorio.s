import { createHmac, timingSafeEqual } from "node:crypto";
import { env } from "../config/env";

interface Email {
  to: string;
  subject: string;
  html: string;
  text: string;
}

/** EMAIL_FROM no formato do Brevo: "Nome <email>" ou só o e-mail. null se estiver vazio ou escrito errado. */
export function remetente(from: string | undefined): { name: string; email: string } | null {
  const m = from?.trim().match(/^(?:"?([^"<]*?)"?\s*<)?([^\s<>@]+@[^\s<>@]+\.[^\s<>@]+)>?$/);
  return m ? { name: m[1] || "Grimório", email: m[2] } : null;
}

/**
 * Envia um e-mail pela API transacional do Brevo (POST /v3/smtp/email). Sem BREVO_API_KEY, em desenvolvimento só
 * mostra no terminal (para dar para testar o fluxo inteiro sem conta no Brevo) e em produção avisa no log.
 * Nunca lança erro: quem chama não espera o envio.
 */
export async function sendEmail(email: Email): Promise<void> {
  if (!env.BREVO_API_KEY) {
    if (env.NODE_ENV === "production") console.error("[email] BREVO_API_KEY não configurada: e-mail não enviado.");
    else console.info(`[email] (sem BREVO_API_KEY, só no terminal) Para: ${email.to}\nAssunto: ${email.subject}\n${email.text}`);
    return;
  }
  const sender = remetente(env.EMAIL_FROM);
  if (!sender) {
    console.error('[email] EMAIL_FROM vazio ou inválido (use: Grimório <voce@exemplo.com>): e-mail não enviado.');
    return;
  }
  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": env.BREVO_API_KEY, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        sender,
        to: [{ email: email.to }],
        subject: email.subject,
        htmlContent: email.html,
        textContent: email.text,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) console.error(`[email] Brevo respondeu ${res.status}: ${(await res.text()).slice(0, 300)}`);
  } catch (error) {
    console.error("[email] falha ao falar com o Brevo:", error);
  }
}

/* ---------- "Parar de receber": link assinado, que funciona sem entrar na conta ---------- */

const assinatura = (userId: number) => createHmac("sha256", env.JWT_SECRET).update(`avisos:${userId}`).digest("base64url").slice(0, 32);

/** Link "parar de receber" de uma conta. Não expira: quem tem o e-mail pode desligar os avisos quando quiser. */
export const linkParar = (userId: number) => `${env.SITE_URL}/email/parar?u=${userId}&t=${assinatura(userId)}`;

/** A assinatura do link confere com a conta? (comparação em tempo constante) */
export function assinaturaValida(userId: number, t: string): boolean {
  const certa = Buffer.from(assinatura(userId));
  const veio = Buffer.from(t);
  return certa.length === veio.length && timingSafeEqual(certa, veio);
}

/* ---------- Modelo: a cara do Grimório ---------- */

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const primeiroNome = (nome: string) => nome.trim().split(/\s+/)[0] ?? "";

const FUNDO = "#160d25";
const CARTAO = "#21153a";
const LILAS = "#b79bff";
const TEXTO = "#ddd3f0";
const APAGADO = "#8f84a8";
const SERIF = "Georgia,'Times New Roman',serif";
const SANS = "Arial,Helvetica,sans-serif";

interface Modelo {
  /** Texto que aparece ao lado do assunto na caixa de entrada. */
  previa: string;
  titulo: string;
  /** Parágrafos curtos (texto puro: o modelo cuida do HTML). */
  paragrafos: string[];
  /** Um destaque opcional entre o texto e o botão (ex.: o resultado do amigo). */
  destaque?: string;
  /** Frase curta depois do destaque, logo antes do botão. */
  fechamento?: string;
  botao: { texto: string; link: string };
  /** Avisos (com "parar de receber") ou e-mail de conta (senha), que não tem como desligar. */
  parar?: string;
  rodape: string;
}

/**
 * Fundo que o Gmail do iPhone não inverte no modo escuro: a cor também vai como imagem (gradiente de uma cor só).
 * Sem isso, o roxo-escuro vira lilás claro e o texto branco vira preto.
 */
const fundo = (cor: string) => `background-color:${cor};background-image:linear-gradient(${cor},${cor});`;

/**
 * Texto que mantém a cor no Gmail do iPhone: o Gmail inverte as cores e estas duas camadas (screen + difference)
 * desfazem a inversão. Só para texto claro em fundo escuro: no botão lilás (texto escuro) a camada apagava o texto. Nos outros programas de e-mail, as classes não fazem nada (o seletor "u + .body" só existe no Gmail).
 */
const firme = (html: string) => `<div class="gm-a"><div class="gm-b">${html}</div></div>`;

/**
 * Layout em tabelas com estilos na linha: o jeito que funciona no Gmail, Outlook e Apple Mail.
 * A estrela vem do site (frontend/public/images/email/estrela.png): o Brevo não aceita imagem embutida (cid).
 */
function montar(m: Modelo): string {
  const paragrafos = m.paragrafos
    .map((p) => `<p style="margin:0 0 14px;font-family:${SANS};font-size:16px;line-height:1.6;color:${TEXTO}">${esc(p)}</p>`)
    .join("");
  const destaque = m.destaque
    ? `<tr><td align="center" style="padding:6px 0 22px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="${fundo(FUNDO)}border:1px solid #3a2a5c;border-radius:16px;padding:14px 24px;font-family:${SERIF};font-size:24px;color:${LILAS};text-align:center">${firme(esc(m.destaque))}</td></tr></table></td></tr>`
    : "";
  const fechamento = m.fechamento
    ? `<tr><td style="padding:0 0 18px;font-family:${SANS};font-size:15px;line-height:1.6;color:${TEXTO};text-align:center">${firme(esc(m.fechamento))}</td></tr>`
    : "";
  const parar = m.parar
    ? `<br><a href="${esc(m.parar)}" style="color:${APAGADO};text-decoration:underline">Parar de receber estes avisos</a> &middot; <a href="${esc(env.SITE_URL)}/configuracoes#avisos" style="color:${APAGADO};text-decoration:underline">Ajustar nas configurações</a>`
    : "";
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>${esc(m.titulo)}</title>
<style>
:root { color-scheme: dark; supported-color-schemes: dark; }
u + .body .gm-a { background:#000; mix-blend-mode:screen; }
u + .body .gm-b { background:#000; mix-blend-mode:difference; }
</style></head>
<body class="body" style="margin:0;padding:0;${fundo(FUNDO)}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(m.previa)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${FUNDO}" style="${fundo(FUNDO)}">
<tr><td align="center" style="padding:36px 16px">
 <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px">
  <tr><td align="center" style="padding:0 0 8px"><img src="${esc(env.SITE_URL)}/images/email/estrela.png" width="88" height="88" alt="Grimório" style="display:block;margin:0 auto;border:0"></td></tr>
  <tr><td align="center" style="padding:0 0 24px;font-family:${SERIF};font-size:15px;letter-spacing:4px;text-transform:uppercase;color:${LILAS}">${firme("Grimório")}</td></tr>
  <tr><td bgcolor="${CARTAO}" style="${fundo(CARTAO)}border:1px solid #33245a;border-radius:24px;padding:36px 32px">
   <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr><td style="padding:0 0 16px;font-family:${SERIF};font-size:30px;line-height:1.2;color:#ffffff;text-align:center">${firme(esc(m.titulo))}</td></tr>
    <tr><td style="text-align:center">${firme(paragrafos)}</td></tr>
    ${destaque}
    ${fechamento}
    <tr><td align="center" style="padding:8px 0 4px">
     <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
      <td align="center" bgcolor="${LILAS}" style="${fundo(LILAS)}border-radius:999px">
       <a href="${esc(m.botao.link)}" style="display:block;padding:16px 40px;font-family:${SANS};font-size:16px;font-weight:bold;color:${FUNDO};text-decoration:none;border-radius:999px">${esc(m.botao.texto)}</a>
      </td></tr></table>
    </td></tr>
   </table>
  </td></tr>
  <tr><td align="center" style="padding:24px 12px 0;font-family:${SANS};font-size:12px;line-height:1.7;color:${APAGADO}">${firme(esc(m.rodape) + parar)}</td></tr>
 </table>
</td></tr></table>
</body></html>`;
}

/** Versão em texto puro (para quem lê e-mail sem HTML, e conta a favor contra o spam). */
function texto(m: Modelo): string {
  return [m.titulo, "", ...m.paragrafos, ...(m.destaque ? ["", m.destaque] : []), ...(m.fechamento ? ["", m.fechamento] : []), "", `${m.botao.texto}: ${m.botao.link}`, "", m.rodape, ...(m.parar ? [`Parar de receber estes avisos: ${m.parar}`] : [])].join("\n");
}

const pronto = (subject: string, m: Modelo) => ({ subject, html: montar(m), text: texto(m) });

const RODAPE_AVISO = "Você recebeu este aviso porque tem uma conta no Grimório.";

/* ---------- Os e-mails ---------- */

/** O link de nova senha ("esqueci minha senha"). E-mail de conta: não tem "parar de receber". */
export function emailNovaSenha(nome: string, link: string) {
  const p = primeiroNome(nome);
  return pronto("Sua nova senha do Grimório", {
    previa: "Use o botão para escolher uma senha nova. O link vale por 1 hora.",
    titulo: p ? `Oi, ${p}!` : "Oi!",
    paragrafos: ["Alguém (esperamos que você) pediu para trocar a senha da sua conta no Grimório.", "O link vale por 1 hora e só funciona uma vez."],
    botao: { texto: "Escolher uma senha nova", link },
    rodape: "Se não foi você, é só ignorar este e-mail: a sua senha continua a mesma.",
  });
}

interface Conta {
  id: number;
  name: string;
  username: string | null;
}

const quem = (c: Conta) => (c.username ? `${c.name} (@${c.username})` : c.name);

/** Chegou um pedido de amizade. */
export function emailPedidoAmizade(para: Conta, de: Conta) {
  return pronto(`${de.name} quer ser seu amigo no Grimório`, {
    previa: `${quem(de)} mandou um pedido de amizade.`,
    titulo: "Pedido de amizade",
    paragrafos: [`${quem(de)} quer ser seu amigo no Grimório.`, "Aceitando, vocês passam a ver os resultados um do outro nos testes."],
    botao: { texto: "Ver pedido", link: `${env.SITE_URL}/amigos` },
    parar: linkParar(para.id),
    rodape: RODAPE_AVISO,
  });
}

/** O pedido que a pessoa mandou foi aceito. */
export function emailAmizadeAceita(para: Conta, de: Conta) {
  return pronto(`${de.name} aceitou o seu pedido de amizade`, {
    previa: `Agora você e ${de.name} veem os resultados um do outro.`,
    titulo: "Pedido aceito",
    paragrafos: [`${quem(de)} aceitou o seu pedido. Agora vocês são amigos no Grimório.`, "Os resultados de cada um já aparecem nos testes do outro."],
    botao: { texto: "Ver amigos", link: `${env.SITE_URL}/amigos` },
    parar: linkParar(para.id),
    rodape: RODAPE_AVISO,
  });
}

/** Um amigo fez um teste que a pessoa também fez. */
export function emailResultadoAmigo(para: Conta, de: Conta, teste: string, resultado: string | null, link: string) {
  const assunto = resultado ? `${de.name} tirou ${resultado} no teste ${teste}` : `${de.name} fez o teste ${teste}`;
  return pronto(assunto, {
    previa: "Você também fez esse teste: veja quem combina com você.",
    titulo: resultado ? `${primeiroNome(de.name)} tirou…` : `${primeiroNome(de.name)} fez o teste`,
    paragrafos: [resultado ? `${quem(de)} fez o teste ${teste} e tirou:` : `${quem(de)} fez o teste ${teste}.`],
    destaque: resultado ?? undefined,
    fechamento: "Você também fez esse teste: veja quem combina com você.",
    botao: { texto: "Ver resultado", link },
    parar: linkParar(para.id),
    rodape: RODAPE_AVISO,
  });
}

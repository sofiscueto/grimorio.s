"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { BACKEND_URL } from "@/lib/constants";

/** Botão "Parar de receber": manda a conta e a assinatura do link para o backend desligar os avisos. */
export async function pararAvisos(formData: FormData) {
  const u = Number(formData.get("u"));
  const t = String(formData.get("t") ?? "");
  let resultado = "erro";
  try {
    const ip = (await headers()).get("x-forwarded-for");
    const res = await fetch(`${BACKEND_URL}/email/parar`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(ip ? { "X-Forwarded-For": ip } : {}) },
      body: JSON.stringify({ u, t }),
      cache: "no-store",
    });
    resultado = res.ok ? "feito" : res.status === 400 ? "invalido" : "erro";
  } catch {
    resultado = "erro";
  }
  redirect(`/email/parar?${resultado}=1`);
}

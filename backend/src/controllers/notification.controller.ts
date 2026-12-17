import type { Request, Response } from "express";
import { db } from "../config/database";
import { userId } from "../middlewares/auth.middleware";
import { listFriendships } from "../services/friendship.service";
import { ehAdmin, getUser } from "../services/auth.service";
import { contarPendentes } from "../services/time.service";

/**
 * Central de notificações do cabeçalho: os pedidos de amizade que chegaram (dá para aceitar dali) e o que
 * falta na conta e, para quem cuida do site, quantos times esperam aprovação. Contas criadas antes dos nomes de usuário podem estar sem o @ e sem a pessoa "você".
 */
export async function list(req: Request, res: Response) {
  const id = userId(req);
  const [user, amizades, self] = await Promise.all([
    getUser(id),
    listFriendships(id),
    db("people").where({ user_id: id, is_self: true }).first("id"),
  ]);
  const timesParaAprovar = ehAdmin(user.username) ? await contarPendentes() : 0;
  res.json({
    success: true,
    data: { pedidos: amizades.incoming, semUsername: !user.username, semPessoa: !self, timesParaAprovar },
  });
}

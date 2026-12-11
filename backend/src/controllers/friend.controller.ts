import type { Request, Response } from "express";
import * as friendService from "../services/friendship.service";
import { friendLabels, friendRequestSchema } from "../schemas/friend.schema";
import { parseOrThrow } from "../utils/validation";
import { parseId } from "../utils/params";
import { userId } from "../middlewares/auth.middleware";

export async function list(req: Request, res: Response) {
  res.json({ success: true, data: await friendService.listFriendships(userId(req)) });
}

export async function request(req: Request, res: Response) {
  const { username } = parseOrThrow(friendRequestSchema, req.body, friendLabels);
  const status = await friendService.requestFriendship(userId(req), username);
  res.status(201).json({ success: true, data: { status } });
}

export async function accept(req: Request, res: Response) {
  await friendService.acceptFriendship(userId(req), parseId(req.params.id));
  res.status(204).send();
}

export async function remove(req: Request, res: Response) {
  await friendService.removeFriendship(userId(req), parseId(req.params.id));
  res.status(204).send();
}

import type { Request, Response } from "express";
import * as readingService from "../services/reading.service";
import { parseOrThrow } from "../utils/validation";
import { readingLabels, readingSchema } from "../schemas/reading.schema";
import { parseId } from "../utils/params";
import { userId } from "../middlewares/auth.middleware";

export async function list(req: Request, res: Response) {
  const personId = req.query.personId ? parseId(String(req.query.personId)) : undefined;
  const readings = await readingService.listReadings(userId(req), personId);
  res.json({ success: true, data: readings });
}

export async function create(req: Request, res: Response) {
  const data = parseOrThrow(readingSchema, req.body, readingLabels);
  const reading = await readingService.createReading(userId(req), data);
  res.status(201).json({ success: true, data: reading });
}

export async function remove(req: Request, res: Response) {
  await readingService.deleteReading(parseId(req.params.id), userId(req));
  res.status(204).send();
}

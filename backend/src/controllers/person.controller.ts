import type { Request, Response } from "express";
import * as personService from "../services/person.service";
import { parseOrThrow } from "../utils/validation";
import { personLabels, personSchema } from "../schemas/person.schema";
import { parseId } from "../utils/params";
import { userId } from "../middlewares/auth.middleware";

export async function list(req: Request, res: Response) {
  const people = await personService.listPeople(userId(req));
  res.json({ success: true, data: people });
}

export async function create(req: Request, res: Response) {
  const data = parseOrThrow(personSchema, req.body, personLabels);
  const person = await personService.createPerson(userId(req), data);
  res.status(201).json({ success: true, data: person });
}

export async function update(req: Request, res: Response) {
  const data = parseOrThrow(personSchema, req.body, personLabels);
  const person = await personService.updatePerson(parseId(req.params.id), userId(req), data);
  res.json({ success: true, data: person });
}

export async function markSelf(req: Request, res: Response) {
  const person = await personService.markSelf(parseId(req.params.id), userId(req));
  res.json({ success: true, data: person });
}

export async function remove(req: Request, res: Response) {
  await personService.deletePerson(parseId(req.params.id), userId(req));
  res.status(204).send();
}

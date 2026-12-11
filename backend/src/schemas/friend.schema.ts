import { z } from "zod";
import { username } from "./auth.schema";

export const friendRequestSchema = z.object({ username });

export const friendLabels = { username: "Nome de usuário" };

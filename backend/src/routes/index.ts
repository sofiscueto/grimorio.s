import { Router } from "express";
import * as authController from "../controllers/auth.controller";
import * as personController from "../controllers/person.controller";
import * as readingController from "../controllers/reading.controller";
import * as claudeController from "../controllers/claude.controller";
import * as quizController from "../controllers/quiz.controller";
import * as friendController from "../controllers/friend.controller";
import { authRateLimiter, claudeRateLimiter } from "../middlewares/rateLimit.middleware";
import { chartImagesUpload } from "../middlewares/upload.middleware";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// Abertas: criar conta e entrar (com limite de tentativas)
router.post("/auth/register", authRateLimiter, authController.register);
router.post("/auth/login", authRateLimiter, authController.login);
router.get("/auth/username/:username", authController.usernameDisponivel);

// Daqui para baixo, tudo exige login e só enxerga os dados da própria conta
router.use(authMiddleware);

router.get("/auth/me", authController.me);
router.put("/auth/username", authController.setUsername);

router.get("/people", personController.list);
router.post("/people", personController.create);
router.put("/people/:id", personController.update);
router.delete("/people/:id", personController.remove);
router.put("/people/:id/self", personController.markSelf);

// Amizades: pedir pelo nome de usuário, aceitar, recusar/cancelar/desfazer
router.get("/friends", friendController.list);
router.post("/friends", friendController.request);
router.post("/friends/:id/accept", friendController.accept);
router.delete("/friends/:id", friendController.remove);

router.get("/readings", readingController.list);
router.post("/readings", readingController.create);
router.delete("/readings/:id", readingController.remove);

router.get("/quiz-results", quizController.list);
router.put("/people/:id/quiz/:quiz", quizController.save);
router.delete("/people/:id/quiz/:quiz", quizController.remove);

router.post("/ask", claudeRateLimiter, claudeController.ask);
router.post("/chart-import", claudeRateLimiter, chartImagesUpload, claudeController.importChart);

export default router;

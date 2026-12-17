import { Router } from "express";
import * as authController from "../controllers/auth.controller";
import * as personController from "../controllers/person.controller";
import * as readingController from "../controllers/reading.controller";
import * as claudeController from "../controllers/claude.controller";
import * as quizController from "../controllers/quiz.controller";
import * as friendController from "../controllers/friend.controller";
import * as notificationController from "../controllers/notification.controller";
import * as timeController from "../controllers/time.controller";
import { amizadeRateLimiter, authRateLimiter, buscaRateLimiter, fotoRateLimiter, timeRateLimiter, claudeRateLimiter, consultaRateLimiter, forgotEmailRateLimiter, loginEmailRateLimiter } from "../middlewares/rateLimit.middleware";
import { avatarUpload, brasaoUpload, chartImagesUpload } from "../middlewares/upload.middleware";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// Abertas: criar conta e entrar (com limite de tentativas)
router.post("/auth/register", authRateLimiter, authController.register);
router.post("/auth/login", authRateLimiter, loginEmailRateLimiter, authController.login);
router.get("/auth/username/:username", consultaRateLimiter, authController.usernameDisponivel);
// Esqueci minha senha: pedir o link, conferir o link e trocar a senha
router.post("/auth/forgot", authRateLimiter, forgotEmailRateLimiter, authController.forgot);
router.get("/auth/reset/:token", consultaRateLimiter, authController.resetValido);
router.post("/auth/reset", authRateLimiter, authController.reset);
// "Parar de receber" dos e-mails de aviso (link assinado, sem login)
router.post("/email/parar", consultaRateLimiter, authController.pararEmails);

// Daqui para baixo, tudo exige login e só enxerga os dados da própria conta
router.use(authMiddleware);

router.get("/auth/me", authController.me);
router.put("/auth/username", authController.setUsername);
router.put("/auth/avatar", authController.setAvatarDoSite);
router.post("/auth/avatar", fotoRateLimiter, avatarUpload, authController.enviarAvatar);
router.put("/auth/preferencias", authController.setPreferencias);
router.put("/auth/nome", authController.setNome);
router.put("/auth/senha", authRateLimiter, authController.mudarSenha);
// Busca de contas pelo @ (para pedir amizade)
router.get("/users/search", buscaRateLimiter, authController.buscar);

router.get("/people", personController.list);
router.post("/people", personController.create);
router.put("/people/:id", personController.update);
router.delete("/people/:id", personController.remove);
router.put("/people/:id/self", personController.markSelf);

// Amizades: pedir pelo nome de usuário, aceitar, recusar/cancelar/desfazer
router.get("/friends", friendController.list);
router.post("/friends", amizadeRateLimiter, friendController.request);
router.post("/friends/:id/accept", friendController.accept);
router.delete("/friends/:id", friendController.remove);

// Central de notificações (pedidos de amizade e o que falta na conta)
router.get("/notifications", notificationController.list);

// Times adicionados pelas pessoas (futebol e basquete): listar, adicionar e, para quem cuida do site, aprovar
router.get("/times", timeController.listar);
router.get("/times/pendentes", timeController.pendentes);
router.get("/times/:id", timeController.buscar);
router.post("/times", timeRateLimiter, brasaoUpload, timeController.adicionar);
router.post("/times/:id/aprovar", timeController.aprovar);
router.delete("/times/:id", timeController.remover);

router.get("/readings", readingController.list);
router.post("/readings", readingController.create);
router.delete("/readings/:id", readingController.remove);

router.get("/quiz-results", quizController.list);
router.put("/people/:id/quiz/:quiz", quizController.save);
router.delete("/people/:id/quiz/:quiz", quizController.remove);

router.post("/ask", claudeRateLimiter, claudeController.ask);
router.post("/chart-import", claudeRateLimiter, chartImagesUpload, claudeController.importChart);

export default router;

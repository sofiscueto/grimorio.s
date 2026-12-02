import "express-async-errors";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env";
import routes from "./routes";
import { errorMiddleware, notFoundMiddleware } from "./middlewares/error.middleware";

const app = express();

// Necessário para o rate limiting identificar o IP real atrás do proxy (Render), como na Locadora.
app.set("trust proxy", 1);

app.use(helmet());
// CORS_ORIGIN aceita vários endereços separados por vírgula. Em desenvolvimento também vale qualquer
// endereço local ou da rede interna (ex.: abrir o site pelo IP que o `next dev` mostra), senão o
// navegador bloqueia os salvamentos sem aviso.
const allowedOrigins = env.CORS_ORIGIN.split(",").map((o) => o.trim()).filter(Boolean);
const LOCAL_ORIGIN = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\]|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|\d+\.\d+\.\d+\.\d+)(:\d+)?$/;
app.use(
  cors({
    origin(origin, callback) {
      const ok = !origin || allowedOrigins.includes(origin) || (env.NODE_ENV !== "production" && LOCAL_ORIGIN.test(origin));
      callback(null, ok);
    },
  })
);
app.use(express.json({ limit: "200kb" }));
app.use(morgan(env.NODE_ENV === "development" ? "dev" : "combined"));

app.get("/health", (_req, res) => {
  res.json({ success: true, data: { status: "ok", claude: Boolean(env.ANTHROPIC_API_KEY) } });
});

app.use("/api", routes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;

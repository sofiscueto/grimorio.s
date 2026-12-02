import app from "./app";
import { env } from "./config/env";

process.on("unhandledRejection", (reason) => {
  console.error("[UnhandledRejection]", reason);
});

app.listen(env.PORT, () => {
  console.log(`Grimório backend rodando na porta ${env.PORT} (${env.NODE_ENV})`);
  if (!env.ANTHROPIC_API_KEY) {
    console.log("ANTHROPIC_API_KEY vazia: Perguntar ao Claude e leitura de prints ficam desligados.");
  }
});

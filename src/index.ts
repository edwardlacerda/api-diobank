import express from "express";
import dotenv from "dotenv";
import { hostname } from "os";
import { AppDataSource } from "./data-source.ts";

dotenv.config();

const app = express();
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

app.get("/health", (_req, res) => res.json({ ok: true }));

const port = process.env.PORT;

async function main() {
  await AppDataSource.initialize();

  if (process.env.DB_RUN_MIGRATIONS === "true") {
    await AppDataSource.runMigrations();
  }

  app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));
}

main().catch((err) => {
  console.error("Falha ao iniciar o servidor:", err)
})

app.post("/login", async (req, res) => {
  const { email, senha } = req.body as {
    email: string;
    senha: string;
  };
  console.log(`Login attempt for email: ${email} from host: ${hostname()}`);
  return res.json();
});

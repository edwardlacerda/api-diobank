import express from "express"
import dotenv from "dotenv"

const app = express();
const port = 3000
dotenv.config();

app.get("/health", (_req, res) => res.json({status: "ok"}))

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`)
})
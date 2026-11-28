import { readFileSync } from "node:fs";
import path from "node:path";
import { parseEnv } from "node:util";

// O web não tem mais o botão de demo (28/11/2026): o e2e entra pelo formulário com o usuário demo
// do seed, cujas credenciais estão no .env do backend (DEMO_EMAIL e DEMO_PASSWORD).
export function demoCredentials() {
  const env = parseEnv(readFileSync(path.join(__dirname, "..", "..", "..", "backend", ".env"), "utf8"));
  const email = process.env.DEMO_EMAIL ?? env.DEMO_EMAIL;
  const password = process.env.DEMO_PASSWORD ?? env.DEMO_PASSWORD;
  if (!email || !password) throw new Error("DEMO_EMAIL e DEMO_PASSWORD são obrigatórios no apps/backend/.env.");
  return { email, password };
}

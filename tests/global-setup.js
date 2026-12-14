import { spawn } from "node:child_process";

const PORT = process.env.TEST_PORT || "8001";
const BASE_URL = `http://localhost:${PORT}`;

async function esperarServidor(servidor, tentativas = 100) {
  for (let i = 0; i < tentativas; i++) {
    if (servidor.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${servidor.exitCode}`);
    }
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error(`O servidor não respondeu em ${BASE_URL}`);
}

export default async function setup({ provide }) {
  // O next start roda em modo produção e não lê o .env.development sozinho;
  // o servidor herda essas variáveis e usa o banco local de verdade
  process.loadEnvFile(".env.development");

  // detached cria um grupo de processos próprio, para desligar tudo no fim
  const servidor = spawn("npx", ["next", "start", "-p", PORT], {
    stdio: ["ignore", "inherit", "inherit"],
    detached: true,
  });

  provide("baseUrl", BASE_URL);

  const desligar = () => {
    try {
      process.kill(-servidor.pid, "SIGTERM");
    } catch {
      // O servidor já foi encerrado
    }
  };

  try {
    await esperarServidor(servidor);
  } catch (erro) {
    desligar();
    throw erro;
  }

  return desligar;
}

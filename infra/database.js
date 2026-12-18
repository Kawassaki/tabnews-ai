import { Client } from "pg";

// Prefere a DATABASE_URL (ex.: Neon na Vercel) e cai nas credenciais separadas
// (POSTGRES_*) quando ela não existe
function getClientConfig() {
  if (process.env.DATABASE_URL) {
    const url = new URL(process.env.DATABASE_URL);
    const sslmode = url.searchParams.get("sslmode");

    // O SSL é configurado aqui, e não pela string de conexão, para validar o
    // certificado do servidor de forma explícita
    url.searchParams.delete("sslmode");

    return {
      connectionString: url.toString(),
      ssl: getSSL(sslmode),
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    ssl: getSSL(process.env.POSTGRES_SSLMODE),
  };
}

// Sem sslmode (ou com "disable") conecta sem SSL, como no Postgres local.
// Com qualquer outro modo, usa SSL validando o certificado do servidor.
function getSSL(sslmode) {
  if (!sslmode || sslmode === "disable") {
    return false;
  }
  return { rejectUnauthorized: true };
}

// Abre uma conexão por consulta e a fecha no fim, para não deixar conexões penduradas
export async function query(queryObject) {
  const client = new Client(getClientConfig());

  await client.connect();
  try {
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

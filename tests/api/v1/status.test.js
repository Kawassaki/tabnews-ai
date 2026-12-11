import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna a data atual e os dados do banco", async () => {
    const antes = new Date();
    const res = await fetch(`${baseUrl}/api/v1/status`);
    const body = await res.json();

    expect(res.status).toBe(200);

    const updatedAt = new Date(body.updated_at);
    expect(body.updated_at).toBe(updatedAt.toISOString());
    expect(updatedAt.getTime()).toBeGreaterThanOrEqual(antes.getTime() - 1000);
    expect(updatedAt.getTime()).toBeLessThanOrEqual(Date.now());

    const { database } = body.dependencies;
    expect(database.version).toBe("19.0");
    expect(database.max_connections).toBe(100);
    // Só a conexão da própria consulta fica aberta
    expect(database.opened_connections).toBe(1);
  });

  // Quebra proposital: teste sem expect, para o ESLint acusar no CI
  test("responde em JSON", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});

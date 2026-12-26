import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("Páginas", () => {
  test("a home retorna 200 e mostra que está em construção", async () => {
    const res = await fetch(`${baseUrl}/`);
    const html = await res.text();

    expect(res.status).toBe(200);
    // Confere o título da página, e não o <title> da aba, que também tem o texto
    expect(html).toMatch(/<h1[^>]*>[^<]*Em construção[^<]*<\/h1>/);
  });

  test("um endereço que não existe retorna 404", async () => {
    const res = await fetch(`${baseUrl}/endereco-que-nao-existe`);

    expect(res.status).toBe(404);
  });
});
